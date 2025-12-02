"use client";

import { motion } from "framer-motion";
import { Github, Twitter, Mail, ExternalLink } from "lucide-react";
import { VortexLogo } from "@/components/layout/VortexLogo";
import { useEffect, useState } from "react";
import Link from "next/link";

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
            {/* Fixed Top Bar - The HUD */}
            <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 glass">
                <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
                    {/* Left: Logo + Name */}
                    <div className="flex items-center gap-3">
                        <VortexLogo size={32} />
                        <span className="font-mono text-sm uppercase tracking-[0.3em] font-medium">
                            The Vortex
                        </span>
                    </div>

                    {/* Center: Call to Action */}
                    <Link href="/about">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-6 py-2 border border-primary/30 rounded-sm font-mono text-xs uppercase tracking-widest hover:bg-primary/5 hover:border-primary/60 transition-all duration-300"
                        >
                            Enter The Void
                        </motion.button>
                    </Link>

                    {/* Right: Location & Time */}
                    <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                        <span className="hidden sm:inline">IND</span>
                        <span className="mx-2">::</span>
                        <span>{currentTime}</span>
                        <span className="mx-2 hidden sm:inline">::</span>
                        <span className="hidden sm:inline">IST</span>
                    </div>
                </div>
            </header>

            {/* Main Dashboard Grid */}
            <main className="pt-24 pb-32 px-6 max-w-[1600px] mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 auto-rows-auto">
                    {/* Widget A: System State */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="glass rounded-lg border border-border/50 p-8 hover:border-primary/30 transition-all duration-500"
                    >
                        <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">
                            System Integrity
                        </h3>

                        <div className="flex flex-col items-center justify-center py-8">
                            <motion.div
                                animate={{
                                    scale: [1, 1.2, 1],
                                    opacity: [0.6, 1, 0.6],
                                }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="w-24 h-24 rounded-full border-2 border-primary/60 mb-6"
                            />

                            <p className="font-serif text-lg italic text-center text-muted-foreground">
                                The machine is breathing.
                            </p>

                            <div className="mt-6">
                                <span className="font-mono text-xs uppercase tracking-widest px-4 py-2 border border-border/50 rounded-sm">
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
                        className="glass rounded-lg border border-border/50 p-8 hover:border-primary/30 transition-all duration-500"
                    >
                        <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">
                            Latest Transmissions
                        </h3>

                        <div className="space-y-4">
                            {[
                                { date: "12/02", title: "The Ghost in the Shell" },
                                { date: "11/28", title: "RAG Pipelines vs LLMs" },
                                { date: "11/15", title: "Optimizing Vercel Edge" },
                                { date: "11/01", title: "Digital Asceticism" },
                            ].map((log, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 + i * 0.1 }}
                                    className="flex items-baseline gap-4 group cursor-pointer"
                                >
                                    <span className="font-mono text-xs text-muted-foreground tracking-wider">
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
                                [ View All Logs ]
                            </button>
                        </Link>
                    </motion.div>

                    {/* Widget C: Active Projects - Full Width */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="lg:col-span-2 glass rounded-lg border border-border/50 p-8 hover:border-primary/30 transition-all duration-500"
                    >
                        <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">
                            Active Protocols
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                            ].map((project, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.4 + i * 0.1 }}
                                    className="border border-border/30 rounded-lg p-6 hover:border-primary/40 transition-all duration-300 group"
                                >
                                    <h4 className="font-mono text-sm uppercase tracking-wider mb-3">
                                        Project: {project.name}
                                    </h4>

                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.stack.map((tech, j) => (
                                            <span
                                                key={j}
                                                className="font-mono text-xs px-2 py-1 border border-border/30 rounded-sm text-muted-foreground"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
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
                            <button className="mt-6 font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2">
                                [ View All Projects ]
                                <ExternalLink className="w-3 h-3" />
                            </button>
                        </Link>
                    </motion.div>

                    {/* Widget D: Philosophy */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                        className="glass rounded-lg border border-border/50 p-8 hover:border-primary/30 transition-all duration-500"
                    >
                        <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">
                            The Core
                        </h3>

                        <p className="font-serif text-lg italic leading-relaxed text-muted-foreground mb-6">
                            "We are the universe observing itself through silicon."
                        </p>

                        <Link href="/about">
                            <button className="font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">
                                [ Read Manifesto ]
                            </button>
                        </Link>
                    </motion.div>

                    {/* Widget E: Connection */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="glass rounded-lg border border-border/50 p-8 hover:border-primary/30 transition-all duration-500"
                    >
                        <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">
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
                                    GitHub :: @username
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
                                    Twitter :: @username
                                </span>
                            </a>

                            <a
                                href="mailto:hello@vortex.dev"
                                className="flex items-center gap-3 group"
                            >
                                <Mail className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                                <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground group-hover:text-foreground transition-colors">
                                    Email :: hello@vortex
                                </span>
                            </a>
                        </div>
                    </motion.div>
                </div>
            </main>
        </div>
    );
}
