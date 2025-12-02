"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Github, ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
    {
        title: "ThinkPRD",
        description:
            "AI PRD Generator. Transform one-liners into complete, consistent PRDs with AI clarification, generation, and iteration.",
        tech: ["LangGraph", "FastAPI", "OpenAI", "MongoDB", "ReactJS", "TailwindCSS", "Shadcn UI"],
        date: "Aug 2025",
        image: "/placeholder.svg",
        links: {
            demo: "#",
            github: "#",
        },
    },
    {
        title: "KazeHireAI",
        description:
            "AI-powered recruitment platform with intelligent candidate matching",
        tech: ["Nextjs", "TypeScript", "Supabase", "Google Gemini AI", "TailwindCSS", "Shadcn UI", "React Hook Form"],
        date: "May 2025 - Jun 2025",
        image: "/placeholder.svg",
        links: {
            demo: "#",
            github: "#",
        },
    },
];

export default function ProjectsPage() {
    return (
        <div className="min-h-screen pt-32 pb-32 px-6">
            <div className="max-w-7xl mx-auto space-y-24">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center space-y-4"
                >
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white">Projects</h1>
                    <p className="text-muted-foreground text-lg md:text-xl">
                        cool stuff I built...
                    </p>
                    <div className="h-px w-24 bg-gradient-to-r from-transparent via-purple-500 to-transparent mx-auto mt-8" />
                </motion.div>

                {/* Top Projects Section */}
                <div className="space-y-12">
                    <motion.h2
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-3xl font-semibold text-white"
                    >
                        Top Projects
                    </motion.h2>

                    <div className="space-y-12">
                        {projects.map((project, index) => (
                            <motion.div
                                key={project.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.2 + 0.3 }}
                                className="group relative grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center"
                            >
                                {/* Project Image */}
                                <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black/50 shadow-2xl transition-all duration-500 group-hover:border-white/20 group-hover:shadow-purple-500/10">
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                </div>

                                {/* Project Details */}
                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <h3 className="text-3xl font-bold text-white">{project.title}</h3>
                                        <p className="text-sm font-mono text-muted-foreground">{project.date}</p>
                                    </div>

                                    <p className="text-gray-400 leading-relaxed text-lg">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2">
                                        {project.tech.map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-3 py-1 text-xs font-medium bg-white/5 border border-white/10 rounded-full text-gray-300 backdrop-blur-sm"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex items-center gap-4 pt-4">
                                        <Button variant="outline" className="gap-2" asChild>
                                            <Link href={project.links.github} target="_blank">
                                                <Github className="w-4 h-4" />
                                                Source Code
                                            </Link>
                                        </Button>
                                        <Button className="gap-2 bg-white text-black hover:bg-gray-200" asChild>
                                            <Link href={project.links.demo} target="_blank">
                                                Live Demo
                                                <ArrowRight className="w-4 h-4" />
                                            </Link>
                                        </Button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Footer */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="space-y-12 pt-12"
                >
                    <Link
                        href="https://github.com"
                        target="_blank"
                        className="inline-flex items-center gap-2 text-muted-foreground hover:text-white transition-colors group"
                    >
                        View more on <span className="text-green-400 group-hover:underline">Github</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>

                    <div className="text-center pt-20">
                        <h2 className="text-4xl md:text-6xl font-bold text-white/10 uppercase tracking-tighter">
                            Shipping More Soon
                        </h2>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
