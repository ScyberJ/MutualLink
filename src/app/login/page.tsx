'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function LoginPage() {
    const router = useRouter();
    const [data, setData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        console.log("Attempting login for:", data.email);

        try {
            const res = await signIn('credentials', {
                redirect: false,
                email: data.email,
                password: data.password,
            });

            console.log("Login response:", res);

            setLoading(false);

            if (res?.error) {
                console.error("Login failed with error:", res.error);
                setError(res.error || "Invalid email or password");
            } else if (res?.ok) {
                console.log("Login successful, redirecting...");
                router.push('/dashboard');
                router.refresh();
            } else {
                setError("Something went wrong. Please check your connection.");
            }
        } catch (err) {
            console.error("Unexpected login error:", err);
            setLoading(false);
            setError("An unexpected error occurred.");
        }
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--background)', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '1rem', right: '1rem' }}>
                <ThemeToggle />
            </div>
            <div className="card" style={{ width: '100%', maxWidth: '400px' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
                    <Image src="/logo.png" alt="MutualLink" width={60} height={60} />
                </div>
                <h2 style={{ textAlign: 'center', color: 'var(--primary)', marginBottom: '1.5rem', fontWeight: 700 }}>Welcome Back</h2>
                {error && <div style={{ background: 'rgba(220, 38, 38, 0.2)', color: '#fca5a5', padding: '0.75rem', borderRadius: '4px', marginBottom: '1rem', fontSize: '0.9rem', border: '1px solid rgba(220, 38, 38, 0.3)' }}>{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div>
                        <label className="label">Email Address</label>
                        <input
                            type="email"
                            className="input"
                            value={data.email}
                            onChange={e => setData({ ...data, email: e.target.value })}
                            required
                        />
                    </div>
                    <div>
                        <label className="label">Password</label>
                        <input
                            type="password"
                            className="input"
                            value={data.password}
                            onChange={e => setData({ ...data, password: e.target.value })}
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="btn btn-primary"
                        style={{ width: '100%', marginTop: '0.5rem' }}
                        disabled={loading}
                    >
                        {loading ? 'Logging in...' : 'Sign In'}
                    </button>

                    <div className="text-center mt-4">
                        <Link href="/auth/forgot-password" className="text-sm text-primary hover:underline">
                            Forgot your password?
                        </Link>
                    </div>
                </form>
                <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem', color: '#94a3b8' }}>
                    Don't have an account? <Link href="/register" style={{ color: '#00965e', fontWeight: 600 }}>Create Account</Link>
                </p>
            </div>
        </div>
    );
}
