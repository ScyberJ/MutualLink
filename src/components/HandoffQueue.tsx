'use client';
import { useState, useEffect } from 'react';

interface HandoffRequest {
    id: string;
    userId: string;
    topic: string;
    contactMethod: string;
    message: string;
    status: string;
    createdAt: string;
}

interface HandoffQueueProps {
    role: string;
}

export function HandoffQueue({ role }: HandoffQueueProps) {
    const [handoffs, setHandoffs] = useState<HandoffRequest[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<string>('all');

    useEffect(() => {
        loadHandoffs();
    }, []);

    const loadHandoffs = async () => {
        try {
            const res = await fetch('/api/handoff');
            const data = await res.json();
            if (data.handoffs) {
                setHandoffs(data.handoffs);
            }
        } catch (e) {
            console.error('Failed to load handoffs:', e);
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (id: string, newStatus: string) => {
        try {
            const res = await fetch(`/api/handoff/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus })
            });

            if (res.ok) {
                loadHandoffs();
            }
        } catch (e) {
            console.error('Failed to update status:', e);
        }
    };

    const filteredHandoffs = handoffs.filter(h => {
        if (filter === 'all') return true;
        return h.status === filter;
    });

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'new': return { bg: 'rgba(239, 68, 68, 0.1)', color: '#ef4444' };
            case 'in_progress': return { bg: 'rgba(251, 191, 36, 0.1)', color: '#fbbf24' };
            case 'completed': return { bg: 'rgba(34, 197, 94, 0.1)', color: '#22c55e' };
            default: return { bg: 'var(--background)', color: 'var(--foreground)' };
        }
    };

    if (loading) {
        return <div style={{ padding: '1rem', opacity: 0.6 }}>Loading handoff requests...</div>;
    }

    return (
        <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3 style={{ margin: 0, color: 'var(--foreground)' }}>Handoff Queue</h3>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {['all', 'new', 'in_progress', 'completed'].map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className="btn btn-secondary"
                            style={{
                                padding: '0.4rem 0.8rem',
                                fontSize: '0.85rem',
                                background: filter === f ? 'var(--primary)' : 'transparent',
                                color: filter === f ? 'white' : 'var(--foreground)'
                            }}
                        >
                            {f.replace('_', ' ')}
                        </button>
                    ))}
                </div>
            </div>

            {filteredHandoffs.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--foreground)', opacity: 0.6 }}>
                    No handoff requests {filter !== 'all' ? `with status "${filter}"` : ''}
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {filteredHandoffs.map(handoff => {
                        const statusStyle = getStatusColor(handoff.status);
                        return (
                            <div
                                key={handoff.id}
                                style={{
                                    border: '1px solid var(--input-border)',
                                    borderRadius: '4px',
                                    padding: '1rem',
                                    background: 'var(--background)'
                                }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.75rem' }}>
                                    <div>
                                        <div style={{ fontWeight: 600, color: 'var(--foreground)', marginBottom: '0.25rem' }}>
                                            {handoff.topic}
                                        </div>
                                        <div style={{ fontSize: '0.85rem', color: 'var(--foreground)', opacity: 0.7 }}>
                                            User: {handoff.userId} • Contact via: {handoff.contactMethod}
                                        </div>
                                    </div>
                                    <div style={{
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '12px',
                                        background: statusStyle.bg,
                                        color: statusStyle.color,
                                        fontSize: '0.75rem',
                                        fontWeight: 600
                                    }}>
                                        {handoff.status.replace('_', ' ')}
                                    </div>
                                </div>

                                <div style={{ marginBottom: '0.75rem', fontSize: '0.9rem', color: 'var(--foreground)', opacity: 0.8 }}>
                                    {handoff.message}
                                </div>

                                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                    <div style={{ fontSize: '0.75rem', opacity: 0.6, flex: 1 }}>
                                        {new Date(handoff.createdAt).toLocaleString()}
                                    </div>
                                    {(role === 'AGENT' || role === 'ADMIN') && handoff.status !== 'completed' && (
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            {handoff.status === 'new' && (
                                                <button
                                                    onClick={() => updateStatus(handoff.id, 'in_progress')}
                                                    className="btn btn-secondary"
                                                    style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                                                >
                                                    Start Working
                                                </button>
                                            )}
                                            <button
                                                onClick={() => updateStatus(handoff.id, 'completed')}
                                                className="btn"
                                                style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', background: '#22c55e', color: 'white', border: 'none' }}
                                            >
                                                Mark Complete
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
