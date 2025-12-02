import type { Metadata } from "next";
import { Playfair_Display, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Dock } from "@/components/layout/Dock";

const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-serif",
});

const jetbrains = JetBrains_Mono({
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
                className={`${playfair.variable} ${jetbrains.variable} font-mono antialiased bg-background text-foreground transition-colors duration-500`}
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
