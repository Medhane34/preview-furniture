// src/components/ui/atoms/Eyebrow.tsx
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface EyebrowProps {
    children: ReactNode;
    className?: string;
}

/** Small mono label above headings (workshop tag style). */
export function Eyebrow({ children, className }: EyebrowProps) {
    return (
        <span
            className={cn(
                "inline-flex items-center gap-2 font-mono text-[0.7rem] font-medium uppercase tracking-[0.2em] text-accent",
                className
            )}
        >
            <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-current" />
            {children}
        </span>
    );
}
