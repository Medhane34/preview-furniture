// src/components/layouts/SectionContainer.tsx
import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionTone = "default" | "surface" | "sunken" | "linen" | "announcement" | "footer";
type SectionSpacing = "none" | "sm" | "md" | "lg" | "xl";

interface SectionContainerProps {
    children: ReactNode;
    as?: ElementType;
    tone?: SectionTone;
    spacing?: SectionSpacing;
    grain?: boolean;
    id?: string;
    className?: string;
    "aria-labelledby"?: string;
}

const tones: Record<SectionTone, string> = {
    default: "",
    surface: "bg-surface",
    sunken: "bg-surface-sunken",
    linen: "bg-linen",
    announcement: "bg-announcement text-announcement-foreground",
    footer: "bg-footer text-footer-foreground",
};

const spacings: Record<SectionSpacing, string> = {
    none: "",
    sm: "py-10 md:py-12",
    md: "py-14 md:py-20",
    lg: "py-20 md:py-28",
    xl: "py-24 md:py-36",
};

/** The canvas. Full-width section for background and vertical padding. */
export function SectionContainer({
    children,
    as: Component = "section",
    tone = "default",
    spacing = "md",
    grain = false,
    id,
    className,
    ...rest
}: SectionContainerProps) {
    return (
        <Component
            id={id}
            className={cn("relative w-full", tones[tone], spacings[spacing], grain && "texture-grain", className)}
            {...rest}
        >
            {children}
        </Component>
    );
}
