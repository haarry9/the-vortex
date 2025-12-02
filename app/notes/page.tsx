"use client";

import { GlassContainer } from "@/components/layout/GlassContainer";
import { motion } from "framer-motion";

const notes = [
    {
        title: "On Minimalism in Code",
        content:
            "The best code is the code you don't write. Every line is a liability, a maintenance burden, a potential bug.",
        tags: ["engineering", "philosophy"],
        date: "2024.12.02",
    },
    {
        title: "The Art of Naming",
        content:
            "Variable names are poetry. Choose them as carefully as you would choose words in a haiku.",
        tags: ["code", "craft"],
        date: "2024.11.28",
    },
    {
        title: "Attention Economy",
        content:
            "We build systems that harvest attention. But what if we designed for mindfulness instead?",
        tags: ["ethics", "design"],
        date: "2024.11.20",
    },
    {
        title: "Terminal Aesthetics",
        content:
            "There's a zen to a well-configured terminal. Minimal, fast, distraction-free. Beauty in constraints.",
        tags: ["tools", "minimalism"],
        date: "2024.11.10",
    },
];

export default function NotesPage() {
    return (
        <div className="min-h-screen pt-20 pb-32 px-6">
            <div className="max-w-4xl mx-auto space-y-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center space-y-4"
                >
                    <h1 className="text-5xl md:text-6xl font-serif italic">Notes</h1>
                    <p className="text-muted-foreground font-mono text-sm uppercase tracking-widest">
                        Digital Seedlings & Growing Thoughts
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {notes.map((note, index) => (
                        <motion.div
                            key={note.title}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <GlassContainer className="group cursor-pointer hover:scale-[1.02]">
                                <div className="space-y-3">
                                    <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                                        {note.date}
                                    </span>
                                    <h3 className="text-xl font-serif italic group-hover:text-gradient transition-all duration-300">
                                        {note.title}
                                    </h3>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        {note.content}
                                    </p>
                                    <div className="flex flex-wrap gap-2 pt-2">
                                        {note.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-2 py-0.5 text-xs font-mono uppercase tracking-wider border border-border rounded-full"
                                            >
                                                {tag}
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
