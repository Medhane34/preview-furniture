// src/lib/motion/variants.ts
import { Variants } from "framer-motion";
import { DURATION, EASE_CRAFT } from "./transitions";

// Subtle rise and fade for headlines and cards (one idea per section)
export const fadeInUp: Variants = {
    initial: { opacity: 0, y: 14 },
    animate: {
        opacity: 1,
        y: 0,
        transition: { duration: DURATION.slow, ease: EASE_CRAFT },
    },
};

// Orchestrator for small groups (max ~8 items)
export const staggerContainer: Variants = {
    initial: {},
    animate: {
        transition: {
            staggerChildren: 0.07,
            delayChildren: 0.05,
        },
    },
};

// Micro-interactions for cards and controls
export const subtleHover = { y: -2 };
export const subtleTap = { scale: 0.98 };
