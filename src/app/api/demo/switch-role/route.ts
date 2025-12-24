import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user?.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { role } = await req.json();

        if (!['CUSTOMER', 'AGENT', 'ADMIN'].includes(role)) {
            return NextResponse.json({ error: 'Invalid role' }, { status: 400 });
        }

        // Update user role (DEMO ONLY - in production this would be restricted)
        await prisma.user.update({
            where: { email: session.user.email },
            data: { role }
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Role switch error:', error);
        return NextResponse.json({ error: 'Failed to switch role' }, { status: 500 });
    }
}
