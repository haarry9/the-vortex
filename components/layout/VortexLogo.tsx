import { cn } from "@/lib/utils";

interface VortexLogoProps {
    className?: string;
    size?: number;
}

export const VortexLogo = ({ className, size = 40 }: VortexLogoProps) => {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={cn("", className)}
        >
            {/* Outer Circle */}
            <circle
                cx="50"
                cy="50"
                r="45"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="none"
                className="opacity-80"
            />

            {/* Inner Triangle */}
            <path
                d="M 50 20 L 75 65 L 25 65 Z"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="none"
                className="opacity-90"
            />

            {/* Center dot */}
            <circle
                cx="50"
                cy="50"
                r="3"
                fill="currentColor"
                className="opacity-60"
            />
        </svg>
    );
};
