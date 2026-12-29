// src/components/ui/atoms/Icons.tsx
// Small line icons shared across atoms, header and footer.
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
};

export function MenuIcon(props: IconProps) {
    return (
        <svg {...base} {...props}>
            <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
    );
}

export function CloseIcon(props: IconProps) {
    return (
        <svg {...base} {...props}>
            <path d="M6 6l12 12M18 6L6 18" />
        </svg>
    );
}

export function SearchIcon(props: IconProps) {
    return (
        <svg {...base} {...props}>
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
        </svg>
    );
}

export function ArrowRightIcon(props: IconProps) {
    return (
        <svg {...base} {...props}>
            <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
    );
}

export function ChevronDownIcon(props: IconProps) {
    return (
        <svg {...base} {...props}>
            <path d="M6 9l6 6 6-6" />
        </svg>
    );
}

export function MapPinIcon(props: IconProps) {
    return (
        <svg {...base} {...props}>
            <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z" />
            <circle cx="12" cy="10" r="2.5" />
        </svg>
    );
}

export function PhoneIcon(props: IconProps) {
    return (
        <svg {...base} {...props}>
            <path d="M5 4h3l2 5-2.5 1.5a12 12 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z" />
        </svg>
    );
}

export function MailIcon(props: IconProps) {
    return (
        <svg {...base} {...props}>
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M3 7l9 6 9-6" />
        </svg>
    );
}

export function ClockIcon(props: IconProps) {
    return (
        <svg {...base} {...props}>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
        </svg>
    );
}

export function WhatsappIcon(props: IconProps) {
    return (
        <svg {...base} {...props}>
            <path d="M20 11.5A8 8 0 0 1 8.2 18.6L4 20l1.4-4.1A8 8 0 1 1 20 11.5z" />
            <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5.6 0 1-.5 1-1l-1.6-.8-1 .8c-1-.4-1.8-1.2-2.2-2.2l.8-1L10.5 9c-.5 0-1.5.0-1.5.5z" />
        </svg>
    );
}

export function InstagramIcon(props: IconProps) {
    return (
        <svg {...base} {...props}>
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
        </svg>
    );
}

export function FacebookIcon(props: IconProps) {
    return (
        <svg {...base} {...props}>
            <path d="M14 8h2.5V4.5H14A4.5 4.5 0 0 0 9.5 9v2H7v3.5h2.5V21H13v-6.5h2.5l.5-3.5h-3V9.5A1.5 1.5 0 0 1 14 8z" />
        </svg>
    );
}

export function TruckIcon(props: IconProps) {
    return (
        <svg {...base} {...props}>
            <path d="M3 6h11v10H3zM14 9h4l3 3v4h-7z" />
            <circle cx="7" cy="18" r="1.8" />
            <circle cx="17.5" cy="18" r="1.8" />
        </svg>
    );
}

export function ReturnIcon(props: IconProps) {
    return (
        <svg {...base} {...props}>
            <path d="M4 9h11a5 5 0 0 1 0 10H8" />
            <path d="M8 5L4 9l4 4" />
        </svg>
    );
}

export function BookIcon(props: IconProps) {
    return (
        <svg {...base} {...props}>
            <path d="M5 4h11a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2z" />
            <path d="M5 16a2 2 0 0 1 2-2h11" />
        </svg>
    );
}
