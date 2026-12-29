// src/components/motion/StaggerGroup.tsx
"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { useReveal } from "@/lib/motion/useReveal";

interface StaggerGroupProps {
    children: ReactNode;
    className?: string;
}

/**
 * Grid/list container. Children should use StaggerItem for the reveal.
 * Items stay visible by default; the fade-up stagger plays on scroll into view.
 */
export function StaggerGroup({ children, className }: StaggerGroupProps) {
    const { ref, revealed } = useReveal<HTMLDivElement>();

    return (
        <div
            ref={ref}
            data-revealed={revealed ? "true" : undefined}
            className={cn("stagger-group", className)}
        >
            {children}
        </div>
    );
}
