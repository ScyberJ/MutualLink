import crypto from 'crypto';

/**
 * CSRF Token Management
 * Protects against Cross-Site Request Forgery attacks
 */

const TOKEN_LENGTH = 32;
const TOKEN_EXPIRY = 60 * 60 * 1000; // 1 hour

interface CSRFToken {
    token: string;
    createdAt: number;
}

// In-memory store (use Redis in production)
const tokenStore = new Map<string, CSRFToken>();

/**
 * Generate a new CSRF token
 */
export function generateCSRFToken(): string {
    const token = crypto.randomBytes(TOKEN_LENGTH).toString('hex');

    tokenStore.set(token, {
        token,
        createdAt: Date.now()
    });

    // Cleanup old tokens
    cleanupExpiredTokens();

    return token;
}

/**
 * Validate a CSRF token
 */
export function validateCSRFToken(token: string | null): boolean {
    if (!token) {
        return false;
    }

    const storedToken = tokenStore.get(token);

    if (!storedToken) {
        return false;
    }

    // Check if token is expired
    if (Date.now() - storedToken.createdAt > TOKEN_EXPIRY) {
        tokenStore.delete(token);
        return false;
    }

    return true;
}

/**
 * Invalidate a CSRF token after use (one-time use)
 */
export function invalidateCSRFToken(token: string) {
    tokenStore.delete(token);
}

/**
 * Cleanup expired tokens
 */
function cleanupExpiredTokens() {
    const now = Date.now();

    for (const [token, data] of tokenStore.entries()) {
        if (now - data.createdAt > TOKEN_EXPIRY) {
            tokenStore.delete(token);
        }
    }
}

// Periodic cleanup every 10 minutes
setInterval(cleanupExpiredTokens, 10 * 60 * 1000);

/**
 * Middleware helper to verify CSRF token from request
 */
export function verifyCSRFFromRequest(request: Request): boolean {
    const token = request.headers.get('X-CSRF-Token') ||
        request.headers.get('csrf-token');

    if (!token) {
        return false;
    }

    return validateCSRFToken(token);
}
