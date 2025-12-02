"use client";

import { GlassContainer } from "@/components/layout/GlassContainer";
import { motion } from "framer-motion";
import type { ContentItem } from "@/lib/content";

export function AboutClient({ essays }: { essays: ContentItem[] }) {
    return (
        <div className="min-h-screen pt-20 pb-32 px-6">
            <div className="max-w-3xl mx-auto space-y-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center space-y-4"
                >
                    <h1 className="text-5xl md:text-6xl font-serif italic">Philosophy</h1>
                    <p className="text-muted-foreground font-mono text-sm uppercase tracking-widest">
                        Reflections on Technology & Consciousness
                    </p>
                </motion.div>

                <div className="space-y-6">
                    {essays.map((essay, index) => (
                        <motion.div
                            key={essay.slug}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            <GlassContainer className="cursor-pointer group">
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                                            {essay.metadata.date}
                                        </span>
                                        {essay.metadata.readTime && (
                                            <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                                                {essay.metadata.readTime}
                                            </span>
                                        )}
                                    </div>
                                    <h2 className="text-2xl md:text-3xl font-serif italic group-hover:text-gradient transition-all duration-300">
                                        {essay.metadata.title}
                                    </h2>
                                    <p className="text-muted-foreground leading-relaxed">
                                        {essay.metadata.excerpt}
                                    </p>
                                </div>
                            </GlassContainer>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
