// src/components/layouts/ContentStack.tsx
import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

interface ContentStackProps {
    children: ReactNode;
    as?: ElementType;
    gap?: "xs" | "sm" | "md" | "lg";
    align?: "start" | "center";
    className?: string;
}

const gaps = {
    xs: "gap-2",
    sm: "gap-3",
    md: "gap-5",
    lg: "gap-8",
} as const;

/** The vertical rhythm. Use for heading + paragraph + actions. */
export function ContentStack({
    children,
    as: Component = "div",
    gap = "md",
    align = "start",
    className,
}: ContentStackProps) {
    return (
        <Component
            className={cn(
                "flex flex-col",
                gaps[gap],
                align === "center" && "items-center text-center",
                className
            )}
        >
            {children}
        </Component>
    );
}
