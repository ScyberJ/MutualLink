/**
 * Simple in-memory rate limiter
 * For production, use Redis
 */

interface RateLimitEntry {
    count: number;
    resetTime: number;
    blocked: boolean;
    blockedUntil?: number;
}

class RateLimiter {
    private limits: Map<string, RateLimitEntry> = new Map();
    private cleanupInterval: NodeJS.Timeout;

    constructor() {
        // Cleanup old entries every 10 minutes
        this.cleanupInterval = setInterval(() => this.cleanup(), 10 * 60 * 1000);
    }

    /**
     * Check if request should be allowed
     * @param key - Unique identifier (IP, user ID, etc.)
     * @param maxRequests - Maximum requests allowed
     * @param windowMs - Time window in milliseconds
     * @returns {allowed: boolean, remaining: number, resetIn: number}
     */
    check(key: string, maxRequests: number, windowMs: number): {
        allowed: boolean;
        remaining: number;
        resetIn: number;
        blockedUntil?: number;
    } {
        const now = Date.now();
        const entry = this.limits.get(key);

        // Check if blocked
        if (entry?.blocked && entry.blockedUntil && now < entry.blockedUntil) {
            return {
                allowed: false,
                remaining: 0,
                resetIn: entry.blockedUntil - now,
                blockedUntil: entry.blockedUntil
            };
        }

        // Create or reset entry
        if (!entry || now > entry.resetTime) {
            this.limits.set(key, {
                count: 1,
                resetTime: now + windowMs,
                blocked: false
            });
            return {
                allowed: true,
                remaining: maxRequests - 1,
                resetIn: windowMs
            };
        }

        // Increment count
        entry.count++;

        // Check if limit exceeded
        if (entry.count > maxRequests) {
            return {
                allowed: false,
                remaining: 0,
                resetIn: entry.resetTime - now
            };
        }

        return {
            allowed: true,
            remaining: maxRequests - entry.count,
            resetIn: entry.resetTime - now
        };
    }

    /**
     * Block a key for a specified duration (for failed login attempts)
     */
    block(key: string, durationMs: number) {
        const entry = this.limits.get(key) || {
            count: 0,
            resetTime: Date.now(),
            blocked: false
        };

        entry.blocked = true;
        entry.blockedUntil = Date.now() + durationMs;
        this.limits.set(key, entry);
    }

    /**
     * Reset rate limit for a key
     */
    reset(key: string) {
        this.limits.delete(key);
    }

    /**
     * Get current status
     */
    getStatus(key: string) {
        return this.limits.get(key);
    }

    /**
     * Cleanup expired entries
     */
    private cleanup() {
        const now = Date.now();
        for (const [key, entry] of this.limits.entries()) {
            if (now > entry.resetTime && (!entry.blocked || !entry.blockedUntil || now > entry.blockedUntil)) {
                this.limits.delete(key);
            }
        }
    }

    destroy() {
        clearInterval(this.cleanupInterval);
    }
}

// Singleton instance
export const rateLimiter = new RateLimiter();

// Helper function to get client IP
export function getClientIp(request: Request): string {
    const forwarded = request.headers.get('x-forwarded-for');
    const realIp = request.headers.get('x-real-ip');

    if (forwarded) {
        return forwarded.split(',')[0].trim();
    }

    if (realIp) {
        return realIp;
    }

    return 'unknown';
}

// Preset rate limit configurations
export const RATE_LIMITS = {
    // General API - 100 requests per minute
    API: {
        maxRequests: 100,
        windowMs: 60 * 1000
    },
    // Login attempts - 5 per 15 minutes
    LOGIN: {
        maxRequests: 5,
        windowMs: 15 * 60 * 1000
    },
    // Registration - 3 per hour
    SIGNUP: {
        maxRequests: 3,
        windowMs: 60 * 60 * 1000
    },
    // Password reset - 3 per hour
    PASSWORD_RESET: {
        maxRequests: 3,
        windowMs: 60 * 60 * 1000
    },
    // Chat messages - 30 per minute
    CHAT: {
        maxRequests: 30,
        windowMs: 60 * 1000
    }
};

// Exponential backoff for failed logins
export function getLoginBackoff(attempts: number): number {
    // 1st fail: 1 second
    // 2nd fail: 2 seconds
    // 3rd fail: 4 seconds
    // 4th fail: 8 seconds
    // 5th fail: 16 seconds
    // 6th+ fail: 5 minutes
    if (attempts >= 5) {
        return 5 * 60 * 1000; // 5 minutes
    }
    return Math.pow(2, attempts - 1) * 1000;
}
