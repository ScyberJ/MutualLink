import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import AnimatedProfile from "@/components/AnimatedProfile";
import Link from 'next/link';
import { prisma } from "@/lib/prisma";

export default async function ProfilePage() {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
        redirect("/login");
    }

    // Fetch fresh user data including image
    const user = await prisma.user.findUnique({
        where: { email: session.user.email as string }
    });

    return (
        <div style={{
            minHeight: '100vh',
            background: 'radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%)',
            color: 'white',
            overflow: 'hidden'
        }}>
            <header style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h2 style={{ margin: 0, color: '#00965e', fontWeight: 700 }}>MutualLink <span style={{ fontSize: '0.8em', color: '#64748b', fontWeight: 400 }}>| Profile</span></h2>
                    <Link href="/dashboard" className="btn btn-secondary" style={{ fontSize: '0.9rem', padding: '0.5rem 1rem', background: 'transparent', color: 'white', borderColor: 'rgba(255,255,255,0.2)' }}>&larr; Back to Dashboard</Link>
                </div>
            </header>
            <main className="container" style={{ minHeight: 'calc(100vh - 80px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <AnimatedProfile user={user} />
            </main>
        </div>
    )
}
