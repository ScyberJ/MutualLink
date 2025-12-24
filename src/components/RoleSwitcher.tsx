'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface RoleSwitcherProps {
    currentRole: string;
}

export function RoleSwitcher({ currentRole }: RoleSwitcherProps) {
    const [isOpen, setIsOpen] = useState(false);
    const router = useRouter();

    const roles = ['CUSTOMER', 'AGENT', 'ADMIN'];

    const switchRole = async (newRole: string) => {
        try {
            const res = await fetch('/api/demo/switch-role', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ role: newRole })
            });

            if (res.ok) {
                router.refresh();
                setIsOpen(false);
            }
        } catch (e) {
            console.error('Role switch failed:', e);
        }
    };

    return (
        <div style={{ position: 'relative' }}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="btn btn-secondary"
                style={{ fontSize: '0.85rem', padding: '0.4rem 0.8rem' }}
            >
                🔄 Switch Role (Demo)
            </button>

            {isOpen && (
                <>
                    <div
                        onClick={() => setIsOpen(false)}
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            zIndex: 999
                        }}
                    />
                    <div
                        className="card"
                        style={{
                            position: 'absolute',
                            top: 'calc(100% + 0.5rem)',
                            right: 0,
                            minWidth: '200px',
                            padding: '0.5rem',
                            zIndex: 1000,
                            boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                        }}
                    >
                        <div style={{ padding: '0.5rem', fontSize: '0.75rem', opacity: 0.7, borderBottom: '1px solid var(--input-border)', marginBottom: '0.5rem' }}>
                            ⚠️ Demo Mode Only
                        </div>
                        {roles.map(role => (
                            <button
                                key={role}
                                onClick={() => switchRole(role)}
                                disabled={role === currentRole}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    background: role === currentRole ? 'var(--primary)' : 'transparent',
                                    color: role === currentRole ? 'white' : 'var(--foreground)',
                                    border: 'none',
                                    borderRadius: '4px',
                                    cursor: role === currentRole ? 'not-allowed' : 'pointer',
                                    textAlign: 'left',
                                    fontSize: '0.9rem',
                                    opacity: role === currentRole ? 0.5 : 1,
                                    marginBottom: '0.25rem'
                                }}
                            >
                                {role === currentRole ? '✓ ' : ''}{role}
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}
