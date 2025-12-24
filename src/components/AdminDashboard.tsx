'use client';
import { useState, useEffect } from 'react';
import { HandoffQueue } from './HandoffQueue';

interface SecurityMetrics {
    totalEvents: number;
    byType: Record<string, number>;
    bySeverity: { low: number; medium: number; high: number };
    recentLogs: Array<{
        id: string;
        eventType: string;
        severity: string;
        userId: string | null;
        timestamp: string;
        metadata: string;
    }>;
}

export default function AdminDashboard() {
    const [metrics, setMetrics] = useState<SecurityMetrics | null>(null);
    const [timeRange, setTimeRange] = useState('24h');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadMetrics();
    }, [timeRange]);

    const loadMetrics = async () => {
        try {
            const res = await fetch(`/api/security/metrics?range=${timeRange}`);
            const data = await res.json();
            if (data.metrics) {
                setMetrics(data.metrics);
            }
        } catch (e) {
            console.error('Failed to load security metrics:', e);
        } finally {
            setLoading(false);
        }
    };

    const getSeverityColor = (severity: string) => {
        switch (severity) {
            case 'high': return { bg: '#fef2f2', color: '#991b1b', border: '#fee2e2' };
            case 'medium': return { bg: '#fff7ed', color: '#9a3412', border: '#ffedd5' };
            case 'low': return { bg: '#f0fdf4', color: '#166534', border: '#dcfce7' };
            default: return { bg: '#f4f6f8', color: '#475569', border: '#e2e8f0' };
        }
    };

    return (
        <div style={{ display: 'grid', gap: '2rem' }}>
            <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h3 style={{ marginTop: 0, color: '#dc2626' }}>Security Operations Center</h3>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        {['24h', '7d', '30d'].map(range => (
                            <button
                                key={range}
                                onClick={() => setTimeRange(range)}
                                className="btn btn-secondary"
                                style={{
                                    padding: '0.4rem 0.8rem',
                                    fontSize: '0.75rem',
                                    background: timeRange === range ? 'var(--primary)' : 'transparent',
                                    color: timeRange === range ? 'white' : 'var(--foreground)'
                                }}
                            >
                                {range}
                            </button>
                        ))}
                    </div>
                </div>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '2rem', opacity: 0.6 }}>Loading metrics...</div>
                ) : !metrics || metrics.totalEvents === 0 ? (
                    <div style={{ textAlign: 'center', padding: '2rem', opacity: 0.6 }}>
                        No security events in the last {timeRange}. System is secure. ✅
                    </div>
                ) : (
                    <>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
                            <div style={{ background: '#fef2f2', padding: '1.5rem', borderRadius: '8px', border: '1px solid #fee2e2' }}>
                                <div className="label" style={{ color: '#991b1b' }}>High Severity Events</div>
                                <div style={{ fontSize: '2rem', fontWeight: 700, color: '#991b1b' }}>{metrics.bySeverity.high}</div>
                            </div>
                            <div style={{ background: '#fff7ed', padding: '1.5rem', borderRadius: '8px', border: '1px solid #ffedd5' }}>
                                <div className="label" style={{ color: '#9a3412' }}>Medium Severity</div>
                                <div style={{ fontSize: '2rem', fontWeight: 700, color: '#9a3412' }}>{metrics.bySeverity.medium}</div>
                            </div>
                            <div style={{ background: '#f0fdf4', padding: '1.5rem', borderRadius: '8px', border: '1px solid #dcfce7' }}>
                                <div className="label" style={{ color: '#166534' }}>Total Events</div>
                                <div style={{ fontSize: '2rem', fontWeight: 700, color: '#166534' }}>{metrics.totalEvents}</div>
                            </div>
                        </div>

                        <h4 style={{ marginTop: '2.5rem', marginBottom: '1rem' }}>Recent Security Logs</h4>
                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                                <thead>
                                    <tr style={{ textAlign: 'left', borderBottom: '2px solid #eee', color: '#666' }}>
                                        <th style={{ padding: '0.75rem' }}>Timestamp</th>
                                        <th style={{ padding: '0.75rem' }}>Severity</th>
                                        <th style={{ padding: '0.75rem' }}>Event Type</th>
                                        <th style={{ padding: '0.75rem' }}>User ID</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {metrics.recentLogs.map(log => {
                                        const severityStyle = getSeverityColor(log.severity);
                                        return (
                                            <tr key={log.id} style={{ borderBottom: '1px solid #f4f6f8' }}>
                                                <td style={{ padding: '0.75rem' }}>{new Date(log.timestamp).toLocaleString()}</td>
                                                <td style={{ padding: '0.75rem' }}>
                                                    <span style={{
                                                        background: severityStyle.bg,
                                                        color: severityStyle.color,
                                                        padding: '0.2rem 0.5rem',
                                                        borderRadius: '4px',
                                                        fontSize: '0.75rem',
                                                        textTransform: 'uppercase'
                                                    }}>
                                                        {log.severity}
                                                    </span>
                                                </td>
                                                <td style={{ padding: '0.75rem' }}>{log.eventType.replace(/_/g, ' ')}</td>
                                                <td style={{ padding: '0.75rem', fontFamily: 'monospace', fontSize: '0.85rem' }}>
                                                    {log.userId || 'system'}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}
            </div>

            <HandoffQueue role="ADMIN" />
        </div>
    );
}
