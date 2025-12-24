'use client';
import { useState, useEffect } from 'react';
import { HandoffQueue } from './HandoffQueue';

interface Customer {
    id: string;
    email: string;
    name: string | null;
    createdAt: string;
}

export default function AgentDashboard() {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadCustomers();
    }, []);

    const loadCustomers = async () => {
        try {
            const res = await fetch('/api/customers');
            const data = await res.json();
            if (data.customers) {
                setCustomers(data.customers);
            }
        } catch (e) {
            console.error('Failed to load customers:', e);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ display: 'grid', gap: '2rem' }}>
            <div className="card">
                <h3 style={{ marginTop: 0 }}>Agent Portal - Customer Overview</h3>
                <p style={{ color: 'var(--foreground)', opacity: 0.7, marginBottom: '1.5rem' }}>
                    Select a customer to view their profile and assist with inquiries.
                </p>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '2rem', opacity: 0.6 }}>Loading customers...</div>
                ) : customers.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '2rem', opacity: 0.6 }}>
                        No customers registered yet. Customers will appear here when they sign up.
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {customers.map((c) => (
                            <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', border: '1px solid var(--input-border)', borderRadius: '4px' }}>
                                <div>
                                    <div style={{ fontWeight: 600, color: 'var(--foreground)' }}>
                                        {c.name || 'Unnamed Customer'}
                                    </div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--foreground)', opacity: 0.7 }}>
                                        {c.email}
                                    </div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--foreground)', opacity: 0.5, marginTop: '0.25rem' }}>
                                        Joined: {new Date(c.createdAt).toLocaleDateString()}
                                    </div>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <button className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>
                                        View Profile
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <HandoffQueue role="AGENT" />
        </div>
    );
}
