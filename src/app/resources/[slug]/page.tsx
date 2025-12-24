import Link from 'next/link';
import { notFound } from 'next/navigation';

// Mock database of content
const contentDB: Record<string, { title: string; category: string; content: React.ReactNode; date: string }> = {
    'tax-free-savings-rules': {
        title: "5 Rules for Tax-Free Savings",
        category: "GUIDE",
        date: "Dec 12, 2025",
        content: (
            <>
                <p>Tax-free savings accounts (TFSAs) are one of the most effective ways to grow your wealth in Namibia/South Africa. Here are the 5 golden rules you need to know:</p>
                <h3>1. Know Your Limits</h3>
                <p>You can contribute up to R36,000 per year and R500,000 over your lifetime. Any excess is taxed at 40%, so trigger-happy deposits can cost you.</p>
                <h3>2. It's Long Term</h3>
                <p>The real magic of TFSA is tax-free <em>compound interest</em>. Using it as a short-term ATM defeats the purpose. Aim for 10+ years.</p>
                <h3>3. Don't Withdraw Unless Necessary</h3>
                <p>If you withdraw money, you don't get that allowance back. It's gone forever from your lifetime limit.</p>
                <h3>4. Choose Growth Assets</h3>
                <p>Since you pay no tax on gains, use this account for high-growth assets (like Equities/ETFs) rather than cash, which just earns interest.</p>
                <h3>5. Start Early</h3>
                <p>The sooner you max out your lifetime allowance, the longer that capital has to compound tax-free.</p>
            </>
        )
    },
    'market-update-q4-2025': {
        title: "Market Update: Q4 2025",
        category: "INSIGHT",
        date: "Dec 01, 2025",
        content: (
            <>
                <p>The final quarter of 2025 has brought some surprising shifts in the local and global economy.</p>
                <h3>Global Tech Rally</h3>
                <p>AI stocks continue to drive the S&P 500, with new breakthroughs in quantum computing boosting confidence.</p>
                <h3>Local Currency</h3>
                <p>The ZAR/NAD has strengthened against the dollar (17.50), driven by strong resource exports and favorable trade agreements.</p>
                <h3>Inflation Outlook</h3>
                <p>Inflation has stabilized at 4.2%, staying comfortably within the central bank's target range. Interest rate cuts are expected in Q1 2026.</p>
            </>
        )
    },
    'life-cover-promo-15': {
        title: "Get 15% off Life Cover",
        category: "PROMO",
        date: "Valid until Jan 31, 2026",
        content: (
            <>
                <p style={{ fontSize: '1.2rem', color: '#00965e', fontWeight: 'bold' }}>Exclusive Offer for MutualLink Users</p>
                <p>Protect your family's future for less. For a limited time, get a **15% discount on premiums** for the first year when you take out a new Greenlight Life Cover policy.</p>
                <h3>Why Life Cover?</h3>
                <ul>
                    <li>Immediate liquidity for your family</li>
                    <li>Cover debt and estate duties</li>
                    <li>Education protection for your children</li>
                </ul>
                <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#f0fdf4', borderRadius: '8px', border: '1px solid #bbf7d0' }}>
                    <strong>How to claim:</strong> Start a chat with the AI Advisor and say "Interest in Life Promo".
                </div>
            </>
        )
    },
    'compounding-explained': {
        title: "How Compounding Works",
        category: "TIP",
        date: "Nov 20, 2025",
        content: (
            <>
                <p>Albert Einstein reputedly called compound interest the "eighth wonder of the world". But how does it actually work?</p>
                <h3>Interest on Interest</h3>
                <p>Simple interest is calculated only on the principal amount. Compound interest is calculated on the principal <strong>plus</strong> the accumulated interest.</p>
                <p><em>Example:</em></p>
                <ul>
                    <li>Invest R10,000 at 10% interest.</li>
                    <li>Year 1: You earn R1,000. Total = R11,000.</li>
                    <li>Year 2: You earn 10% of R11,000 (which is R1,100). Total = R12,100.</li>
                </ul>
                <p>Over 20-30 years, this exponential curve is what creates millionaires from modest savings.</p>
            </>
        )
    }
};

export default async function ResourcePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const resource = contentDB[slug];

    if (!resource) {
        notFound();
    }

    return (
        <div style={{ minHeight: '100vh', background: 'var(--background)' }}>
            <header style={{ background: 'var(--card-bg)', borderBottom: '1px solid var(--input-border)', padding: '1rem 0' }}>
                <div className="container">
                    <Link href="/dashboard" style={{ textDecoration: 'none', color: 'var(--foreground)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', opacity: 0.7 }}>
                        <span>&larr;</span> Back to Dashboard
                    </Link>
                </div>
            </header>

            <main className="container" style={{ padding: '3rem 1rem', maxWidth: '800px' }}>
                <span style={{
                    display: 'inline-block',
                    padding: '0.25rem 0.75rem',
                    background: 'var(--primary)',
                    color: 'white',
                    borderRadius: '50px',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    marginBottom: '1rem'
                }}>
                    {resource.category}
                </span>

                <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--foreground)', marginBottom: '0.5rem', lineHeight: 1.2 }}>
                    {resource.title}
                </h1>
                <div style={{ color: 'var(--foreground)', opacity: 0.6, marginBottom: '2rem' }}>
                    {resource.date}
                </div>

                <div className="prose">
                    {resource.content}
                </div>

                <div style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid var(--input-border)' }}>
                    <h3 style={{ marginBottom: '1rem' }}>Have questions about this?</h3>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <Link href={`/chat?context=${slug}`} className="btn btn-primary">
                            Ask MutualLink AI
                        </Link>
                    </div>
                </div>
            </main>

            {/* Simple CSS for prose content */}
            <style dangerouslySetInnerHTML={{
                __html: `
                .prose p {
                    font-size: 1.125rem;
                    line-height: 1.8;
                    color: var(--foreground);
                    margin-bottom: 1.5rem;
                    opacity: 0.9;
                }
                .prose h3 {
                    font-size: 1.5rem;
                    font-weight: 700;
                    color: var(--foreground);
                    margin-top: 2.5rem;
                    margin-bottom: 1rem;
                }
                .prose ul {
                    margin-bottom: 1.5rem;
                    padding-left: 1.5rem;
                }
                .prose li {
                    font-size: 1.1rem;
                    color: var(--foreground);
                    margin-bottom: 0.5rem;
                    opacity: 0.9;
                }
            `}} />
        </div>
    );
}
