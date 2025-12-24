'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ProfileForm({ user }: { user: any }) {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: user.name || '',
        email: user.email || '',
        password: '',
        image: user.image || ''
    });
    const [msg, setMsg] = useState({ text: '', type: '' });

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
            router.refresh(); // Refresh server components
        } else {
            setMsg({ text: 'Failed to update profile.', type: 'error' });
        }
    };

    return (
        <div className="card" style={{ maxWidth: '600px', margin: '2rem auto' }}>
            <h2 style={{ color: 'var(--primary)', marginTop: 0 }}>My Profile</h2>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
                <div style={{
                    width: '100px', height: '100px', borderRadius: '50%',
                    background: formData.image ? `url(${formData.image}) center/cover` : '#eee',
                    border: '2px solid var(--primary)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#888', fontSize: '2rem'
                }}>
                    {!formData.image && <span>?</span>}
                </div>
                <div>
                    <input
                        type="text"
                        className="input"
                        placeholder="Image URL"
                        value={formData.image}
                        onChange={e => setFormData({ ...formData, image: e.target.value })}
                    />
                    <button type="button" className="btn btn-secondary" style={{ fontSize: '0.8rem', padding: '0.3rem 0.8rem' }} onClick={() => setFormData({ ...formData, image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + formData.name })}>
                        Generate Random Avatar
                    </button>
                </div>
            </div>

            {msg.text && (
                <div style={{
                    padding: '1rem', marginBottom: '1rem', borderRadius: '8px',
                    background: msg.type === 'error' ? '#fee2e2' : msg.type === 'success' ? '#dcfce7' : '#e0f2fe',
                    color: msg.type === 'error' ? '#991b1b' : msg.type === 'success' ? '#166534' : '#075985'
                }}>
                    {msg.text}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '1rem' }}>
                    <label className="label">Full Name</label>
                    <input type="text" className="input" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                    <label className="label">Email</label>
                    <input type="email" className="input" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                    <label className="label">New Password (leave blank to keep current)</label>
                    <input type="password" className="input" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} />
                </div>

                <button type="submit" className="btn btn-primary">Save Changes</button>
            </form>
        </div>
    );
}
