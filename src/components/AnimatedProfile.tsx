'use client';
import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export default function AnimatedProfile({ user }: { user: any }) {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        password: '',
        image: user?.image || ''
    });
    const [msg, setMsg] = useState({ text: '', type: '' });

    // 3D Tilt Logic
    const ref = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setMsg({ text: 'Updating...', type: 'info' });

        const res = await fetch('/api/user/update', {
            method: 'POST',
            body: JSON.stringify(formData),
            headers: { 'Content-Type': 'application/json' }
        });

        if (res.ok) {
            setMsg({ text: 'Profile updated successfully!', type: 'success' });
            router.refresh();
        } else {
            setMsg({ text: 'Failed to update profile.', type: 'error' });
        }
    };

    // Handle null user
    if (!user) {
        return (
            <div style={{ textAlign: 'center', padding: '2rem', color: 'white' }}>
                <p style={{ opacity: 0.6 }}>Loading profile...</p>
            </div>
        );
    }

    return (
        <div style={{ perspective: 1000 }}>
            <motion.div
                ref={ref}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                    maxWidth: '600px',
                    margin: '2rem auto',
                    background: 'rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '20px',
                    padding: '3rem',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                }}
            >
                <div style={{ transform: "translateZ(50px)" }}>
                    <h2 style={{ color: 'white', marginTop: 0, textAlign: 'center', marginBottom: '2rem', textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>My Profile</h2>

                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
                        <div style={{
                            width: '120px', height: '120px', borderRadius: '50%',
                            background: formData.image ? `url(${formData.image}) center/cover` : 'rgba(255,255,255,0.1)',
                            border: '4px solid rgba(255,255,255,0.2)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: 'rgba(255,255,255,0.5)', fontSize: '3rem',
                            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3)'
                        }}>
                            {!formData.image && <span>?</span>}
                        </div>
                        <div style={{ width: '100%', display: 'flex', gap: '0.5rem' }}>
                            <input
                                type="text"
                                className="glass-input"
                                placeholder="Image URL"
                                value={formData.image}
                                onChange={e => setFormData({ ...formData, image: e.target.value })}
                            />
                            <button type="button" className="glass-btn" onClick={() => setFormData({ ...formData, image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + formData.name })}>
                                🎲
                            </button>
                        </div>
                    </div>

                    {msg.text && (
                        <div style={{
                            padding: '1rem', marginBottom: '1rem', borderRadius: '8px',
                            background: msg.type === 'error' ? 'rgba(254, 226, 226, 0.2)' : msg.type === 'success' ? 'rgba(220, 252, 231, 0.2)' : 'rgba(224, 242, 254, 0.2)',
                            color: msg.type === 'error' ? '#fca5a5' : msg.type === 'success' ? '#86efac' : '#7dd3fc',
                            backdropFilter: 'blur(4px)', fontWeight: 500, textAlign: 'center'
                        }}>
                            {msg.text}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label className="glass-label">Full Name</label>
                            <input type="text" className="glass-input" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                        </div>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label className="glass-label">Email</label>
                            <input type="email" className="glass-input" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                        </div>
                        <div style={{ marginBottom: '2rem' }}>
                            <label className="glass-label">New Password</label>
                            <input type="password" className="glass-input" placeholder="••••••••" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} />
                        </div>

                        <button type="submit" className="glass-btn-primary">Save Changes</button>
                    </form>
                </div>
            </motion.div>

            <style jsx global>{`
            .glass-input {
                width: 100%;
                padding: 1rem;
                background: rgba(0, 0, 0, 0.2);
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 12px;
                color: white;
                font-size: 1rem;
                transition: all 0.3s;
                outline: none;
            }
            .glass-input:focus {
                background: rgba(0, 0, 0, 0.4);
                border-color: rgba(255, 255, 255, 0.3);
                box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.1);
            }
            .glass-label {
                display: block;
                color: rgba(255, 255, 255, 0.7);
                margin-bottom: 0.5rem;
                font-size: 0.9rem;
                font-weight: 500;
            }
            .glass-btn {
                padding: 1rem;
                background: rgba(255, 255, 255, 0.1);
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 12px;
                color: white;
                cursor: pointer;
                transition: all 0.3s;
            }
            .glass-btn:hover {
                background: rgba(255, 255, 255, 0.2);
            }
            .glass-btn-primary {
                width: 100%;
                padding: 1rem;
                background: linear-gradient(135deg, #00965e 0%, #00b371 100%);
                border: none;
                border-radius: 12px;
                color: white;
                font-weight: 700;
                font-size: 1.1rem;
                cursor: pointer;
                box-shadow: 0 10px 15px -3px rgba(0, 150, 94, 0.3);
                transition: all 0.3s;
            }
            .glass-btn-primary:hover {
                transform: translateY(-2px);
                box-shadow: 0 20px 25px -5px rgba(0, 150, 94, 0.4);
            }
        `}</style>
        </div>
    );
}
