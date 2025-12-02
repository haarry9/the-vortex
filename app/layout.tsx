import type { Metadata } from "next";
import { Cormorant_Garamond, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Dock } from "@/components/layout/Dock";

const cormorant = Cormorant_Garamond({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700"],
    variable: "--font-serif",
});

const geist = Geist_Mono({
    subsets: ["latin"],
    variable: "--font-mono",
});

export const metadata: Metadata = {
    title: "The Vortex - Where Code Meets Consciousness",
    description: "A sanctuary bridging technology and philosophy",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body
                className={`${cormorant.variable} ${geist.variable} font-mono antialiased bg-background text-foreground transition-colors duration-500`}
            >
                <Providers>
                    <div className="min-h-screen w-full">
                        {children}
                        <Dock />
                    </div>
                </Providers>
            </body>
        </html>
    );
}
