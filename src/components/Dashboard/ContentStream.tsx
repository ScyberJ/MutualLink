'use client';

import { motion } from 'framer-motion';

const items = [
    {
        category: "GUIDE",
        title: "5 Rules for Tax-Free Savings",
        image: "📚",
        color: "#e0f2fe",
        textColor: "#0369a1",
        slug: "tax-free-savings-rules"
    },
    {
        category: "INSIGHT",
        title: "Market Update: Q4 2025",
        image: "🌍",
        color: "#f0fdf4",
        textColor: "#15803d",
        slug: "market-update-q4-2025"
    },
    {
        category: "PROMO",
        title: "Get 15% off Life Cover",
        image: "🛡️",
        color: "#fef2f2",
        textColor: "#b91c1c",
        slug: "life-cover-promo-15"
    },
    {
        category: "TIP",
        title: "How compounding works",
        image: "💡",
        color: "#fff7ed",
        textColor: "#c2410c",
        slug: "compounding-explained"
    }
];

import Link from 'next/link';

export default function ContentStream() {
    return (
        <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem', opacity: 0.8 }}>Discover More</h3>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                gap: '1.5rem'
            }}>
                {items.map((item, idx) => (
                    <Link href={`/resources/${item.slug}`} key={idx} style={{ textDecoration: 'none', color: 'inherit' }}>
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            style={{
                                background: 'var(--card-bg)',
                                borderRadius: '16px',
                                overflow: 'hidden',
                                border: '1px solid var(--input-border)',
                                cursor: 'pointer',
                                height: '100%'
                            }}
                        >
                            <div style={{
                                height: '100px',
                                background: item.color,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '3rem'
                            }}>
                                {item.image}
                            </div>
                            <div style={{ padding: '1.25rem' }}>
                                <div style={{
                                    fontSize: '0.75rem',
                                    fontWeight: 700,
                                    color: item.textColor,
                                    marginBottom: '0.5rem',
                                    letterSpacing: '0.05em'
                                }}>
                                    {item.category}
                                </div>
                                <h4 style={{
                                    margin: 0,
                                    fontSize: '1.1rem',
                                    fontWeight: 600,
                                    lineHeight: 1.4
                                }}>
                                    {item.title}
                                </h4>
                            </div>
                        </motion.div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
