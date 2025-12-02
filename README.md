# The Vortex

A personal portfolio and digital sanctuary built with Next.js 15, bridging technology and philosophy.

![Next.js](https://img.shields.io/badge/Next.js-16.0.6-black)
![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)

## ✨ Features

- **📝 MDX-Based Content** - File-based content management for blogs, philosophy essays, notes, and projects
- **🎨 Glassmorphic Design** - Modern UI with glass effects and smooth animations
- **🌓 Dark/Light Mode** - Theme toggle with next-themes
- **⚡ Server Components** - Next.js App Router with React Server Components
- **🎯 Type-Safe** - Full TypeScript coverage
- **📱 Responsive** - Mobile-first design with Tailwind CSS
- **🔤 Custom Fonts** - Playfair Display (serif) + JetBrains Mono (mono)
- **🎭 Framer Motion** - Smooth micro-interactions and animations

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ (or use [nvm](https://github.com/nvm-sh/nvm))
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repository
git clone <YOUR_GIT_URL>
cd digital-sanctuary

# Install dependencies
pnpm install

# Run development server
pnpm run dev
```

Visit [http://localhost:8080](http://localhost:8080) to see your site.

### Build for Production

```bash
# Create optimized build
pnpm run build

# Start production server
pnpm run start
```

## 📂 Project Structure

```
digital-sanctuary/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # Root layout with fonts & providers
│   ├── page.tsx             # Home dashboard
│   ├── about/               # Philosophy essays
│   ├── blogs/               # Technical blog posts
│   ├── projects/            # Project showcases
│   └── notes/               # Quick technical notes
├── components/              # React components
│   ├── layout/              # Navigation & layout components
│   ├── mdx/                 # Custom MDX components
│   └── ui/                  # shadcn/ui components
├── content/                 # MDX content (your writing)
│   ├── about/               # Philosophy essays
│   ├── blogs/               # Blog posts
│   ├── notes/               # Technical notes
│   └── projects/            # Project case studies
├── lib/
│   ├── content.ts           # Content engine for MDX
│   └── utils.ts             # Utilities
└── public/
    └── images/              # Static assets
```

## ✍️ Adding Content

All content is stored as MDX files in the `content/` directory.

### Create a New Blog Post

```bash
# Create a new MDX file
touch content/blogs/my-new-post.mdx
```

Add frontmatter and content:

```mdx
---
title: "My Awesome Post"
date: "2024-12-02"
excerpt: "A brief description of what this post is about"
tags: ["Next.js", "React", "TypeScript"]
readTime: "5 min"
---

# Your content here

This is your blog post content written in Markdown/MDX.
```

The site will automatically:
- Detect the new file
- Add it to the blogs listing
- Generate a static page at `/blogs/my-new-post`

### Content Types

| Directory | Route | Purpose |
|-----------|-------|---------|
| `content/about/` | `/about` | Philosophy essays and reflective writing |
| `content/blogs/` | `/blogs` | Technical blog posts and tutorials |
| `content/notes/` | `/notes` | Quick technical notes and references |
| `content/projects/` | `/projects` | Project case studies and portfolios |

See [`content/README.md`](./content/README.md) for detailed guidelines.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org) (App Router)
- **Language**: [TypeScript 5.8](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 3.4](https://tailwindcss.com/)
- **Animation**: [Framer Motion 12](https://www.framer.com/motion/)
- **Content**: [next-mdx-remote](https://github.com/hashicorp/next-mdx-remote) + [gray-matter](https://github.com/jonschlinkert/gray-matter)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) + [Radix UI](https://www.radix-ui.com/)
- **Theme**: [next-themes](https://github.com/pacocoursey/next-themes)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Fonts**: Google Fonts (Playfair Display, JetBrains Mono)

## 📜 Available Commands

```bash
# Development
pnpm run dev          # Start dev server on port 8080

# Production
pnpm run build        # Build for production
pnpm run start        # Start production server

# Code Quality
pnpm run lint         # Run ESLint

# Package Management
pnpm install          # Install dependencies
pnpm add <package>    # Add a package
```

## 🎨 Design System

The site uses a custom "Techno-Mystical" design system:

- **Colors**: Monochrome (Zinc, Slate, Black, White)
- **Glass Effect**: Backdrop blur with subtle borders
- **Typography**: 
  - Headings: Playfair Display (serif, italic)
  - Body: JetBrains Mono (monospace)
- **Theme**: Dark/Light mode with smooth transitions
- **Layout**: Centered max-width containers with extensive whitespace

### Key Components

- **Dock**: Floating bottom navigation (MacOS-style)
- **GlassContainer**: Reusable glassmorphic container
- **ThemeToggle**: Dark/Light mode switcher
- **VortexLogo**: Custom SVG logo

## 🚢 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
pnpm add -g vercel

# Deploy
vercel
```

### Other Platforms

The site can be deployed to any platform that supports Next.js:

- [Netlify](https://www.netlify.com/)
- [AWS Amplify](https://aws.amazon.com/amplify/)
- [Railway](https://railway.app/)
- Self-hosted (Docker, VPS)

## 📝 Migration Notes

This project was migrated from React (Vite) to Next.js 15. See [`walkthrough.md`](./.gemini/antigravity/brain/*/walkthrough.md) for the complete migration documentation.

**Key Changes:**
- React Router → Next.js App Router
- Vite → Next.js with Turbopack
- Client-side routing → File-based routing
- Added MDX content engine
- New `/blogs` section

## 📄 License

MIT

## 🙏 Acknowledgments

- Design inspired by the "Techno-Mystical" aesthetic
- Built with [shadcn/ui](https://ui.shadcn.com/)
- Fonts from [Google Fonts](https://fonts.google.com/)
