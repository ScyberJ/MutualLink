'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface HandoffRequestModalProps {
    onClose: () => void;
    onSubmit: (data: { topic: string; contactMethod: string; message: string }) => void;
}

export function HandoffRequestModal({ onClose, onSubmit }: HandoffRequestModalProps) {
    const [topic, setTopic] = useState('');
    const [contactMethod, setContactMethod] = useState('email');
    const [message, setMessage] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const topics = [
        'Tax-related query',
        'Financial advice needed',
        'Complaint or dispute',
        'Complex product question',
        'Account issues',
        'Other'
    ];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!topic || !message.trim()) return;

        setSubmitting(true);
        try {
            await onSubmit({ topic, contactMethod, message });
            onClose();
        } catch (error) {
            console.error('Failed to submit handoff request:', error);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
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
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                    className="card"
                    style={{
                        maxWidth: '500px',
                        width: '100%',
                        background: 'var(--card-bg)',
                        padding: '2rem',
                        position: 'relative',
                        maxHeight: '90vh',
                        overflowY: 'auto'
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
                    >
                        ×
                    </button>

                    <h2 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>Request Human Assistance</h2>
                    <p style={{ color: 'var(--foreground)', opacity: 0.8, marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                        Need to speak with one of our advisers? Fill in the details below and we'll get back to you.
                    </p>

                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: 'var(--foreground)' }}>
                                What do you need help with? *
                            </label>
                            <select
                                value={topic}
                                onChange={(e) => setTopic(e.target.value)}
                                required
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    borderRadius: '4px',
                                    border: '1px solid var(--input-border)',
                                    background: 'var(--background)',
                                    color: 'var(--foreground)',
                                    fontSize: '1rem'
                                }}
                            >
                                <option value="">Select a topic...</option>
                                {topics.map(t => (
                                    <option key={t} value={t}>{t}</option>
                                ))}
                            </select>
                        </div>

                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: 'var(--foreground)' }}>
                                How should we contact you? *
                            </label>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                                    <input
                                        type="radio"
                                        value="email"
                                        checked={contactMethod === 'email'}
                                        onChange={(e) => setContactMethod(e.target.value)}
                                    />
                                    <span style={{ color: 'var(--foreground)' }}>Email</span>
                                </label>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                                    <input
                                        type="radio"
                                        value="phone"
                                        checked={contactMethod === 'phone'}
                                        onChange={(e) => setContactMethod(e.target.value)}
                                    />
                                    <span style={{ color: 'var(--foreground)' }}>Phone</span>
                                </label>
                            </div>
                        </div>

                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: 'var(--foreground)' }}>
                                Please describe your query *
                            </label>
                            <textarea
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                required
                                rows={4}
                                placeholder="Provide details about what you need help with..."
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    borderRadius: '4px',
                                    border: '1px solid var(--input-border)',
                                    background: 'var(--background)',
                                    color: 'var(--foreground)',
                                    fontSize: '1rem',
                                    resize: 'vertical',
                                    fontFamily: 'inherit'
                                }}
                            />
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                            <button
                                type="button"
                                onClick={onClose}
                                className="btn btn-secondary"
                                disabled={submitting}
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={submitting || !topic || !message.trim()}
                            >
                                {submitting ? 'Submitting...' : 'Submit Request'}
                            </button>
                        </div>
                    </form>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
