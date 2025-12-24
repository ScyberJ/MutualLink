import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST() {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user?.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const user = await prisma.user.findUnique({
            where: { email: session.user.email },
        });

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        // Disable MFA
        await prisma.user.update({
            where: { id: user.id },
            data: {
                mfaEnabled: false,
                mfaSecret: null,
                mfaBackupCodes: null,
            },
        });

        return NextResponse.json({ message: 'MFA disabled successfully' });
    } catch (error) {
        console.error('MFA disable error:', error);
        return NextResponse.json({ error: 'Failed to disable MFA' }, { status: 500 });
    }
}
