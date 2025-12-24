import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import CustomerDashboard from "@/components/CustomerDashboard";
import AgentDashboard from "@/components/AgentDashboard";
import AdminDashboard from "@/components/AdminDashboard";
import Image from 'next/image';
import { UserMenu } from '@/components/UserMenu';
import { ThemeToggle } from '@/components/ThemeToggle';
import HeroSection from '@/components/Dashboard/HeroSection';
import FeatureGrid from '@/components/Dashboard/FeatureGrid';
import ContentStream from '@/components/Dashboard/ContentStream';

export default async function DashboardPage() {
    const session = await getServerSession(authOptions);

    if (!session) {
        redirect("/login");
    }

    const role = session.user.role;

    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--background)', color: 'var(--foreground)' }}>
            <header style={{ background: 'var(--card-bg)', padding: '1rem 0.5rem', borderBottom: '1px solid var(--input-border)' }}>
                <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <Image src="/logo.png" alt="MutualLink" width={40} height={40} />
                        <h2 style={{ margin: 0, color: 'var(--primary)', fontWeight: 700, fontSize: 'clamp(1.1rem, 4vw, 1.5rem)' }}>
                            MutualLink <span style={{ fontSize: '0.8em', color: 'var(--foreground)', opacity: 0.7, fontWeight: 400, display: 'inline' }} className="role-text">| {role} Portal</span>
                        </h2>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <ThemeToggle />
                        <UserMenu
                            userName={session.user.name || undefined}
                            userEmail={session.user.email || undefined}
                            role={role}
                        />
                    </div>
                </div>
            </header>

            <main className="container" style={{ padding: '2rem 1rem', maxWidth: '1200px', margin: '0 auto' }}>
                {role === "CUSTOMER" && (
                    <>
                        <HeroSection userName={session.user.name || session.user.email?.split('@')[0] || 'User'} />
                        <FeatureGrid />
                        <ContentStream />
                    </>
                )}
                {role === "AGENT" && <AgentDashboard />}
                {role === "ADMIN" && <AdminDashboard />}
            </main>
        </div>
    );
}
