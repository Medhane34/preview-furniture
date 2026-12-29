// src/components/ui/atoms/ActionLink.tsx
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ActionVariant = "primary" | "outline" | "ghost";
type ActionSize = "sm" | "md" | "lg";

interface ActionLinkProps {
    href: string;
    children: ReactNode;
    variant?: ActionVariant;
    size?: ActionSize;
    className?: string;
    external?: boolean;
    onClick?: () => void;
}

const base =
    "inline-flex items-center justify-center gap-2 rounded-field font-medium transition-[transform,background-color,color,border-color] duration-150 ease-press active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

const variants: Record<ActionVariant, string> = {
    primary: "bg-accent text-accent-foreground hover:bg-accent-hover",
    outline: "border border-card-border bg-transparent text-current hover:bg-default/60",
    ghost: "bg-transparent text-current hover:bg-default/60",
};

const sizes: Record<ActionSize, string> = {
    sm: "h-9 px-4 text-sm",
    md: "h-11 px-5 text-sm",
    lg: "h-12 px-6 text-base",
};

/** Link styled as a button. Client-safe press feedback with CSS only. */
export function ActionLink({
    href,
    children,
    variant = "primary",
    size = "md",
    className,
    external = false,
    onClick,
}: ActionLinkProps) {
    const classes = cn(base, variants[variant], sizes[size], className);

    if (external) {
        return (
            <a href={href} target="_blank" rel="noopener noreferrer" className={classes} onClick={onClick}>
                {children}
            </a>
        );
    }

    return (
        <Link href={href} className={classes} onClick={onClick}>
            {children}
        </Link>
    );
}
