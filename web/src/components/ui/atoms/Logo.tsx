// src/components/ui/atoms/Logo.tsx
import Link from "next/link";
import { cn } from "@/lib/cn";

interface LogoProps {
    className?: string;
    /** Hide the text and keep only the mark (compact mobile use). */
    markOnly?: boolean;
    onClick?: () => void;
}

/**
 * Wise Furniture wordmark. Uses currentColor for the text,
 * so it adapts to the header overlay and the dark footer.
 */
export function Logo({ className, markOnly = false, onClick }: LogoProps) {
    return (
        <Link
            href="/"
            aria-label="Wise Furniture — home"
            onClick={onClick}
            className={cn("inline-flex items-center gap-2.5 text-current", className)}
        >
            <span
                aria-hidden="true"
                className="grid size-8 shrink-0 place-items-center rounded-tl-xl rounded-br-xl rounded-tr-sm rounded-bl-sm bg-accent font-display text-lg font-semibold leading-none text-accent-foreground"
            >
                W
            </span>
            {!markOnly && (
                <span className="flex flex-col leading-none">
                    <span className="font-display text-[1.35rem] font-medium tracking-[-0.01em]">
                        Wise Furniture
                    </span>
                    <span className="mt-1 hidden font-mono text-[0.6rem] uppercase tracking-[0.24em] opacity-60 sm:block">
                        Rooms to come home to
                    </span>
                </span>
            )}
        </Link>
    );
}
