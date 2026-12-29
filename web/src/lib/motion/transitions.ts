// src/lib/motion/transitions.ts
// Shared easing and spring presets for Wise Furniture.
// Durations match the CSS tokens in src/themes/workshop.css.

export const DURATION = {
    fast: 0.15,
    base: 0.25,
    slow: 0.45,
} as const;

// Soft settle — reveals, image masks, overlays
export const EASE_CRAFT: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Button press feedback
export const EASE_PRESS: [number, number, number, number] = [0.4, 0, 0.2, 1];

// Spring presets — low bounce by design
export const springPress = { type: "spring", stiffness: 500, damping: 35, mass: 0.6 } as const;
export const springTactile = { type: "spring", stiffness: 300, damping: 30 } as const;
export const springOverlay = { type: "spring", stiffness: 320, damping: 34 } as const;
