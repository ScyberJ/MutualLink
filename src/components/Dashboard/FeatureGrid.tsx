'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const features = [
    {
        title: "Ask MutualLink AI",
        description: "Get instant answers about your policies, market trends, or financial planning.",
        icon: "🤖",
        link: "/chat",
        color: "linear-gradient(135deg, #00965e 0%, #00b371 100%)",
        textColor: "white"
    },
    {
        title: "My Portfolio",
        description: "Securely view your investments and performance history.",
        icon: "📈",
        link: "/portfolio", // Now links to real page
        color: "var(--card-bg)",
        textColor: "var(--foreground)",
        border: "1px solid var(--input-border)"
    },
    {
        title: "Upload Documents",
        description: "Submit tax certificates, ID copies, or claim forms securely.",
        icon: "📤",
        link: "/documents", // Now links to real page
        color: "var(--card-bg)",
        textColor: "var(--foreground)",
        border: "1px solid var(--input-border)"
    }
];

export default function FeatureGrid() {
    return (
        <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem',
            marginBottom: '3rem'
        }}>
            {features.map((feature, idx) => (
                <Link href={feature.link} key={idx} style={{ textDecoration: 'none' }}>
                    <motion.div
                        whileHover={{ y: -5, boxShadow: '0 10px 30px -10px rgba(0,0,0,0.1)' }}
                        style={{
                            background: feature.color,
                            padding: '2rem',
                            borderRadius: '20px',
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            color: feature.textColor,
                            border: feature.border || 'none',
                            position: 'relative',
                            overflow: 'hidden'
                        }}
                    >
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{feature.icon}</div>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 700, margin: '0 0 0.5rem 0' }}>{feature.title}</h3>
                        <p style={{ opacity: 0.9, lineHeight: 1.5, fontSize: '1rem', margin: 0 }}>{feature.description}</p>

                        {/* Decorative element for the primary card */}
                        {idx === 0 && (
                            <div style={{
                                position: 'absolute',
                                right: -20,
                                bottom: -20,
                                width: '100px',
                                height: '100px',
                                background: 'rgba(255,255,255,0.2)',
                                borderRadius: '50%',
                                filter: 'blur(20px)'
                            }} />
                        )}
                    </motion.div>
                </Link>
            ))}
        </div>
    );
}
