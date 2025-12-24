/**
 * Simple error tracking utility
 * Replace with Sentry in production
 */

type ErrorSeverity = 'low' | 'medium' | 'high' | 'critical';

interface ErrorLog {
    message: string;
    stack?: string;
    severity: ErrorSeverity;
    context?: Record<string, any>;
    timestamp: Date;
    userId?: string;
}

class ErrorTracker {
    private errors: ErrorLog[] = [];
    private maxErrors = 100; // Keep last 100 errors in memory

    log(error: Error | string, severity: ErrorSeverity = 'medium', context?: Record<string, any>, userId?: string) {
        const errorLog: ErrorLog = {
            message: typeof error === 'string' ? error : error.message,
            stack: typeof error === 'string' ? undefined : error.stack,
            severity,
            context,
            timestamp: new Date(),
            userId
        };

        this.errors.push(errorLog);

        // Keep only last N errors
        if (this.errors.length > this.maxErrors) {
            this.errors = this.errors.slice(-this.maxErrors);
        }

        // Log to console in development
        if (process.env.NODE_ENV === 'development') {
            console.error(`[${severity.toUpperCase()}]`, errorLog);
        }

        // Send to server in production
        if (typeof window !== 'undefined' && process.env.NODE_ENV === 'production') {
            this.sendToServer(errorLog);
        }
    }

    private async sendToServer(errorLog: ErrorLog) {
        try {
            await fetch('/api/errors', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(errorLog)
            });
        } catch (e) {
            // Silently fail - don't want error tracking to break the app
            console.error('Failed to send error to server', e);
        }
    }

    getErrors(): ErrorLog[] {
        return [...this.errors];
    }

    clear() {
        this.errors = [];
    }
}

export const errorTracker = new ErrorTracker();

// Helper functions
export function trackError(error: Error | string, context?: Record<string, any>) {
    errorTracker.log(error, 'medium', context);
}

export function trackCriticalError(error: Error | string, context?: Record<string, any>) {
    errorTracker.log(error, 'critical', context);
}

// Global error handler for unhandled errors
if (typeof window !== 'undefined') {
    window.addEventListener('error', (event) => {
        errorTracker.log(event.error || event.message, 'high', {
            filename: event.filename,
            lineno: event.lineno,
            colno: event.colno
        });
    });

    window.addEventListener('unhandledrejection', (event) => {
        errorTracker.log(
            event.reason instanceof Error ? event.reason : String(event.reason),
            'high',
            { type: 'unhandledRejection' }
        );
    });
}
