import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export interface ContentMetadata {
    title: string;
    date: string;
    excerpt: string;
    tags?: string[];
    coverImage?: string;
    readTime?: string;
}

export interface ContentItem {
    slug: string;
    metadata: ContentMetadata;
    content: string;
}

const contentDirectory = path.join(process.cwd(), 'content');

/**
 * Get all content from a specific directory
 */
export function getAllContent(directory: string): ContentItem[] {
    const fullPath = path.join(contentDirectory, directory);

    // Check if directory exists
    if (!fs.existsSync(fullPath)) {
        return [];
    }

    const fileNames = fs.readdirSync(fullPath);

    const allContent = fileNames
        .filter((fileName) => fileName.endsWith('.mdx') || fileName.endsWith('.md'))
        .map((fileName) => {
            const slug = fileName.replace(/\.mdx?$/, '');
            const filePath = path.join(fullPath, fileName);
            const fileContents = fs.readFileSync(filePath, 'utf8');
            const { data, content } = matter(fileContents);

            return {
                slug,
                metadata: data as ContentMetadata,
                content,
            };
        });

    return allContent;
}

/**
 * Get all content sorted by date (newest first)
 */
export function getSortedContent(directory: string): ContentItem[] {
    const allContent = getAllContent(directory);

    return allContent.sort((a, b) => {
        const dateA = new Date(a.metadata.date);
        const dateB = new Date(b.metadata.date);
        return dateB.getTime() - dateA.getTime();
    });
}

/**
 * Get content by slug
 */
export function getContentBySlug(directory: string, slug: string): ContentItem | null {
    try {
        const fullPath = path.join(contentDirectory, directory);

        // Try .mdx first, then .md
        let filePath = path.join(fullPath, `${slug}.mdx`);
        if (!fs.existsSync(filePath)) {
            filePath = path.join(fullPath, `${slug}.md`);
        }

        if (!fs.existsSync(filePath)) {
            return null;
        }

        const fileContents = fs.readFileSync(filePath, 'utf8');
        const { data, content } = matter(fileContents);

        return {
            slug,
            metadata: data as ContentMetadata,
            content,
        };
    } catch (error) {
        console.error(`Error reading content: ${slug}`, error);
        return null;
    }
}

/**
 * Get all slugs from a directory (for static generation)
 */
export function getAllSlugs(directory: string): string[] {
    const fullPath = path.join(contentDirectory, directory);

    if (!fs.existsSync(fullPath)) {
        return [];
    }

    const fileNames = fs.readdirSync(fullPath);

    return fileNames
        .filter((fileName) => fileName.endsWith('.mdx') || fileName.endsWith('.md'))
        .map((fileName) => fileName.replace(/\.mdx?$/, ''));
}
