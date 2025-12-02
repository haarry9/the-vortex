"use client";

import { Home, User, Code2, FileText, Sprout } from "lucide-react";
import { NavLink } from "./NavLink";
import { ThemeToggle } from "./ThemeToggle";

const dockItems = [
    { icon: Home, label: "Home", path: "/" },
    { icon: User, label: "About", path: "/about" },
    { icon: Code2, label: "Projects", path: "/projects" },
    { icon: FileText, label: "Blogs", path: "/blogs" },
    { icon: Sprout, label: "Notes", path: "/notes" },
];

export const Dock = () => {
    return (
        <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 glass rounded-full px-4 py-3 glow-border">
            <div className="flex items-center gap-2">
                {dockItems.map((item) => (
                    <NavLink
                        key={item.path}
                        href={item.path}
                        className="p-3 rounded-full hover:bg-accent transition-all duration-300 group relative"
                        activeClassName="bg-accent"
                    >
                        <item.icon className="w-5 h-5 text-foreground" />
                        <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 text-xs font-mono uppercase tracking-wider bg-card border border-border rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
                            {item.label}
                        </span>
                    </NavLink>
                ))}
                <div className="w-px h-6 bg-border mx-1" />
                <ThemeToggle />
            </div>
        </nav>
    );
};
