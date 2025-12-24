import { NextRequest, NextResponse } from 'next/server';
import { PRODUCTS, getProductById, getProductsByGoal } from '@/lib/productKB';

// Get all products or filter by goal
export async function GET(req: NextRequest) {
    try {
        const { searchParams } = new URL(req.url);
        const goal = searchParams.get('goal');
        const id = searchParams.get('id');

        if (id) {
            const product = getProductById(id);
            if (!product) {
                return NextResponse.json({ error: 'Product not found' }, { status: 404 });
            }
            return NextResponse.json({ product });
        }

        if (goal) {
            const products = getProductsByGoal(goal);
            return NextResponse.json({ products, goal });
        }

        return NextResponse.json({ products: PRODUCTS });
    } catch (error) {
        console.error('Products API error:', error);
        return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
    }
}
