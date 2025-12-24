// Product Knowledge Base - Structured product data for Old Mutual Namibia

export interface Product {
    id: string;
    name: string;
    category: string;
    minInvestment: string;
    term: string;
    riskProfile: string;
    keyBenefits: string[];
    suitableFor: string[];
    notSuitableFor: string[];
    features: string[];
    faq: { q: string; a: string }[];
}

export const PRODUCTS: Product[] = [
    {
        id: 'unit_trust',
        name: 'Unit Trusts',
        category: 'Investments',
        minInvestment: 'N$100 per month',
        term: 'Medium to long-term (3+ years)',
        riskProfile: 'Varies by fund (Conservative to Aggressive)',
        keyBenefits: [
            'Diversified investment across multiple assets',
            'Low starting amount - accessible to all',
            'Professionally managed by fund managers',
            'Flexible - add or withdraw funds',
            'Potential for capital growth and dividends'
        ],
        suitableFor: [
            'Investors saving for medium to long-term goals (education, retirement, wealth building)',
            'People who want professional fund management',
            'Those comfortable with market fluctuations'
        ],
        notSuitableFor: [
            'Emergency savings (need immediate access)',
            'Very short-term goals (< 2 years)',
            'Risk-averse individuals who cannot tolerate any market volatility'
        ],
        features: [
            'Choice of funds: Money Market, Balanced, Equity, International',
            'Monthly debit order or lump sum options',
            'Transparency - regular fund performance reports',
            'Tax benefits on certain funds'
        ],
        faq: [
            {
                q: 'What is a unit trust?',
                a: 'A unit trust is a pooled investment fund where your money is combined with other investors and managed by professionals. You buy "units" in the fund, and their value goes up or down based on the fund\'s performance.'
            },
            {
                q: 'Can I withdraw anytime?',
                a: 'Yes, unit trusts are generally liquid. You can sell your units, but it may take 3-5 business days to process. Early withdrawal from long-term focused funds may impact growth.'
            },
            {
                q: 'Are returns guaranteed?',
                a: 'No. Unit trusts are market-linked investments. Returns vary based on fund performance and are not guaranteed. However, diversification helps manage risk.'
            }
        ]
    },
    {
        id: 'max_investment',
        name: 'MAX Investments',
        category: 'Endowment / Long-term Savings',
        minInvestment: 'N$250 per month',
        term: 'Minimum 5 years',
        riskProfile: 'Moderate to Conservative',
        keyBenefits: [
            'Tax-free investment growth while in the plan',
            'Structured savings with discipline',
            'Life cover included (subject to terms)',
            'Maturity bonus potential',
            'Estate planning benefits'
        ],
        suitableFor: [
            'Long-term savers with 5+ year goals',
            'Those seeking tax efficiency',
            'Individuals who want built-in life cover',
            'People who benefit from enforced saving'
        ],
        notSuitableFor: [
            'Those needing flexible access to funds',
            'Short-term savers (< 5 years)',
            'Risk-averse individuals in volatile markets (though moderate risk)'
        ],
        features: [
            'Tax-free growth inside thepolicy',
            'Choice of underlying investment funds',
            'Life insurance component',
            'Loyalty bonuses at maturity',
            'Professional fund management'
        ],
        faq: [
            {
                q: 'What makes MAX different from Unit Trusts?',
                a: 'MAX is an endowment policy with a fixed term (min 5 years) and includes life cover. Unit Trusts are more flexible with easier access to funds. MAX offers tax benefits but lower liquidity.'
            },
            {
                q: 'Can I stop payments?',
                a: 'You can pause or reduce payments, but penalties may apply for early termination before 5 years. It\'s designed for committed long-term savings.'
            },
            {
                q: 'What happens at maturity?',
                a: 'You receive your accumulated savings plus any loyalty bonuses. You can then cash out, reinvest, or transfer to another product.'
            }
        ]
    },
    {
        id: 'education_plan',
        name: 'Education Savings Plan',
        category: 'Savings / Education',
        minInvestment: 'N$200 per month',
        term: 'Flexible (typically 10-18 years)',
        riskProfile: 'Moderate',
        keyBenefits: [
            'Purpose-built for your child\'s education',
            'Disciplined savings approach',
            'Investment growth potential',
            'Optional life cover for parents',
            'Maturity aligned with education milestones'
        ],
        suitableFor: [
            'Parents planning for children\'s university or school fees',
            'Grandparents contributing to education',
            'Long-term education funding goals'
        ],
        notSuitableFor: [
            'Immediate education needs (next 1-2 years)',
            'General savings not tied to education'
        ],
        features: [
            'Flexible terms to match child\'s age',
            'Investment in growth funds for long-term returns',
            'Life cover option (parent passes, plan is paid up)',
            'Regular statements and progress tracking'
        ],
        faq: [
            {
                q: 'When should I start?',
                a: 'The earlier, the better. Starting when your child is young allows more time for investment growth and smaller monthly contributions.'
            },
            {
                q: 'Can I use it for private school fees?',
                a: 'Yes, the funds can be used for any education expenses - school fees, university, study abroad, books, accommodation.'
            },
            {
                q: 'What if I can\'t afford the full amount at maturity?',
                a: 'The plan pays out what you\'ve accumulated. You can also top up with loans or bursaries if needed.'
            }
        ]
    },
    {
        id: 'retirement_annuity',
        name: 'Retirement Annuity',
        category: 'Retirement / Pension',
        minInvestment: 'N$300 per month',
        term: 'Until retirement age (min 55 years)',
        riskProfile: 'Varies by chosen fund',
        keyBenefits: [
            'Tax-deductible contributions (up to limits)',
            'Long-term compound growth',
            'Retirement income security',
            'Protected from creditors',
            'Professional investment management'
        ],
        suitableFor: [
            'Self-employed or freelancers without employer pension',
            'Employees wanting additional retirement savings',
            'Long-term planners (10+ years to retirement)',
            'High earners seeking tax efficiency'
        ],
        notSuitableFor: [
            'Those needing immediate access to funds',
            'Very short-term savers',
            'People close to retirement age with limited time'
        ],
        features: [
            'Tax deductions on contributions',
            'Choice of investment portfolios (conservative to aggressive)',
            'Annual increases to beat inflation',
            'Transfers from other retirement funds allowed',
            'Option to take lump sum (max 1/3) at retirement'
        ],
        faq: [
            {
                q: 'How much tax can I save?',
                a: 'Contributions are tax-deductible up to 27.5% of your income, capped at N$350,000/year. Actual savings depend on your tax bracket.'
            },
            {
                q: 'Can I access my money before retirement?',
                a: 'Generally no, except in cases of emigration, permanent disability, or financial distress (with penalties and conditions).'
            },
            {
                q: 'What happens when I retire?',
                a: 'You can take up to 1/3 as a lump sum (taxed favorably). The rest must buy an annuity (monthly pension) or living annuity.'
            }
        ]
    }
];

// Goal-based discovery mapping
export const GOAL_MAPPING: Record<string, string[]> = {
    'education': ['education_plan', 'unit_trust'],
    'retirement': ['retirement_annuity', 'max_investment'],
    'wealth building': ['unit_trust', 'max_investment'],
    'short-term savings': ['unit_trust'],
    'long-term growth': ['max_investment', 'unit_trust', 'retirement_annuity'],
    'tax efficiency': ['retirement_annuity', 'max'],
    'flexible access': ['unit_trust']
};

export function getProductById(id: string): Product | undefined {
    return PRODUCTS.find(p => p.id === id);
}

export function getProductsByGoal(goal: string): Product[] {
    const goalKey = Object.keys(GOAL_MAPPING).find(key =>
        goal.toLowerCase().includes(key)
    );

    if (!goalKey) return [];

    const productIds = GOAL_MAPPING[goalKey];
    return PRODUCTS.filter(p => productIds.includes(p.id));
}

export function compareProducts(productIds: string[]): Product[] {
    return PRODUCTS.filter(p => productIds.includes(p.id));
}
