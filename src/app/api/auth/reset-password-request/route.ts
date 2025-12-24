import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { generateSecureToken } from '@/lib/tokens';
import { sendEmail, emailTemplates } from '@/lib/email';
import { rateLimiter, getClientIp, RATE_LIMITS } from '@/lib/rateLimit';

export async function POST(req: Request) {
    try {
        // Rate limiting
        const ip = getClientIp(req);
        const rateLimit = rateLimiter.check(
            `password-reset:${ip}`,
            RATE_LIMITS.PASSWORD_RESET.maxRequests,
            RATE_LIMITS.PASSWORD_RESET.windowMs
        );

        if (!rateLimit.allowed) {
            return NextResponse.json(
                {
                    error: 'Too many password reset attempts. Please try again later.',
                    retryAfter: Math.ceil(rateLimit.resetIn / 1000),
                },
                { status: 429 }
            );
        }

        const { email } = await req.json();

        if (!email) {
            return NextResponse.json({ error: 'Email is required' }, { status: 400 });
        }

        // Find user (don't reveal if email exists - security best practice)
        const user = await prisma.user.findUnique({
            where: { email },
        });

        // Always return success to prevent email enumeration
        if (!user) {
            return NextResponse.json({
                message: 'If an account with that email exists, we sent a password reset link.',
            });
        }

        // Generate reset token
        const { token, hashedToken, expiresAt } = generateSecureToken();

        // Store hashed token in database
        await prisma.user.update({
            where: { id: user.id },
            data: {
                resetToken: hashedToken,
                resetTokenExpires: expiresAt,
            },
        });

        // Create reset link
        const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';
        const resetLink = `${baseUrl}/auth/reset-password?token=${token}`;

        // Send email
        const emailTemplate = emailTemplates.resetPassword(user.name || 'User', resetLink);
        await sendEmail({
            to: user.email,
            ...emailTemplate,
        });

        return NextResponse.json({
            message: 'If an account with that email exists, we sent a password reset link.',
        });
    } catch (error) {
        console.error('Password reset request error:', error);
        return NextResponse.json(
            { error: 'An error occurred. Please try again.' },
            { status: 500 }
        );
    }
}
