import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// Get customers for agent view
export async function GET(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user?.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const role = session.user.role;
        if (role !== 'AGENT' && role !== 'ADMIN') {
            return NextResponse.json({ error: 'Forbidden - Agent or Admin access required' }, { status: 403 });
        }

        // Fetch all customers (users with CUSTOMER role)
        const customers = await prisma.user.findMany({
            where: {
                role: 'CUSTOMER'
            },
            select: {
                id: true,
                email: true,
                name: true,
                createdAt: true
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        return NextResponse.json({ customers });
    } catch (error) {
        console.error('Customers fetch error:', error);
        return NextResponse.json({ error: 'Failed to fetch customers' }, { status: 500 });
    }
}
