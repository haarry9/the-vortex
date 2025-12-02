"use client";

import { motion } from "framer-motion";
import { MDXRemote } from "next-mdx-remote";
import { mdxComponents } from "@/components/mdx/MDXComponents";
import type { ContentItem } from "@/lib/content";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { serialize } from "next-mdx-remote/serialize";
import { useEffect, useState } from "react";

export function BlogPostClient({ post }: { post: ContentItem }) {
    const [mdxSource, setMdxSource] = useState<any>(null);

    useEffect(() => {
        serialize(post.content).then(setMdxSource);
    }, [post.content]);

    return (
        <div className="min-h-screen pt-20 pb-32 px-6">
            <article className="max-w-3xl mx-auto">
                <Link
                    href="/blogs"
                    className="inline-flex items-center gap-2 text-sm font-mono text-muted-foreground hover:text-foreground transition-colors mb-8"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Blogs
                </Link>

                <motion.header
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-12"
                >
                    <div className="flex items-center gap-4 mb-4 text-xs font-mono uppercase tracking-wider text-muted-foreground">
                        <span>{post.metadata.date}</span>
                        {post.metadata.readTime && (
                            <>
                                <span>•</span>
                                <span>{post.metadata.readTime}</span>
                            </>
                        )}
                    </div>

                    <h1 className="text-4xl md:text-5xl font-serif italic mb-6">
                        {post.metadata.title}
                    </h1>

                    {post.metadata.tags && post.metadata.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                            {post.metadata.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="text-xs font-mono px-3 py-1 border border-border/30 rounded-full text-muted-foreground"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}
                </motion.header>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="prose prose-lg max-w-none"
                >
                    {mdxSource && <MDXRemote {...mdxSource} components={mdxComponents} />}
                </motion.div>
            </article>
        </div>
    );
}
