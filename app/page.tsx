"use client";

import { motion } from "framer-motion";
import { Github, Twitter, Mail, ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { GlitchedHero } from "@/components/layout/GlitchedHero";

// Simple Triangle in Circle Logo Component - Triangle vertices touch circle
const VortexLogoNew = ({ size = 48 }: { size?: number }) => {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            {/* Outer Circle - Circumcircle */}
            <circle
                cx="50"
                cy="50"
                r="45"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="none"
                className="opacity-90"
            />
            {/* Equilateral Triangle - vertices touch circle */}
            <path
                d="M 50 5 L 88.97 72.5 L 11.03 72.5 Z"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="none"
                className="opacity-90"
            />
        </svg>
    );
};

export default function HomePage() {
    const [currentTime, setCurrentTime] = useState("");

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            const hours = String(now.getHours()).padStart(2, "0");
            const minutes = String(now.getMinutes()).padStart(2, "0");
            setCurrentTime(`${hours}:${minutes}`);
        };

        updateTime();
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="min-h-screen bg-background">
            {/* Hero Section */}
            <GlitchedHero />
            {/* Fixed Top Bar - The HUD */}
            <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 glass bg-black">
                <div className="max-w-hud mx-auto px-6 md:px-12 lg:px-24 h-header flex items-center justify-between">
                    {/* Left: Logo + Name */}
                    <div className="flex items-center gap-4">
                        <VortexLogoNew size={48} />
                        <span className="font-mono text-lg md:text-xl uppercase tracking-[0.2em] font-medium text-shadow-glow">
                            THE VORTEX
                        </span>
                    </div>

                    {/* Center: Call to Action */}
                    <Link href="/about">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-3 border border-primary/30 rounded-sm font-mono text-sm uppercase tracking-widest hover:bg-primary/10 hover:border-primary/60 hover:shadow-[0_0_20px_hsl(var(--glow))] transition-all duration-300"
                        >
                            ENTER THE VOID
                        </motion.button>
                    </Link>

                    {/* Right: Location & Time */}
                    <div className="font-mono text-xs md:text-sm uppercase tracking-widest text-muted-foreground">
                        <span className="hidden sm:inline">IND</span>
                        <span className="mx-2">::</span>
                        <span>{currentTime}</span>
                        <span className="mx-2 hidden sm:inline">::</span>
                        <span className="hidden sm:inline">IST</span>
                    </div>
                </div>
            </header>

            {/* Main Dashboard Grid */}
            <section className="relative bg-background">
                <main className="pt-[calc(70px+40px)] pb-32 px-6 md:px-12 lg:px-24 max-w-hud mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 auto-rows-auto">
                        {/* Widget A: System State */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="glass-card rounded-lg p-8 hover:border-primary/30 transition-all duration-500"
                        >
                            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-6">
                                System Integrity
                            </h3>

                            <div className="flex flex-col items-center justify-center py-8">
                                <motion.div
                                    animate={{
                                        scale: [1, 1.2, 1],
                                        opacity: [0.6, 1, 0.6],
                                    }}
                                    transition={{
                                        duration: 4,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                    }}
                                    className="w-24 h-24 rounded-full border-2 border-primary/60 mb-6"
                                />

                                <p className="font-serif text-lg italic text-center text-muted-foreground">
                                    The machine is breathing.
                                </p>

                                <div className="mt-6">
                                    <span className="font-mono text-xs uppercase tracking-widest px-4 py-2 border border-white/10 rounded-sm">
                                        Operational
                                    </span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Widget B: Recent Logs */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="glass-card rounded-lg p-8 hover:border-primary/30 transition-all duration-500"
                        >
                            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-6">
                                Latest Transmissions
                            </h3>

                            <div className="space-y-4">
                                {[
                                    { date: "12/02", title: "The Ghost in the Shell", type: "blog" },
                                    { date: "11/28", title: "RAG Pipelines vs LLMs", type: "note" },
                                    { date: "11/15", title: "Optimizing Vercel Edge", type: "blog" },
                                    { date: "11/01", title: "Digital Asceticism", type: "note" },
                                ].map((log, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.3 + i * 0.1 }}
                                        className="flex items-baseline gap-4 group cursor-pointer"
                                    >
                                        <span className="font-mono text-sm text-muted-foreground tracking-wider">
                                            {log.date}
                                        </span>
                                        <span className="font-serif text-base group-hover:text-primary transition-colors">
                                            {log.title}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>

                            <Link href="/notes">
                                <button className="mt-6 font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">
                                    [ VIEW ALL LOGS ]
                                </button>
                            </Link>
                        </motion.div>

                        {/* Widget C: Active Projects - Full Width */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="lg:col-span-2"
                        >
                            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-6 pl-1">
                                Active Projects
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {[
                                    {
                                        name: "Agent Zero",
                                        stack: ["AI", "PYTHON", "RAG"],
                                        status: "BUILDING...",
                                        active: true,
                                    },
                                    {
                                        name: "Neural Poetry",
                                        stack: ["NEXTJS", "GENERATIVE"],
                                        status: "DEPLOYED",
                                        active: false,
                                    },
                                    {
                                        name: "Void Engine",
                                        stack: ["RUST", "WASM"],
                                        status: "PLANNING",
                                        active: false,
                                    },
                                    {
                                        name: "Mind Graph",
                                        stack: ["REACT", "D3"],
                                        status: "PAUSED",
                                        active: false,
                                    },
                                ].map((project, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 0.4 + i * 0.1 }}
                                        className="glass-card rounded-lg p-6 border border-white/10 hover:border-primary/40 transition-all duration-300 group"
                                    >
                                        <h4 className="font-mono text-sm uppercase tracking-wider mb-3">
                                            {project.name}
                                        </h4>

                                        <div className="flex flex-wrap gap-2 mb-4">
                                            {project.stack.map((tech, j) => (
                                                <span
                                                    key={j}
                                                    className="font-mono text-xs px-2 py-1 border border-white/10 rounded-sm text-muted-foreground"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                                                Status:
                                            </span>
                                            <span
                                                className={`font-mono text-xs ${project.active
                                                    ? "text-primary animate-pulse"
                                                    : "text-muted-foreground"
                                                    }`}
                                            >
                                                [{project.status}]
                                            </span>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            <Link href="/projects">
                                <button className="mt-6 font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2 pl-1">
                                    [ VIEW ALL PROJECTS ]
                                    <ExternalLink className="w-3 h-3" />
                                </button>
                            </Link>
                        </motion.div>

                        {/* Widget D: Philosophy */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.5 }}
                            className="glass-card rounded-lg p-8 hover:border-primary/30 transition-all duration-500"
                        >
                            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-6">
                                The Core
                            </h3>

                            <p className="font-serif text-lg italic leading-relaxed text-muted-foreground mb-6">
                                "We are the universe observing itself through silicon."
                            </p>

                            <Link href="/about">
                                <button className="font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">
                                    [ READ MANIFESTO ]
                                </button>
                            </Link>
                        </motion.div>

                        {/* Widget E: Connection */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.6 }}
                            className="glass-card rounded-lg p-8 hover:border-primary/30 transition-all duration-500"
                        >
                            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-6">
                                Connection
                            </h3>

                            <div className="space-y-4">
                                <a
                                    href="https://github.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 group"
                                >
                                    <Github className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                                    <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground group-hover:text-foreground transition-colors">
                                        GITHUB :: @username
                                    </span>
                                </a>

                                <a
                                    href="https://twitter.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 group"
                                >
                                    <Twitter className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                                    <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground group-hover:text-foreground transition-colors">
                                        TWITTER :: @username
                                    </span>
                                </a>

                                <a
                                    href="mailto:hello@vortex.dev"
                                    className="flex items-center gap-3 group"
                                >
                                    <Mail className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                                    <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground group-hover:text-foreground transition-colors">
                                        EMAIL :: hello@vortex
                                    </span>
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </main>
            </section>
        </div>
    );
}
