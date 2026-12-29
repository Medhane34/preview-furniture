// src/lib/motion/useReveal.ts
"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Marks an element as "revealed" when it scrolls into view.
 *
 * Content is visible by default (no hidden state in HTML or CSS). The reveal
 * animation only plays when the flag becomes true, so a missed observer,
 * paused timers, or disabled JavaScript can never leave content invisible.
 * Elements already on screen at first load stay visible and do not animate.
 */
export function useReveal<T extends HTMLElement>() {
    const ref = useRef<T>(null);
    const [revealed, setRevealed] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element || typeof IntersectionObserver === "undefined") return;

        // Already in view at load: keep it visible and skip the animation.
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        setRevealed(true);
                        observer.disconnect();
                        break;
                    }
                }
            },
            { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
        );

        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    return { ref, revealed };
}
