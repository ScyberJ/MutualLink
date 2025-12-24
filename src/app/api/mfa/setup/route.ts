import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { generateMFASecret } from '@/lib/mfa';
import QRCode from 'qrcode';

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

        if (user.mfaEnabled) {
            return NextResponse.json({ error: 'MFA already enabled' }, { status: 400 });
        }

        // Generate MFA secret and backup codes
        const { secret, backupCodes, qrCodeUrl } = generateMFASecret(user.email);

        // Generate QR code image (base64)
        const qrCodeImage = await QRCode.toDataURL(qrCodeUrl);

        // Store secret (but don't enable MFA yet - wait for verification)
        await prisma.user.update({
            where: { id: user.id },
            data: {
                mfaSecret: secret,
                mfaBackupCodes: JSON.stringify(backupCodes),
                // mfaEnabled stays false until verified
            },
        });

        return NextResponse.json({
            secret,
            qrCode: qrCodeImage,
            backupCodes,
        });
    } catch (error) {
        console.error('MFA setup error:', error);
        return NextResponse.json({ error: 'Failed to setup MFA' }, { status: 500 });
    }
}
