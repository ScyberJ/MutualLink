'use client';
import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { ThemeToggle } from './ThemeToggle';
import { RoleBadge } from './RoleBadge';
import { RoleSwitcher } from './RoleSwitcher';

interface UserMenuProps {
    userName?: string;
    userEmail?: string;
    role: string;
}

export function UserMenu({ userName, userEmail, role }: UserMenuProps) {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);

    return (
        <div ref={menuRef} style={{ position: 'relative' }}>
            {/* Menu Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.5rem 0.75rem',
                    background: 'var(--card-bg)',
                    border: '1px solid var(--input-border)',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    color: 'var(--foreground)',
                    transition: 'all 0.2s'
                }}
                onMouseOver={(e) => {
                    e.currentTarget.style.background = 'var(--background)';
                }}
                onMouseOut={(e) => {
                    e.currentTarget.style.background = 'var(--card-bg)';
                }}
            >
                <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'var(--primary)',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: '0.9rem'
                }}>
                    {(userName?.[0] || userEmail?.[0] || 'U').toUpperCase()}
                </div>
                <span style={{ fontWeight: 600, fontSize: '0.9rem' }} className="username-text">
                    {userName || userEmail?.split('@')[0] || 'User'}
                </span>
                <svg
                    style={{
                        width: '16px',
                        height: '16px',
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s'
                    }}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
                <div
                    style={{
                        position: 'absolute',
                        top: 'calc(100% + 0.5rem)',
                        right: 0,
                        minWidth: '250px',
                        background: 'var(--card-bg)',
                        border: '1px solid var(--input-border)',
                        borderRadius: '4px',
                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                        zIndex: 1000,
                        overflow: 'hidden'
                    }}
                >
                    {/* User Info Section */}
                    <div style={{
                        padding: '1rem',
                        borderBottom: '1px solid var(--input-border)',
                        background: 'var(--background)'
                    }}>
                        <div style={{ fontWeight: 600, marginBottom: '0.25rem', color: 'var(--foreground)' }}>
                            {userName || userEmail?.split('@')[0]}
                        </div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--foreground)', opacity: 0.7 }}>
                            {userEmail}
                        </div>
                        <div style={{ marginTop: '0.5rem' }}>
                            <RoleBadge role={role} />
                        </div>
                    </div>

                    {/* Menu Items */}
                    <div style={{ padding: '0.5rem 0' }}>
                        <Link
                            href="/profile"
                            onClick={() => setIsOpen(false)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                padding: '0.75rem 1rem',
                                color: 'var(--foreground)',
                                textDecoration: 'none',
                                transition: 'background 0.2s'
                            }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.background = 'var(--background)';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.background = 'transparent';
                            }}
                        >
                            <span>👤</span>
                            <span>View Profile</span>
                        </Link>

                        <div style={{ borderTop: '1px solid var(--input-border)', margin: '0.5rem 0' }} />

                        <Link
                            href="/api/auth/signout"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                padding: '0.75rem 1rem',
                                color: '#ef4444',
                                textDecoration: 'none',
                                transition: 'background 0.2s'
                            }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.background = 'transparent';
                            }}
                        >
                            <span>🚪</span>
                            <span>Sign Out</span>
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
}
