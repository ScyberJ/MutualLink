import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// Create handoff request
export async function POST(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user?.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { topic, contactMethod, message } = await req.json();

        const handoff = await prisma.handoffRequest.create({
            data: {
                userId: session.user.email,
                topic,
                contactMethod,
                message,
                status: 'new'
            }
        });

        return NextResponse.json({ success: true, handoff });
    } catch (error) {
        console.error('Handoff creation error:', error);
        return NextResponse.json({ error: 'Failed to create handoff request' }, { status: 500 });
    }
}

// Get handoff requests (role-based)
export async function GET(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user?.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const role = session.user.role;

        let handoffs;
        if (role === 'ADMIN') {
            // Admin sees all
            handoffs = await prisma.handoffRequest.findMany({
                orderBy: { createdAt: 'desc' }
            });
        } else if (role === 'AGENT') {
            // Agent sees all (in real system would be filtered by assigned customers)
            handoffs = await prisma.handoffRequest.findMany({
                orderBy: { createdAt: 'desc' },
                take: 50
            });
        } else {
            // Customers see only their own
            handoffs = await prisma.handoffRequest.findMany({
                where: { userId: session.user.email },
                orderBy: { createdAt: 'desc' }
            });
        }

        return NextResponse.json({ handoffs });
    } catch (error) {
        console.error('Handoff fetch error:', error);
        return NextResponse.json({ error: 'Failed to fetch handoffs' }, { status: 500 });
    }
}
