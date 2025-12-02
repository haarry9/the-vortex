"use client";

import { GlassContainer } from "@/components/layout/GlassContainer";
import { motion } from "framer-motion";
import type { ContentItem } from "@/lib/content";
import Link from "next/link";

export function BlogsClient({ blogs }: { blogs: ContentItem[] }) {
    return (
        <div className="min-h-screen pt-20 pb-32 px-6">
            <div className="max-w-3xl mx-auto space-y-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center space-y-4"
                >
                    <h1 className="text-5xl md:text-6xl font-serif italic">Blogs</h1>
                    <p className="text-muted-foreground font-mono text-sm uppercase tracking-widest">
                        Technical Insights & Development Guides
                    </p>
                </motion.div>

                <div className="space-y-6">
                    {blogs.map((blog, index) => (
                        <motion.div
                            key={blog.slug}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            <Link href={`/blogs/${blog.slug}`}>
                                <GlassContainer className="cursor-pointer group">
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                                                {blog.metadata.date}
                                            </span>
                                            {blog.metadata.readTime && (
                                                <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                                                    {blog.metadata.readTime}
                                                </span>
                                            )}
                                        </div>
                                        <h2 className="text-2xl md:text-3xl font-serif italic group-hover:text-gradient transition-all duration-300">
                                            {blog.metadata.title}
                                        </h2>
                                        <p className="text-muted-foreground leading-relaxed">
                                            {blog.metadata.excerpt}
                                        </p>
                                        {blog.metadata.tags && blog.metadata.tags.length > 0 && (
                                            <div className="flex flex-wrap gap-2">
                                                {blog.metadata.tags.map((tag) => (
                                                    <span
                                                        key={tag}
                                                        className="text-xs font-mono px-2 py-1 border border-border/30 rounded-sm text-muted-foreground"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </GlassContainer>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
