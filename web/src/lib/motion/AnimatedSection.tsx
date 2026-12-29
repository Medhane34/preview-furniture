// src/lib/motion/AnimatedSection.tsx
"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { useReveal } from "./useReveal";

interface AnimatedSectionProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
}

/**
 * Reveal wrapper for headings and single blocks.
 * The content is visible in the server HTML. A short fade-up plays when the
 * block enters the viewport (see `.reveal` in globals.css).
 */
export function AnimatedSection({ children, className, ...props }: AnimatedSectionProps) {
    const { ref, revealed } = useReveal<HTMLDivElement>();

    return (
        <div
            ref={ref}
            data-revealed={revealed ? "true" : undefined}
            className={cn("reveal", className)}
            {...props}
        >
            {children}
        </div>
    );
}
