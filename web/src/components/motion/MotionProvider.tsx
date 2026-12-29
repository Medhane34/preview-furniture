// src/components/motion/MotionProvider.tsx
"use client";

import { LazyMotion, domAnimation, MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * LazyMotion keeps the Framer Motion bundle lean (domAnimation only).
 * MotionConfig reducedMotion="user" drops transform/layout motion when the
 * visitor asks for less motion. Use `m.*` components inside this tree.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
    return (
        <LazyMotion features={domAnimation} strict>
            <MotionConfig reducedMotion="user">{children}</MotionConfig>
        </LazyMotion>
    );
}
