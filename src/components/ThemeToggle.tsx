'use client';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export function ThemeToggle() {
    const [theme, setTheme] = useState('light');

    useEffect(() => {
        const saved = localStorage.getItem('theme') || 'light';
        setTheme(saved);
        document.documentElement.setAttribute('data-theme', saved);
    }, []);

    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
        document.documentElement.setAttribute('data-theme', newTheme);
    };

    return (
        <button
            onClick={toggleTheme}
            style={{
                position: 'relative',
                width: '60px',
                height: '30px',
                borderRadius: '20px',
                background: theme === 'light' ? '#cbd5e1' : '#1e293b',
                border: 'none',
                cursor: 'pointer',
                padding: '2px',
                overflow: 'hidden',
                transition: 'background 0.3s'
            }}
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
        >
            <motion.div
                layout
                transition={{ type: "spring", stiffness: 700, damping: 30 }}
                style={{
                    width: '26px',
                    height: '26px',
                    borderRadius: '50%',
                    background: theme === 'light' ? '#fbbf24' : '#f8fafc',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                }}
                animate={{
                    x: theme === 'light' ? 0 : 30
                }}
            >
                {theme === 'light' ? (
                    <span style={{ fontSize: '14px' }}>☀️</span>
                ) : (
                    <span style={{ fontSize: '14px' }}>🌙</span>
                )}
            </motion.div>
        </button>
    );
}
