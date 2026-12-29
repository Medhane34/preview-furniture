// src/components/ui/atoms/SectionHeading.tsx
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Eyebrow } from "./Eyebrow";

interface SectionHeadingProps {
    eyebrow?: string;
    title: ReactNode;
    intro?: ReactNode;
    id?: string;
    align?: "left" | "center";
    as?: "h1" | "h2" | "h3";
    tone?: "default" | "inverse";
    className?: string;
}

const titleSizes = {
    h1: "text-4xl sm:text-5xl lg:text-6xl",
    h2: "text-3xl sm:text-4xl lg:text-[2.75rem]",
    h3: "text-2xl sm:text-3xl",
};

export function SectionHeading({
    eyebrow,
    title,
    intro,
    id,
    align = "left",
    as: Heading = "h2",
    tone = "default",
    className,
}: SectionHeadingProps) {
    return (
        <div
            className={cn(
                "flex flex-col gap-3",
                align === "center" && "items-center text-center",
                className
            )}
        >
            {eyebrow && <Eyebrow className={tone === "inverse" ? "text-oak" : undefined}>{eyebrow}</Eyebrow>}
            <Heading
                id={id}
                className={cn(
                    "font-display font-medium tracking-[-0.015em] text-balance",
                    titleSizes[Heading],
                    tone === "inverse" ? "text-footer-foreground" : "text-foreground"
                )}
            >
                {title}
            </Heading>
            {intro && (
                <p
                    className={cn(
                        "max-w-2xl text-base leading-relaxed sm:text-lg",
                        align === "center" && "mx-auto",
                        tone === "inverse" ? "text-footer-foreground/75" : "text-muted"
                    )}
                >
                    {intro}
                </p>
            )}
        </div>
    );
}
