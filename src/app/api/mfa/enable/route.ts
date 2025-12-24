import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { verifyTOTP } from '@/lib/mfa';

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user?.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { token } = await req.json();

        if (!token) {
            return NextResponse.json({ error: 'Token required' }, { status: 400 });
        }

        const user = await prisma.user.findUnique({
            where: { email: session.user.email },
        });

        if (!user || !user.mfaSecret) {
            return NextResponse.json({ error: 'MFA not setup' }, { status: 400 });
        }

        // Verify the TOTP token
        const isValid = verifyTOTP(token, user.mfaSecret);

        if (!isValid) {
            return NextResponse.json({ error: 'Invalid token' }, { status: 400 });
        }

        // Enable MFA
        await prisma.user.update({
            where: { id: user.id },
            data: {
                mfaEnabled: true,
            },
        });

        return NextResponse.json({ message: 'MFA enabled successfully' });
    } catch (error) {
        console.error('MFA enable error:', error);
        return NextResponse.json({ error: 'Failed to enable MFA' }, { status: 500 });
    }
}
