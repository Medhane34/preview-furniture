// src/components/layouts/PageContainer.tsx
import { cn } from "@/lib/cn";
import { ReactNode } from "react";

interface PageContainerProps {
    children: ReactNode;
    maxWidth?: "sm" | "md" | "lg" | "xl" | "full";
    paddingX?: "none" | "sm" | "md" | "lg";
    className?: string;
    as?: "div" | "main" | "section" | "article";
}

/**
 * The wrapper. Centers content and prevents it from bleeding to the edges.
 * Vertical rhythm and backgrounds belong to SectionContainer.
 */
export function PageContainer({
    children,
    maxWidth = "lg",
    paddingX = "md",
    className,
    as: Component = "div",
}: PageContainerProps) {
    const maxWidthClasses = {
        sm: "max-w-3xl",
        md: "max-w-5xl",
        lg: "max-w-7xl",
        xl: "max-w-[96rem]",
        full: "max-w-full",
    }[maxWidth];

    const pxClasses = {
        none: "px-0",
        sm: "px-4 sm:px-6",
        md: "px-4 sm:px-6 lg:px-8",
        lg: "px-6 sm:px-10 lg:px-12",
    }[paddingX];

    return (
        <Component className={cn("mx-auto w-full", maxWidthClasses, pxClasses, className)}>
            {children}
        </Component>
    );
}
