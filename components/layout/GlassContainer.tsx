"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface GlassContainerProps {
    children: React.ReactNode;
    className?: string;
    animate?: boolean;
}

export const GlassContainer = ({ children, className, animate = false }: GlassContainerProps) => {
    if (animate) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className={cn("glass rounded-2xl p-8 hover:glow-border transition-all duration-500", className)}
            >
                {children}
            </motion.div>
        );
    }

    return (
        <div
            className={cn("glass rounded-2xl p-8 hover:glow-border transition-all duration-500", className)}
        >
            {children}
        </div>
    );
};
