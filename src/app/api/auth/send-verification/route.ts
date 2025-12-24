import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { generateEmailVerificationToken } from '@/lib/tokens';
import { sendEmail, emailTemplates } from '@/lib/email';

export async function POST(req: Request) {
    try {
        const { email } = await req.json();

        if (!email) {
            return NextResponse.json({ error: 'Email is required' }, { status: 400 });
        }

        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            // Don't reveal if email exists
            return NextResponse.json({ message: 'Verification email sent if account exists.' });
        }

        if (user.emailVerified) {
            return NextResponse.json({ message: 'Email already verified.' });
        }

        // Generate verification token
        const { token, hashedToken, expiresAt } = generateEmailVerificationToken();

        // Update user with token
        await prisma.user.update({
            where: { id: user.id },
            data: {
                verificationToken: hashedToken,
                verificationTokenExpires: expiresAt,
            },
        });

        // Send verification email
        const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';
        const verificationLink = `${baseUrl}/auth/verify-email?token=${token}`;

        const emailTemplate = emailTemplates.verifyEmail(user.name || 'User', verificationLink);
        await sendEmail({
            to: user.email,
            ...emailTemplate,
        });

        return NextResponse.json({ message: 'Verification email sent if account exists.' });
    } catch (error) {
        console.error('Send verification error:', error);
        return NextResponse.json({ error: 'An error occurred' }, { status: 500 });
    }
}
