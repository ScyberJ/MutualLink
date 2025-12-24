import { NextRequest, NextResponse } from 'next/server';
import { compareProducts } from '@/lib/productKB';

// Compare multiple products
export async function POST(req: NextRequest) {
    try {
        const { productIds } = await req.json();

        if (!productIds || !Array.isArray(productIds) || productIds.length < 2) {
            return NextResponse.json({
                error: 'Please provide at least 2 product IDs to compare'
            }, { status: 400 });
        }

        const products = compareProducts(productIds);

        if (products.length !== productIds.length) {
            return NextResponse.json({
                error: 'One or more product IDs not found'
            }, { status: 404 });
        }

        // Build comparison table
        const comparison = {
            products: products.map(p => ({
                id: p.id,
                name: p.name,
                minInvestment: p.minInvestment,
                term: p.term,
                riskProfile: p.riskProfile,
                keyBenefits: p.keyBenefits,
                suitableFor: p.suitableFor
            })),
            disclaimer: 'This is general product information only and not personalized financial advice. For recommendations specific to your situation, please speak to a certified Old Mutual adviser.'
        };

        return NextResponse.json(comparison);
    } catch (error) {
        console.error('Product comparison error:', error);
        return NextResponse.json({ error: 'Failed to compare products' }, { status: 500 });
    }
}
