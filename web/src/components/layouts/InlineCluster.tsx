// src/components/layouts/InlineCluster.tsx
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface InlineClusterProps {
    children: ReactNode;
    gap?: "xs" | "sm" | "md";
    justify?: "start" | "between" | "center";
    className?: string;
}

const gaps = { xs: "gap-2", sm: "gap-3", md: "gap-5" } as const;
const justify = { start: "justify-start", between: "justify-between", center: "justify-center" } as const;

/** The horizontal flow. Wraps safely when items get long. */
export function InlineCluster({
    children,
    gap = "sm",
    justify: justifyProp = "start",
    className,
}: InlineClusterProps) {
    return (
        <div className={cn("flex flex-wrap items-center", gaps[gap], justify[justifyProp], className)}>
            {children}
        </div>
    );
}
