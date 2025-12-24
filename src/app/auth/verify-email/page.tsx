'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Suspense } from 'react';
import { PageLoading } from '@/components/LoadingStates';

function VerifyEmailContent() {
    const searchParams = useSearchParams();
    const success = searchParams.get('success') === 'true';

    if (success) {
        return (
            <div className="min-h-screen flex items-center justify-center p-4">
                <div className="card w-full max-w-md p-8 text-center">
                    <div className="text-6xl mb-4">✅</div>
                    <h2 className="text-2xl font-bold mb-4">Email Verified!</h2>
                    <p className="text-muted-foreground mb-6">
                        Your email has been successfully verified. You can now login to your account.
                    </p>
                    <Link href="/login" className="btn btn-primary w-full">
                        Go to Login
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <div className="card w-full max-w-md p-8 text-center">
                <div className="text-6xl mb-4">📧</div>
                <h2 className="text-2xl font-bold mb-4">Verify Your Email</h2>
                <p className="text-muted-foreground mb-6">
                    Please check your email for a verification link. Click the link to verify your account.
                </p>
                <p className="text-sm text-muted-foreground mb-6">
                    Didn't receive the email? Check your spam folder or request a new one.
                </p>
                <Link href="/login" className="btn btn-secondary w-full">
                    Back to Login
                </Link>
            </div>
        </div>
    );
}

export default function VerifyEmailPage() {
    return (
        <Suspense fallback={<PageLoading message="Verifying..." />}>
            <VerifyEmailContent />
        </Suspense>
    );
}
