'use client';
import PerformanceChart from './PerformanceChart';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function CustomerDashboard({ user }: { user: any }) {
    const [stats, setStats] = useState({
        portfolioValue: 0,
        growthPercent: 0,
        activeInvestments: 0
    });

    useEffect(() => {
        // Generate random statistics on client side
        setStats({
            portfolioValue: Math.floor(Math.random() * 200000) + 50000, // 50k-250k
            growthPercent: Number((Math.random() * 30 - 5).toFixed(1)), // -5% to 25%
            activeInvestments: Math.floor(Math.random() * 8) + 1 // 1-8
        });
    }, []);

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '2rem' }}>
            {/* Portfolio Summary Card */}
            <div className="card" style={{ background: 'var(--card-bg)', borderLeft: '4px solid var(--primary)' }}>
                <h3 style={{ marginTop: 0, color: 'var(--foreground)' }}>Welcome back, <span style={{ color: 'var(--primary)' }}>{user.name || user.email}</span></h3>

                <div style={{ display: 'flex', gap: '3rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
                    <div>
                        <div className="label">Total Portfolio Value</div>
                        <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--foreground)', lineHeight: 1 }}>
                            N$ {stats.portfolioValue.toLocaleString('en-NA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </div>
                        <div style={{ color: Number(stats.growthPercent) >= 0 ? 'var(--primary)' : '#ef4444', fontSize: '0.9rem', marginTop: '0.5rem', fontWeight: 600 }}>
                            {Number(stats.growthPercent) >= 0 ? '+' : ''}{stats.growthPercent}% this year
                        </div>
                    </div>
                    <div style={{ borderLeft: '1px solid var(--input-border)', paddingLeft: '2rem' }}>
                        <div className="label">Active Unit Trusts</div>
                        <div style={{ fontSize: '2.5rem', fontWeight: 700, lineHeight: 1, color: 'var(--foreground)' }}>{stats.activeInvestments}</div>
                    </div>
                </div>

                <div style={{ marginTop: '2.5rem' }}>
                    <h4 style={{ marginBottom: '1rem', color: 'var(--foreground)', opacity: 0.8 }}>Performance History</h4>
                    <div style={{ height: '300px' }}>
                        <PerformanceChart />
                    </div>
                </div>
            </div>

            {/* Quick Actions Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {/* AI Advisor Entry */}
                <Link href="/chat" className="card" style={{ textDecoration: 'none', border: '1px solid var(--input-border)', transition: 'all 0.2s', background: 'var(--card-bg)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h3 style={{ margin: 0, color: 'var(--primary)' }}>Advisor AI</h3>
                        <span style={{ background: 'var(--primary)', color: 'white', padding: '0.25rem 0.75rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 700 }}>NEW</span>
                    </div>
                    <p style={{ color: 'var(--foreground)', opacity: 0.7, marginTop: '0.75rem', fontSize: '0.95rem' }}>
                        Start an interactive session to manage your account or explore products securely.
                    </p>
                    <div style={{ marginTop: '1.5rem', fontWeight: 600, color: 'var(--primary)', display: 'flex', alignItems: 'center' }}>
                        Start Session <span style={{ marginLeft: '4px' }}>&rarr;</span>
                    </div>
                </Link>

                {/* Quick Actions List */}
                <div className="card" style={{ background: 'var(--card-bg)' }}>
                    <h4 style={{ margin: 0, marginBottom: '1rem', color: 'var(--foreground)' }}>Quick Actions</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <Link href="/chat?intent=start_investment" className="btn btn-secondary" style={{ justifyContent: 'flex-start', textDecoration: 'none', textAlign: 'left' }}>
                            Start New Investment
                        </Link>
                        <Link href="/chat?intent=update_details" className="btn btn-secondary" style={{ justifyContent: 'flex-start', textDecoration: 'none', textAlign: 'left' }}>
                            Update Personal Details
                        </Link>
                        <button className="btn btn-secondary" style={{ justifyContent: 'flex-start', textAlign: 'left' }} onClick={() => alert("Simulating secure download of Tax Certificate...")}>
                            Download Tax Certificate
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
