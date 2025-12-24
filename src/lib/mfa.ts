import * as OTPAuth from 'otpauth';
import crypto from 'crypto';

/**
 * Multi-Factor Authentication (MFA) utilities using TOTP
 */

/**
 * Generate MFA secret and QR code data
 */
export function generateMFASecret(email: string): {
    secret: string;
    backupCodes: string[];
    qrCodeUrl: string;
} {
    // Generate secret
    const secret = new OTPAuth.Secret({ size: 20 });

    // Create TOTP instance
    const totp = new OTPAuth.TOTP({
        issuer: 'MutualLink',
        label: email,
        algorithm: 'SHA1',
        digits: 6,
        period: 30,
        secret: secret,
    });

    // Generate backup codes (8 codes)
    const backupCodes = Array.from({ length: 8 }, () =>
        crypto.randomBytes(4).toString('hex').toUpperCase()
    );

    // Get QR code URL
    const qrCodeUrl = totp.toString();

    return {
        secret: secret.base32,
        backupCodes,
        qrCodeUrl,
    };
}

/**
 * Verify TOTP token
 */
export function verifyTOTP(token: string, secret: string): boolean {
    try {
        const totp = new OTPAuth.TOTP({
            secret: OTPAuth.Secret.fromBase32(secret),
            algorithm: 'SHA1',
            digits: 6,
            period: 30,
        });

        // Validate token (allow 1 period before/after for clock drift)
        const delta = totp.validate({ token, window: 1 });
        return delta !== null;
    } catch (error) {
        console.error('TOTP verification error:', error);
        return false;
    }
}

/**
 * Verify backup code
 */
export function verifyBackupCode(
    providedCode: string,
    storedCodes: string[]
): { valid: boolean; remainingCodes?: string[] } {
    const normalizedProvided = providedCode.replace(/\s/g, '').toUpperCase();
    const index = storedCodes.findIndex(
        (code) => code.replace(/\s/g, '').toUpperCase() === normalizedProvided
    );

    if (index === -1) {
        return { valid: false };
    }

    // Remove used code
    const remainingCodes = [...storedCodes];
    remainingCodes.splice(index, 1);

    return { valid: true, remainingCodes };
}

/**
 * Format backup code for display (XXXX-XXXX)
 */
export function formatBackupCode(code: string): string {
    return code.match(/.{1,4}/g)?.join('-') || code;
}
