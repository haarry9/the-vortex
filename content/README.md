# Content Directory

This directory contains all MDX content for The Vortex website.

## Structure

```
content/
├── about/          # Philosophy essays and reflective writing
├── blogs/          # Technical blog posts and tutorials
├── notes/          # Quick technical notes and references
└── projects/       # Project case studies and portfolios
```

## Adding New Content

### Frontmatter Format

All MDX files should include frontmatter:

```yaml
---
title: "Your Title Here"
date: "YYYY-MM-DD"
excerpt: "Brief description (1-2 sentences)"
tags: ["Tag1", "Tag2", "Tag3"]
readTime: "X min"  # Optional
coverImage: "/images/cover.jpg"  # Optional
---
```

### File Naming

- Use kebab-case: `my-awesome-post.mdx`
- Be descriptive: `react-server-components.mdx` not `rsc.mdx`
- No spaces or special characters

## Content Types

### About (Philosophy Essays)

Long-form reflective writing on technology, consciousness, and the human experience.

**Current essays:**
- `digital-consciousness.mdx` - AI and consciousness
- `silence-in-noise.mdx` - Digital minimalism
- `code-meditation.mdx` - Programming as practice

### Blogs (Technical Posts)

Technical guides, tutorials, and deep dives into development topics.

**Current posts:**
- `rag-pipeline-guide.mdx` - Building RAG systems
- `nextjs-app-router.mdx` - Next.js 15 patterns
- `react-server-components.mdx` - RSC deep dive

### Notes (Quick References)

Short, focused technical notes and cheat sheets.

**Current notes:**
- `typescript-utils.mdx` - TypeScript utility types
- `git-workflows.mdx` - Git workflow patterns
- `docker-practices.mdx` - Docker best practices

### Projects (Case Studies)

Detailed project portfolios with technical details and reflections.

**Current projects:**
- `neural-canvas.mdx` - AI art platform
- `quantum-notes.mdx` - Graph-based knowledge system

## Markdown Features

### Code Blocks

\`\`\`language
code here
\`\`\`

### Images

```markdown
![Alt text](/images/filename.jpg)
```

### Links

```markdown
[Link text](https://example.com)
```

### Quotes

```markdown
> Quote text
```

## Content Guidelines

1. **Consistency**: Use the same frontmatter structure across all posts
2. **Quality**: Prioritize depth over quantity
3. **Tags**: Use lowercase, relevant tags for discoverability
4. **Dates**: Use ISO format (YYYY-MM-DD)
5. **Excerpts**: Keep them concise but compelling

## Auto-Generated Features

The content engine (`lib/content.ts`) automatically:

- Sorts posts by date (newest first)
- Parses frontmatter
- Supports both `.mdx` and `.md` extensions
- Generates static paths for dynamic routes
