import { GlassContainer } from "@/components/layout/GlassContainer";
import { getSortedContent } from "@/lib/content";
import { motion } from "framer-motion";

// This will be a client component wrapper
import { AboutClient } from "./about-client";

export default async function AboutPage() {
    const essays = getSortedContent("about");

    return <AboutClient essays={essays} />;
}
