'use client';

interface RoleBadgeProps {
    role: string;
}

const roleConfig: Record<string, { color: string; bgColor: string; icon: string }> = {
    CUSTOMER: { color: '#00965e', bgColor: 'rgba(0, 150, 94, 0.1)', icon: '👤' },
    AGENT: { color: '#3b82f6', bgColor: 'rgba(59, 130, 246, 0.1)', icon: '💼' },
    ADMIN: { color: '#ef4444', bgColor: 'rgba(239, 68, 68, 0.1)', icon: '⚡' }
};

export function RoleBadge({ role }: RoleBadgeProps) {
    const config = roleConfig[role] || roleConfig.CUSTOMER;

    return (
        <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.5rem 1rem',
            borderRadius: '20px',
            background: config.bgColor,
            border: `2px solid ${config.color}`,
            fontSize: '0.9rem',
            fontWeight: 600,
            color: config.color
        }}>
            <span>{config.icon}</span>
            <span>Viewing as: {role}</span>
        </div>
    );
}
