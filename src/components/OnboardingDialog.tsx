'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

interface OnboardingDialogProps {
    onClose: () => void;
    onQuickAction: (action: string) => void;
}

export function OnboardingDialog({ onClose, onQuickAction }: OnboardingDialogProps) {
    const quickActions = [
        { id: 'start_unit_trust', label: '🏦 Start a Unit Trust', icon: '📈' },
        { id: 'update_details', label: '✏️ Update My Details', icon: '👤' },
        { id: 'learn_products', label: '📚 Learn About Products', icon: '💼' },
        { id: 'check_performance', label: '📊 Check Performance', icon: '📉' },
        { id: 'get_help', label: '💬 General Support', icon: '🆘' }
    ];

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000,
                    padding: '1rem'
                }}
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                    className="card"
                    style={{
                        maxWidth: '600px',
                        width: '100%',
                        background: 'var(--card-bg)',
                        padding: '2rem',
                        position: 'relative'
                    }}
                >
                    <button
                        onClick={onClose}
                        style={{
                            position: 'absolute',
                            top: '1rem',
                            right: '1rem',
                            background: 'none',
                            border: 'none',
                            fontSize: '1.5rem',
                            cursor: 'pointer',
                            color: 'var(--foreground)',
                            opacity: 0.6
                        }}
                        onMouseOver={e => e.currentTarget.style.opacity = '1'}
                        onMouseOut={e => e.currentTarget.style.opacity = '0.6'}
                    >
                        ×
                    </button>

                    <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                        <h2 style={{ color: 'var(--primary)', marginBottom: '0.5rem', fontSize: '2rem' }}>
                            Welcome to MutualLink! 👋
                        </h2>
                        <p style={{ color: 'var(--foreground)', opacity: 0.8, fontSize: '1.1rem', lineHeight: 1.6 }}>
                            I'm your Old Mutual Namibia assistant. I can help you with:
                        </p>
                    </div>

                    <div style={{ display: 'grid', gap: '1rem', marginBottom: '2rem' }}>
                        {quickActions.map((action) => (
                            <button
                                key={action.id}
                                onClick={() => {
                                    onQuickAction(action.id);
                                    onClose();
                                }}
                                className="btn btn-secondary"
                                style={{
                                    padding: '1rem 1.5rem',
                                    fontSize: '1rem',
                                    textAlign: 'left',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '1rem',
                                    justifyContent: 'flex-start',
                                    transition: 'all 0.2s'
                                }}
                            >
                                <span style={{ fontSize: '1.5rem' }}>{action.icon}</span>
                                <span>{action.label}</span>
                            </button>
                        ))}
                    </div>

                    <div style={{
                        fontSize: '0.85rem',
                        color: 'var(--foreground)',
                        opacity: 0.6,
                        textAlign: 'center',
                        padding: '1rem',
                        background: 'var(--background)',
                        borderRadius: '4px'
                    }}>
                        💡 <strong>Tip:</strong> This is a demo using mock data. No real financial transactions occur here.
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}

export function useOnboarding() {
    const [showOnboarding, setShowOnboarding] = useState(false);

    useEffect(() => {
        const hasSeenOnboarding = localStorage.getItem('mutuallink-onboarding-seen');
        if (!hasSeenOnboarding) {
            setShowOnboarding(true);
        }
    }, []);

    const dismissOnboarding = () => {
        localStorage.setItem('mutuallink-onboarding-seen', 'true');
        setShowOnboarding(false);
    };

    return { showOnboarding, dismissOnboarding };
}
