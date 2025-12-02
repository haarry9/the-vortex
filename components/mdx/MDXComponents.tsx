import Image from "next/image";

// Define component types manually
type MDXComponentMap = {
    [key: string]: React.ComponentType<any>;
};

export const mdxComponents: MDXComponentMap = {
    h1: ({ children }) => (
        <h1 className="text-4xl md:text-5xl font-serif italic mb-6 mt-8">
            {children}
        </h1>
    ),
    h2: ({ children }) => (
        <h2 className="text-3xl md:text-4xl font-serif italic mb-4 mt-6">
            {children}
        </h2>
    ),
    h3: ({ children }) => (
        <h3 className="text-2xl md:text-3xl font-serif italic mb-3 mt-5">
            {children}
        </h3>
    ),
    p: ({ children }) => (
        <p className="text-base md:text-lg leading-relaxed mb-4 text-muted-foreground">
            {children}
        </p>
    ),
    ul: ({ children }) => (
        <ul className="list-disc list-inside mb-4 space-y-2 text-muted-foreground">
            {children}
        </ul>
    ),
    ol: ({ children }) => (
        <ol className="list-decimal list-inside mb-4 space-y-2 text-muted-foreground">
            {children}
        </ol>
    ),
    li: ({ children }) => (
        <li className="leading-relaxed">{children}</li>
    ),
    blockquote: ({ children }) => (
        <blockquote className="border-l-4 border-primary/30 pl-6 py-2 my-6 italic font-serif text-lg md:text-xl text-foreground">
            {children}
        </blockquote>
    ),
    code: ({ children }) => (
        <code className="px-2 py-1 bg-accent rounded text-sm font-mono">
            {children}
        </code>
    ),
    pre: ({ children }) => (
        <pre className="bg-accent border border-border rounded-lg p-4 overflow-x-auto mb-4 font-mono text-sm">
            {children}
        </pre>
    ),
    a: ({ href, children }) => (
        <a
            href={href}
            className="text-primary hover:underline transition-all"
            target={href?.startsWith('http') ? '_blank' : undefined}
            rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
        >
            {children}
        </a>
    ),
    img: ({ src, alt }) => {
        if (!src) return null;

        // For external images or when dimensions are unknown, use regular img
        if (src.startsWith('http')) {
            return (
                <img
                    src={src}
                    alt={alt || ''}
                    className="rounded-lg my-6 w-full"
                />
            );
        }

        // For local images, use Next.js Image component
        return (
            <div className="my-6 relative w-full">
                <Image
                    src={src}
                    alt={alt || ''}
                    width={800}
                    height={400}
                    className="rounded-lg w-full h-auto"
                />
            </div>
        );
    },
    hr: () => <hr className="my-8 border-border" />,
};
