'use client';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Jan', value: 100000 },
    { name: 'Feb', value: 102500 },
    { name: 'Mar', value: 101800 },
    { name: 'Apr', value: 106000 },
    { name: 'May', value: 109500 },
    { name: 'Jun', value: 114000 },
    { name: 'Jul', value: 118200 },
    { name: 'Aug', value: 124592 },
];

export default function PerformanceChart() {
    return (
        <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e0e0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#666', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#666', fontSize: 12 }} domain={['auto', 'auto']} />
                <Tooltip
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                    formatter={(value) => [`N$ ${value.toLocaleString()}`, 'Value']}
                />
                <Area type="monotone" dataKey="value" stroke="var(--primary)" fill="var(--primary)" fillOpacity={0.1} strokeWidth={2} />
            </AreaChart>
        </ResponsiveContainer>
    );
}
