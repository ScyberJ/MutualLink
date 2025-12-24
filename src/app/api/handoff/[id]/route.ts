import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// Update handoff status
export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user?.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const role = session.user.role;
        if (role !== 'AGENT' && role !== 'ADMIN') {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
        }

        const { status } = await req.json();
        const { id } = await params;

        const handoff = await prisma.handoffRequest.update({
            where: { id },
            data: {
                status,
                completedAt: status === 'completed' ? new Date() : null
            }
        });

        return NextResponse.json({ success: true, handoff });
    } catch (error) {
        console.error('Handoff update error:', error);
        return NextResponse.json({ error: 'Failed to update handoff' }, { status: 500 });
    }
}
