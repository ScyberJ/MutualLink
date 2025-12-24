import Link from 'next/link';
import Image from 'next/image';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function Home() {
    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', color: 'var(--foreground)', background: 'var(--background)' }}>
            <header style={{ padding: '1rem 0', background: 'var(--card-bg)', borderBottom: '1px solid var(--input-border)' }}>
                <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <Image src="/logo.png" alt="MutuaLink Logo" width={40} height={40} style={{ objectFit: 'contain' }} />
                        <h1 style={{ color: 'var(--primary)', margin: 0, fontWeight: 800 }}>MutualLink</h1>
                    </div>
                    <nav style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <ThemeToggle />
                        <Link href="/login" className="btn btn-secondary">Sign In</Link>
                        <Link href="/register" className="btn btn-primary">Get Started</Link>
                    </nav>
                </div>
            </header>

            <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '4rem 1rem' }}>
                <div className="container">
                    <h2 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', lineHeight: 1.1, color: '#1a202c' }}>
                        Secure. Intelligent.<br /><span style={{ color: '#00965e' }}>Personal.</span>
                    </h2>
                    <p style={{ fontSize: '1.25rem', color: '#475569', maxWidth: '600px', margin: '0 auto 3rem' }}>
                        Experience the future of financial guidance with MutualLink. Chat with our AI, track your investments, and manage your Old Mutual portfolio securely.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <Link href="/register" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>Start Your Journey</Link>
                    </div>
                </div>
            </main>

            <footer style={{ background: '#f8fafc', color: '#64748b', padding: '2rem 0', marginTop: 'auto', borderTop: '1px solid #e2e8f0' }}>
                <div className="container" style={{ textAlign: 'center', fontSize: '0.9rem' }}>
                    <p>&copy; 2024 Old Mutual Namibia. Hackathon MVP.</p>
                </div>
            </footer>
        </div>
    );
}
