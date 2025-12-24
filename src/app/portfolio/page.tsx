'use client';

import PerformanceChart from '@/components/PerformanceChart';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function PortfolioPage() {
    return (
        <div style={{ minHeight: '100vh', background: 'var(--background)' }}>
            <header style={{ background: 'var(--card-bg)', borderBottom: '1px solid var(--input-border)', padding: '1rem 0' }}>
                <div className="container">
                    <Link href="/dashboard" style={{ textDecoration: 'none', color: 'var(--foreground)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', opacity: 0.7 }}>
                        <span>&larr;</span> Back to Dashboard
                    </Link>
                </div>
            </header>

            <main className="container" style={{ padding: '2rem 1rem', maxWidth: '1200px', margin: '0 auto' }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '2rem' }}>My Portfolio</h1>

                {/* Summary Cards */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                    <div className="card" style={{ background: 'var(--card-bg)', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--input-border)' }}>
                        <div style={{ fontSize: '0.9rem', opacity: 0.7, marginBottom: '0.5rem' }}>Total Value</div>
                        <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)' }}>N$ 124,592.00</div>
                        <div style={{ color: '#16a34a', fontSize: '0.9rem', marginTop: '0.25rem' }}>▲ +12.5% this year</div>
                    </div>
                </div>

                {/* Chart Section */}
                <div className="card" style={{ background: 'var(--card-bg)', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--input-border)', marginBottom: '2rem' }}>
                    <h3 style={{ marginBottom: '1.5rem' }}>Performance History</h3>
                    <div style={{ height: '400px' }}>
                        <PerformanceChart />
                    </div>
                </div>

                {/* Holdings Table */}
                <div className="card" style={{ background: 'var(--card-bg)', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--input-border)' }}>
                    <h3 style={{ marginBottom: '1.5rem' }}>Current Holdings</h3>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid var(--input-border)' }}>
                                <th style={{ padding: '1rem 0', opacity: 0.7 }}>Fund Name</th>
                                <th style={{ padding: '1rem 0', opacity: 0.7 }}>Category</th>
                                <th style={{ padding: '1rem 0', opacity: 0.7, textAlign: 'right' }}>Value</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style={{ borderBottom: '1px solid var(--input-border)' }}>
                                <td style={{ padding: '1rem 0', fontWeight: 600 }}>Old Mutual maximised Interest Fund</td>
                                <td style={{ padding: '1rem 0', opacity: 0.8 }}>Money Market</td>
                                <td style={{ padding: '1rem 0', textAlign: 'right', fontWeight: 600 }}>N$ 45,200.00</td>
                            </tr>
                            <tr style={{ borderBottom: '1px solid var(--input-border)' }}>
                                <td style={{ padding: '1rem 0', fontWeight: 600 }}>Old Mutual MSCI World ETF</td>
                                <td style={{ padding: '1rem 0', opacity: 0.8 }}>Global Equity</td>
                                <td style={{ padding: '1rem 0', textAlign: 'right', fontWeight: 600 }}>N$ 79,392.00</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
}
