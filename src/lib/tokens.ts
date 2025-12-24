import crypto from 'crypto';

/**
 * Secure token generation for password reset and email verification
 */

export interface TokenData {
    token: string;
    hashedToken: string;
    expiresAt: Date;
}

/**
 * Generate a secure random token
 * @param length - Length in bytes (default 32 = 64 hex chars)
 */
export function generateSecureToken(length: number = 32): TokenData {
    const token = crypto.randomBytes(length).toString('hex');
    const hashedToken = crypto
        .createHash('sha256')
        .update(token)
        .digest('hex');

    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 1); // 1 hour expiry

    return {
        token, // Send this to user
        hashedToken, // Store this in database
        expiresAt,
    };
}

/**
 * Hash a token for comparison
 */
export function hashToken(token: string): string {
    return crypto
        .createHash('sha256')
        .update(token)
        .digest('hex');
}

/**
 * Verify if a token matches and hasn't expired
 */
export function verifyToken(
    providedToken: string,
    storedHashedToken: string,
    expiresAt: Date
): { valid: boolean; reason?: string } {
    // Check expiry
    if (new Date() > expiresAt) {
        return { valid: false, reason: 'Token has expired' };
    }

    // Hash provided token
    const hashedProvided = hashToken(providedToken);

    // Compare
    if (hashedProvided !== storedHashedToken) {
        return { valid: false, reason: 'Invalid token' };
    }

    return { valid: true };
}

/**
 * Generate email verification token (24 hour expiry)
 */
export function generateEmailVerificationToken(): TokenData {
    const token = crypto.randomBytes(32).toString('hex');
    const hashedToken = crypto
        .createHash('sha256')
        .update(token)
        .digest('hex');

    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 24); // 24 hours for email verification

    return {
        token,
        hashedToken,
        expiresAt,
    };
}
