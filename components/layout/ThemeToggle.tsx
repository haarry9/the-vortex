"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export const ThemeToggle = () => {
    const [mounted, setMounted] = useState(false);
    const { theme, setTheme } = useTheme();

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <button
                className="glass p-2 rounded-full transition-all duration-300"
                aria-label="Toggle theme"
            >
                <Sun className="w-4 h-4 text-foreground" />
            </button>
        );
    }

    return (
        <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="glass p-2 rounded-full hover:glow-border transition-all duration-300 group"
            aria-label="Toggle theme"
        >
            {theme === "dark" ? (
                <Sun className="w-4 h-4 text-foreground group-hover:rotate-90 transition-transform duration-300" />
            ) : (
                <Moon className="w-4 h-4 text-foreground group-hover:-rotate-12 transition-transform duration-300" />
            )}
        </button>
    );
};
