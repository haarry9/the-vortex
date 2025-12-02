"use client";

import { GlassContainer } from "@/components/layout/GlassContainer";
import { motion } from "framer-motion";

const projects = [
    {
        title: "Neural Canvas",
        description:
            "An AI-powered generative art platform exploring the boundaries between human creativity and machine learning.",
        tech: ["Python", "TensorFlow", "React", "WebGL"],
        year: "2024",
    },
    {
        title: "Mindful CLI",
        description:
            "A terminal-based meditation timer and journaling tool for developers who find peace in the command line.",
        tech: ["Rust", "TUI", "SQLite"],
        year: "2024",
    },
    {
        title: "Quantum Notes",
        description:
            "A knowledge management system built on graph theory, connecting ideas like neurons in a digital brain.",
        tech: ["TypeScript", "Next.js", "Neo4j", "D3.js"],
        year: "2023",
    },
    {
        title: "Ethereal UI",
        description:
            "An open-source component library emphasizing minimalism, glassmorphism, and thoughtful micro-interactions.",
        tech: ["React", "Tailwind", "Framer Motion"],
        year: "2023",
    },
];

export default function ProjectsPage() {
    return (
        <div className="min-h-screen pt-20 pb-32 px-6">
            <div className="max-w-6xl mx-auto space-y-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center space-y-4"
                >
                    <h1 className="text-5xl md:text-6xl font-serif italic">Projects</h1>
                    <p className="text-muted-foreground font-mono text-sm uppercase tracking-widest">
                        Selected Works
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <GlassContainer className="h-full group cursor-pointer hover:scale-[1.02]">
                                <div className="space-y-4">
                                    <div className="flex items-start justify-between">
                                        <h2 className="text-2xl font-serif italic">{project.title}</h2>
                                        <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                                            {project.year}
                                        </span>
                                    </div>
                                    <p className="text-muted-foreground leading-relaxed">
                                        {project.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {project.tech.map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-2 py-1 text-xs font-mono uppercase tracking-wider border border-border rounded"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </GlassContainer>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
