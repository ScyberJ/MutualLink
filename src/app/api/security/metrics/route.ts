import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// Get security metrics
export async function GET(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user?.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const role = session.user.role;
        if (role !== 'ADMIN') {
            return NextResponse.json({ error: 'Forbidden - Admin access required' }, { status: 403 });
        }

        const { searchParams } = new URL(req.url);
        const timeRange = searchParams.get('range') || '24h';

        // Calculate time threshold
        const now = new Date();
        let since = new Date();

        switch (timeRange) {
            case '24h':
                since.setHours(now.getHours() - 24);
                break;
            case '7d':
                since.setDate(now.getDate() - 7);
                break;
            case '30d':
                since.setDate(now.getDate() - 30);
                break;
            default:
                since.setHours(now.getHours() - 24);
        }

        // Get security logs
        const logs = await prisma.securityLog.findMany({
            where: {
                timestamp: {
                    gte: since
                }
            },
            orderBy: {
                timestamp: 'desc'
            }
        });

        // Calculate metrics
        const metrics = {
            totalEvents: logs.length,
            byType: {} as Record<string, number>,
            bySeverity: {
                low: logs.filter(l => l.severity === 'low').length,
                medium: logs.filter(l => l.severity === 'medium').length,
                high: logs.filter(l => l.severity === 'high').length
            },
            recentLogs: logs.slice(0, 10)
        };

        // Count by event type
        logs.forEach(log => {
            metrics.byType[log.eventType] = (metrics.byType[log.eventType] || 0) + 1;
        });

        return NextResponse.json({ metrics, timeRange });
    } catch (error) {
        console.error('Security metrics error:', error);
        return NextResponse.json({ error: 'Failed to fetch security metrics' }, { status: 500 });
    }
}

// Create security log entry (for system use)
export async function POST(req: NextRequest) {
    try {
        const { eventType, severity, userId, metadata } = await req.json();

        const log = await prisma.securityLog.create({
            data: {
                eventType,
                severity,
                userId,
                metadata: JSON.stringify(metadata)
            }
        });

        return NextResponse.json({ success: true, log });
    } catch (error) {
        console.error('Security log creation error:', error);
        return NextResponse.json({ error: 'Failed to create security log' }, { status: 500 });
    }
}
