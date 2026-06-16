import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const SITE_NAME = "Taiga - The cutest cat on Discord";
const DESCRIPTION =
    "Taiga is a free, cat-themed idle game for Discord. Pet Taiga, build generators, go fishing, prestige for golden beans, and climb the global leaderboards.";

// Resolve absolute URLs for OG/Twitter tags. Vercel sets VERCEL_URL on every
// deployment; override with NEXT_PUBLIC_SITE_URL for a custom domain.
const SITE_URL =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "http://localhost:3000");

export const metadata = {
    metadataBase: new URL(SITE_URL),
    title: { default: SITE_NAME, template: "%s · Taiga" },
    description: DESCRIPTION,
    applicationName: "Taiga",
    openGraph: {
        title: SITE_NAME,
        description: DESCRIPTION,
        type: "website",
        images: [
            { url: "/taiga-avatar.png", width: 256, height: 256, alt: "Taiga" },
        ],
    },
    twitter: {
        card: "summary",
        title: SITE_NAME,
        description: DESCRIPTION,
        images: ["/taiga-avatar.png"],
    },
    icons: {
        icon: [{ url: "/taiga-avatar.png", type: "image/png" }],
        apple: "/taiga-avatar.png",
    },
};

export const viewport = { themeColor: "#1a1b1e" };

export default function RootLayout({ children }) {
    return (
        <html lang="en" data-theme="taiga">
            <body className="min-h-screen font-sans antialiased">
                <Navbar />
                <main>{children}</main>
                <Footer />
            </body>
        </html>
    );
}
