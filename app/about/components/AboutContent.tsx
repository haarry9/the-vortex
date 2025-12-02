"use client";

import { motion } from "framer-motion";
import { GlassContainer } from "@/components/layout/GlassContainer";

export function AboutContent() {
    return (
        <div className="space-y-12">
            {/* Intro Section */}
            <Section delay={0.1}>
                <h2 className="text-3xl md:text-4xl font-serif mb-6">The Digital Sanctuary</h2>
                <div className="prose prose-invert max-w-none text-muted-foreground leading-relaxed space-y-4">
                    <p>
                        Welcome to my corner of the internet. I am a developer, designer, and seeker of truth.
                        This website is not just a portfolio; it is a reflection of my inner world—a place where
                        logic meets intuition, and code becomes a medium for expression.
                    </p>
                    <p>
                        I believe that technology, when crafted with intention, can be a spiritual practice.
                        It has the power to connect, to heal, and to elevate human consciousness.
                    </p>
                </div>
            </Section>

            {/* The Vortex */}
            <Section delay={0.2}>
                <GlassContainer className="p-8 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <h3 className="text-2xl font-serif mb-4 relative z-10">Why "The Vortex"?</h3>
                    <p className="text-muted-foreground relative z-10">
                        The Vortex represents the point of convergence. It is the singularity where chaos organizes itself into structure.
                        In my work, it symbolizes the flow state—that timeless space where the creator and the creation become one.
                        It is the spiral of constant learning, unlearning, and becoming.
                    </p>
                </GlassContainer>
            </Section>

            {/* Philosophy */}
            <Section delay={0.3}>
                <h3 className="text-2xl font-serif mb-6">Philosophy</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <PhilosophyCard
                        title="Code as Meditation"
                        description="Writing clean, efficient code is a practice of mindfulness. Every function is a mantra, every bug a lesson in patience."
                    />
                    <PhilosophyCard
                        title="Digital Minimalism"
                        description="In an age of noise, I strive for silence. My designs prioritize clarity, whitespace, and essentialism."
                    />
                    <PhilosophyCard
                        title="Open Source"
                        description="Knowledge grows when shared. I believe in the power of community and the freedom of information."
                    />
                    <PhilosophyCard
                        title="User Sovereignty"
                        description="Respecting the user's attention and data. Building tools that empower rather than exploit."
                    />
                </div>
            </Section>

            {/* Tech Stack */}
            <Section delay={0.4}>
                <h3 className="text-2xl font-serif mb-6">The Stack</h3>
                <div className="flex flex-wrap gap-3">
                    {["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "GraphQL", "Framer Motion", "Three.js", "Rust", "Python", "AI/LLMs"].map((tech) => (
                        <span key={tech} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-mono text-muted-foreground hover:bg-white/10 hover:text-foreground transition-colors cursor-default">
                            {tech}
                        </span>
                    ))}
                </div>
            </Section>
        </div>
    );
}

function Section({ children, delay }: { children: React.ReactNode; delay: number }) {
    return (
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay }}
        >
            {children}
        </motion.section>
    );
}

function PhilosophyCard({ title, description }: { title: string; description: string }) {
    return (
        <div className="p-6 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
            <h4 className="text-lg font-serif mb-2 text-foreground/90">{title}</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        </div>
    );
}
