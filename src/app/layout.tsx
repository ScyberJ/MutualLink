import type { Metadata, Viewport } from "next";
import { Providers } from "@/components/Providers";
import "./globals.css";

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
};

export const metadata: Metadata = {
    metadataBase: new URL('https://mutuallink.com'),
    title: "MutualLink - AI-Powered Financial Assistant | Old Mutual Namibia",
    description: "Experience intelligent financial guidance with MutualLink. Chat with our AI assistant, track investments, and manage your Old Mutual portfolio securely. Start your financial journey today.",
    keywords: ["Old Mutual", "Namibia", "financial assistant", "AI chatbot", "investment tracking", "portfolio management", "financial guidance"],
    authors: [{ name: "Old Mutual Namibia" }],
    creator: "Old Mutual Namibia",
    publisher: "Old Mutual Namibia",
    robots: "index, follow",
    openGraph: {
        type: "website",
        locale: "en_NA",
        url: "https://mutuallink.com",
        title: "MutualLink - AI-Powered Financial Assistant",
        description: "Secure, intelligent financial guidance powered by AI. Manage your Old Mutual portfolio with confidence.",
        siteName: "MutualLink",
        images: [
            {
                url: "/og-image.png",
                width: 1200,
                height: 630,
                alt: "MutualLink - Your AI Financial Assistant",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "MutualLink - AI-Powered Financial Assistant",
        description: "Secure, intelligent financial guidance powered by AI",
        images: ["/og-image.png"],
    },
    verification: {
        // Add your Google Search Console verification code here
        // google: "your-verification-code",
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body>
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
