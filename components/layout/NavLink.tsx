"use client";

import Link, { LinkProps } from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

interface NavLinkProps extends LinkProps {
    children: React.ReactNode;
    className?: string;
    activeClassName?: string;
}

export const NavLink = ({
    children,
    className,
    activeClassName,
    href,
    ...props
}: NavLinkProps) => {
    const pathname = usePathname();
    const isActive = pathname === href;

    return (
        <Link
            href={href}
            className={cn(className, isActive && activeClassName)}
            {...props}
        >
            {children}
        </Link>
    );
};
