'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { LoadingButton, PageLoading } from '@/components/LoadingStates';
import { validatePassword, getPasswordStrength } from '@/lib/passwordValidation';
import Link from 'next/link';

function ResetPasswordForm() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const token = searchParams.get('token');

    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');
    const [validationErrors, setValidationErrors] = useState<string[]>([]);

    useEffect(() => {
        if (!token) {
            setError('Invalid reset link');
        }
    }, [token]);

    useEffect(() => {
        if (password) {
            const validation = validatePassword(password);
            setValidationErrors(validation.errors);
        } else {
            setValidationErrors([]);
        }
    }, [password]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        const validation = validatePassword(password);
        if (!validation.valid) {
            setError('Password does not meet requirements');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const res = await fetch('/api/auth/reset-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token, password }),
            });

            const data = await res.json();

            if (res.ok) {
                setSuccess(true);
                setTimeout(() => router.push('/login'), 3000);
            } else {
                setError(data.error || 'Failed to reset password');
            }
        } catch (err) {
            setError('Network error. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (!token) {
        return (
            <div className="min-h-screen flex items-center justify-center p-4">
                <div className="card w-full max-w-md p-8 text-center">
                    <div className="text-6xl mb-4">❌</div>
                    <h2 className="text-2xl font-bold mb-4">Invalid Link</h2>
                    <p className="text-muted-foreground mb-6">
                        This password reset link is invalid or has expired.
                    </p>
                    <Link href="/auth/forgot-password" className="btn btn-primary w-full">
                        Request New Link
                    </Link>
                </div>
            </div>
        );
    }

    if (success) {
        return (
            <div className="min-h-screen flex items-center justify-center p-4">
                <div className="card w-full max-w-md p-8 text-center">
                    <div className="text-6xl mb-4">✅</div>
                    <h2 className="text-2xl font-bold mb-4">Password Reset Successful!</h2>
                    <p className="text-muted-foreground mb-6">
                        Your password has been updated. Redirecting to login...
                    </p>
                    <Link href="/login" className="btn btn-primary w-full">
                        Go to Login
                    </Link>
                </div>
            </div>
        );
    }

    const strength = password ? getPasswordStrength(password) : null;
    const strengthColors = {
        weak: 'bg-red-500',
        fair: 'bg-orange-500',
        good: 'bg-yellow-500',
        strong: 'bg-green-500',
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4" style={{ background: 'var(--background)' }}>
            <div className="card w-full max-w-md p-8">
                <h2 className="text-2xl font-bold mb-2">Create New Password</h2>
                <p className="text-muted-foreground mb-6">
                    Enter your new password below.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {error && (
                        <div className="p-3 bg-red-500/10 border border-red-500/50 rounded text-red-500 text-sm">
                            {error}
                        </div>
                    )}

                    <div>
                        <label htmlFor="password" className="block text-sm font-medium mb-2">
                            New Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="input w-full"
                            placeholder="Enter new password"
                        />
                        {strength && (
                            <div className="mt-2">
                                <div className="flex justify-between text-xs mb-1">
                                    <span>Password Strength:</span>
                                    <span className="capitalize">{strength}</span>
                                </div>
                                <div className="h-2 bg-muted rounded overflow-hidden">
                                    <div
                                        className={`h-full ${strengthColors[strength]} transition-all`}
                                        style={{ width: strength === 'weak' ? '25%' : strength === 'fair' ? '50%' : strength === 'good' ? '75%' : '100%' }}
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    {validationErrors.length > 0 && (
                        <div className="text-xs space-y-1">
                            {validationErrors.map((err, i) => (
                                <div key={i} className="text-red-500 flex items-center gap-1">
                                    <span>•</span> <span>{err}</span>
                                </div>
                            ))}
                        </div>
                    )}

                    <div>
                        <label htmlFor="confirmPassword" className="block text-sm font-medium mb-2">
                            Confirm Password
                        </label>
                        <input
                            id="confirmPassword"
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                            className="input w-full"
                            placeholder="Confirm new password"
                        />
                    </div>

                    <LoadingButton loading={loading} type="submit" className="btn btn-primary w-full">
                        Reset Password
                    </LoadingButton>
                </form>
            </div>
        </div>
    );
}

export default function ResetPasswordPage() {
    return (
        <Suspense fallback={<PageLoading message="Loading..." />}>
            <ResetPasswordForm />
        </Suspense>
    );
}
