// src/components/ui/atoms/Badge.tsx
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type BadgeVariant = "new" | "sale" | "made" | "soft" | "outline";

interface BadgeProps {
    children: ReactNode;
    variant?: BadgeVariant;
    className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
    new: "bg-badge-new text-badge-new-foreground",
    sale: "bg-badge-sale text-badge-sale-foreground",
    made: "bg-badge-made text-badge-made-foreground",
    soft: "bg-default text-default-foreground",
    outline: "border border-card-border bg-surface/80 text-foreground",
};

/** Small product badge: New · Sale · Made to order. */
export function Badge({ children, variant = "soft", className }: BadgeProps) {
    return (
        <span
            className={cn(
                "inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[0.65rem] font-medium uppercase tracking-[0.12em]",
                variantClasses[variant],
                className
            )}
        >
            {children}
        </span>
    );
}
