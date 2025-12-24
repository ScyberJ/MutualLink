'use client';
import LaserFlow from '@/components/LaserFlow';

export default function ClientBackground({ children }: { children: React.ReactNode }) {
    return (
        <div style={{ position: 'relative', minHeight: '100vh', overflow: 'hidden' }}>
            <LaserFlow />
            <div style={{ position: 'relative', zIndex: 1 }}>
                {children}
            </div>
        </div>
    );
}
