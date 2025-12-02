import { getContentBySlug, getAllSlugs } from "@/lib/content";
import { MDXRemote } from "next-mdx-remote/rsc";
import { mdxComponents } from "@/components/mdx/MDXComponents";
import { notFound } from "next/navigation";
import { BlogPostClient } from "./blog-post-client";

export async function generateStaticParams() {
    const slugs = getAllSlugs("blogs");
    return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = getContentBySlug("blogs", slug);

    if (!post) {
        return {
            title: "Post Not Found",
        };
    }

    return {
        title: `${post.metadata.title} | The Vortex`,
        description: post.metadata.excerpt,
    };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = getContentBySlug("blogs", slug);

    if (!post) {
        notFound();
    }

    return <BlogPostClient post={post} />;
}
