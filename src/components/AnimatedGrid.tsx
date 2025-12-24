'use client';
import { motion } from 'framer-motion';

export default function AnimatedGrid() {
    return (
        <div className="fixed inset-0 z-[-1] overflow-hidden bg-slate-950">
            <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 50%, #1e293b 0%, #020617 100%)' }}></div>

            {/* Animated Grid SVG */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                transition={{ duration: 1.5 }}
                className="absolute inset-0"
                style={{
                    backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)`,
                    backgroundSize: '50px 50px',
                }}
            >
            </motion.div>

            {/* Floating Orbs */}
            <motion.div
                animate={{
                    x: [0, 100, 0],
                    y: [0, -50, 0],
                    scale: [1, 1.2, 1]
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-30 mix-blend-screen"
                style={{ background: '#00965e' }}
            />
            <motion.div
                animate={{
                    x: [0, -150, 0],
                    y: [0, 100, 0],
                    scale: [1, 1.5, 1]
                }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-3xl opacity-20 mix-blend-screen"
                style={{ background: '#FFB81C' }}
            />
        </div>
    );
}
