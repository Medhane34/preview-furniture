// src/components/motion/StaggerItem.tsx
import type { ReactNode } from "react";

interface StaggerItemProps {
    children: ReactNode;
    className?: string;
}

/** One child of a StaggerGroup. The parent group drives the CSS stagger. */
export function StaggerItem({ children, className }: StaggerItemProps) {
    return <div className={className}>{children}</div>;
}
