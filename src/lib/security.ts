// Security utilities for PII detection and logging

interface SecurityEvent {
    eventType: string;
    severity: 'low' | 'medium' | 'high';
    userId?: string;
    metadata: Record<string, any>;
}

// Comprehensive PII detection patterns
const PII_PATTERNS = {
    // Namibian ID numbers (13 digits)
    namibianId: /\b\d{13}\b/g,

    // Credit card numbers (16 digits with optional spaces/dashes)
    creditCard: /\b(?:\d{4}[-\s]?){3}\d{4}\b/g,

    // CVV (3-4 digits in security context)
    cvv: /\b(?:cvv|cvc|security code)[:\s]*\d{3,4}\b/gi,

    // Password/PIN patterns
    password: /\b(?:password|pin|passcode)[:\s]*[\w!@#$%^&*]+/gi,

    // Bank account numbers (8-12 digits)
    bankAccount: /\b(?:account|acc)[:\s#]*\d{8,12}\b/gi,

    // Full email in sensitive contexts
    sensitiveEmail: /\b(?:email|e-mail)[:\s]*[\w\.-]+@[\w\.-]+\.\w+/gi,

    // Phone numbers in certain patterns
    phoneNumber: /\b(?:cell|mobile|phone)[:\s]*(?:\+264|0)?\d{9,10}\b/gi,
};

/**
 * Checks if text contains sensitive PII
 * Returns array of detected patterns
 */
export function detectPII(text: string): { type: string; matched: string }[] {
    const detected: { type: string; matched: string }[] = [];

    for (const [type, pattern] of Object.entries(PII_PATTERNS)) {
        const matches = text.match(pattern);
        if (matches) {
            matches.forEach(match => {
                detected.push({ type, matched: match });
            });
        }
    }

    return detected;
}

/**
 * Sanitizes text by redacting PII
 */
export function sanitizeText(text: string): string {
    let sanitized = text;

    for (const pattern of Object.values(PII_PATTERNS)) {
        sanitized = sanitized.replace(pattern, '[REDACTED]');
    }

    return sanitized;
}

/**
 * Creates a security log entry (to be saved to database)
 */
export function createSecurityLog(event: SecurityEvent): SecurityEvent {
    return {
        ...event,
        metadata: {
            ...event.metadata,
            timestamp: new Date().toISOString()
        }
    };
}

/**
 * Validates if message is safe to process
 * Returns { safe: boolean, warnings: string[], detected: array }
 */
export function validateMessage(text: string, userId?: string): {
    safe: boolean;
    warnings: string[];
    detected: { type: string; matched: string }[];
} {
    const detected = detectPII(text);
    const warnings: string[] = [];

    if (detected.length > 0) {
        const types = [...new Set(detected.map(d => d.type))];

        if (types.includes('password') || types.includes('cvv')) {
            warnings.push('⚠️ SECURITY ALERT: Never share passwords, PINs, or CVV codes in chat.');
        }

        if (types.includes('creditCard') || types.includes('bankAccount')) {
            warnings.push('⚠️ SECURITY ALERT: Do not share full card or account numbers. Our team will never ask for these in chat.');
        }

        if (types.includes('namibianId')) {
            warnings.push('⚠️ For identity verification, please use our secure portal. Do not share full ID numbers in chat.');
        }
    }

    return {
        safe: detected.length === 0,
        warnings,
        detected
    };
}

/**
 * Gets severity level based on detection type
 */
export function getSeverity(detectedTypes: string[]): 'low' | 'medium' | 'high' {
    if (detectedTypes.includes('password') || detectedTypes.includes('cvv')) {
        return 'high';
    }
    if (detectedTypes.includes('creditCard') || detectedTypes.includes('bankAccount')) {
        return 'high';
    }
    if (detectedTypes.includes('namibianId')) {
        return 'medium';
    }
    return 'low';
}
