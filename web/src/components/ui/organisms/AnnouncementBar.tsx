// src/components/ui/organisms/AnnouncementBar.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { CloseIcon } from "@/components/ui/atoms/Icons";
import { siteSettings } from "@/lib/mock/site";

const STORAGE_KEY = "wf-announcement-dismissed";

/**
 * Calm top band. Dismissible for the session.
 * Collapses with a grid-rows transition so it leaves no gap.
 */
export function AnnouncementBar() {
    const { announcement } = siteSettings;
    const [dismissed, setDismissed] = useState(false);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        try {
            setDismissed(sessionStorage.getItem(STORAGE_KEY) === "1");
        } catch {
            // ignore storage errors
        }
        setReady(true);
    }, []);

    if (!announcement.enabled) return null;

    const dismiss = () => {
        setDismissed(true);
        try {
            sessionStorage.setItem(STORAGE_KEY, "1");
        } catch {
            // ignore storage errors
        }
    };

    const isHidden = ready && dismissed;

    return (
        <div
            className={cn(
                "grid bg-announcement text-announcement-foreground transition-[grid-template-rows] duration-200 ease-craft",
                isHidden ? "grid-rows-[0fr]" : "grid-rows-[1fr]"
            )}
        >
            <div className="overflow-hidden">
                <div className="relative mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-10 py-2 text-center text-xs sm:text-[0.8rem]">
                    <p className="leading-snug">{announcement.message}</p>
                    <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
                        {announcement.links.map((link) => (
                            <Link
                                key={link.label}
                                href={link.href}
                                className="font-medium text-oak underline decoration-oak/50 underline-offset-4 transition-colors hover:text-oak/80"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </span>
                    <button
                        type="button"
                        onClick={dismiss}
                        aria-label="Dismiss announcement"
                        className="absolute right-3 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-announcement-foreground/70 transition-colors hover:bg-white/10 hover:text-announcement-foreground"
                    >
                        <CloseIcon width={14} height={14} />
                    </button>
                </div>
            </div>
        </div>
    );
}
