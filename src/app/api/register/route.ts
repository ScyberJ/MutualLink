import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { validatePassword } from "@/lib/passwordValidation";
import { rateLimiter, getClientIp, RATE_LIMITS } from "@/lib/rateLimit";

export async function POST(req: Request) {
    try {
        // Rate limiting - prevent spam signups
        const ip = getClientIp(req);
        const rateLimit = rateLimiter.check(`signup:${ip}`, RATE_LIMITS.SIGNUP.maxRequests, RATE_LIMITS.SIGNUP.windowMs);

        if (!rateLimit.allowed) {
            return NextResponse.json(
                {
                    error: "Too many signup attempts. Please try again later.",
                    retryAfter: Math.ceil(rateLimit.resetIn / 1000)
                },
                {
                    status: 429,
                    headers: {
                        'Retry-After': Math.ceil(rateLimit.resetIn / 1000).toString(),
                        'X-RateLimit-Remaining': '0',
                        'X-RateLimit-Reset': new Date(Date.now() + rateLimit.resetIn).toISOString()
                    }
                }
            );
        }

        const { email, password, name, role } = await req.json();

        if (!email || !password) {
            return NextResponse.json({ error: "Missing fields" }, { status: 400 });
        }

        // Validate password strength
        const passwordValidation = validatePassword(password);
        if (!passwordValidation.valid) {
            return NextResponse.json({
                error: "Password does not meet requirements",
                details: passwordValidation.errors
            }, { status: 400 });
        }

        const existingUser = await prisma.user.findUnique({
            where: { email },
        });

        if (existingUser) {
            return NextResponse.json({ error: "User already exists" }, { status: 400 });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                name,
                role: role || "CUSTOMER",
            },
        });

        // Generate and send email verification
        const { generateEmailVerificationToken } = await import('@/lib/tokens');
        const { sendEmail, emailTemplates } = await import('@/lib/email');

        const { token, hashedToken, expiresAt } = generateEmailVerificationToken();

        await prisma.user.update({
            where: { id: user.id },
            data: {
                verificationToken: hashedToken,
                verificationTokenExpires: expiresAt,
            },
        });

        const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';
        const verificationLink = `${baseUrl}/api/auth/verify-email?token=${token}`;

        const emailTemplate = emailTemplates.verifyEmail(user.name || 'User', verificationLink);
        await sendEmail({
            to: user.email,
            ...emailTemplate,
        });

        return NextResponse.json({
            user: { id: user.id, email: user.email, role: user.role },
            message: 'Account created! Please check your email to verify your account.'
        }, {
            headers: {
                'X-RateLimit-Remaining': rateLimit.remaining.toString(),
                'X-RateLimit-Reset': new Date(Date.now() + rateLimit.resetIn).toISOString()
            }
        });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Registration failed" }, { status: 500 });
    }
}
