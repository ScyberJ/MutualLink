'use client';

import Ballpit from '../Ballpit'; // Assuming Ballpit is in src/components/Ballpit.tsx
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function HeroSection({ userName }: { userName: string }) {
    const [theme, setTheme] = useState('light');

    useEffect(() => {
        // Initial check
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        setTheme(currentTheme);

        // Observer for changes
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'attributes' && mutation.attributeName === 'data-theme') {
                    const newTheme = document.documentElement.getAttribute('data-theme') || 'light';
                    setTheme(newTheme);
                }
            });
        });

        observer.observe(document.documentElement, { attributes: true });

        return () => observer.disconnect();
    }, []);

    const isDark = theme === 'dark';

    return (
        <div style={{
            position: 'relative',
            height: '400px',
            borderRadius: '24px',
            overflow: 'hidden',
            marginBottom: '2rem',
            background: isDark ? '#0f172a' : 'var(--card-bg)', // Darker bg for dark mode
            boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)',
            transition: 'background 0.3s ease'
        }}>
            {/* Interactive Background */}
            <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
                <Ballpit
                    count={50}
                    gravity={0.5}
                    friction={0.995}
                    wallBounce={0.9}
                    followCursor={true}
                    // Colors: Start with Mutual Green, then variation. 
                    // Dark Mode: Brighter/Neon greens to pop against dark. Light Mode: standard corporate greens.
                    colors={isDark
                        ? [0x00ff9d, 0x00cc7a, 0x005c3a] // Neon green / Bright
                        : [0x00965e, 0x00b371, 0x005c3a] // Standard corporate
                    }
                    ambientColor={isDark ? 0x111111 : 0xffffff}
                />
            </div>

            {/* Content Overlay */}
            <div style={{
                position: 'absolute',
                inset: 0,
                zIndex: 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                padding: '3rem',
                // Dynamic gradient for readability based on theme
                background: isDark
                    ? 'linear-gradient(90deg, rgba(15,23,42,0.95) 0%, rgba(15,23,42,0.6) 60%, rgba(15,23,42,0) 100%)'
                    : 'linear-gradient(90deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.4) 60%, rgba(255,255,255,0) 100%)',
                pointerEvents: 'none' // Allow clicking through to balls if mostly empty, but button needs events
            }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    style={{ pointerEvents: 'auto' }}
                >
                    <h1 style={{
                        fontSize: '3.5rem',
                        fontWeight: 800,
                        color: isDark ? '#f8fafc' : '#1a1a1a',
                        marginBottom: '0.5rem',
                        lineHeight: 1.1
                    }}>
                        Hello, {userName}.
                    </h1>
                    <p style={{
                        fontSize: '1.5rem',
                        color: isDark ? '#cbd5e1' : '#4a4a4a',
                        maxWidth: '500px',
                        fontWeight: 500
                    }}>
                        Your financial future looks bright today. What would you like to achieve?
                    </p>
                </motion.div>
            </div>
        </div>
    );
}
