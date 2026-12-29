// src/lib/mock/site.ts
// Mock site settings. Shape matches the planned Sanity "Site Settings" document,
// so swapping to Sanity later is a data-source change only.

export interface NavLink {
    label: string;
    href: string;
}

export interface NavGroup {
    label: string;
    href: string;
    items: NavLink[];
}

export interface OpenHour {
    day: string;
    time: string;
}

export interface ShowroomInfo {
    addressLines: string[];
    hours: OpenHour[];
    phone: string;
    phoneHref: string;
    whatsapp: string;
    whatsappHref: string;
    email: string;
    mapUrl: string;
}

export interface FooterColumn {
    title: string;
    links: NavLink[];
}

export interface SocialLink extends NavLink {
    icon: "instagram" | "facebook";
}

export interface SiteSettings {
    name: string;
    tagline: string;
    announcement: {
        enabled: boolean;
        message: string;
        links: NavLink[];
    };
    searchEnabled: boolean;
    navigation: {
        primary: NavLink[];
        shop: NavGroup;
    };
    showroomCta: NavLink;
    footer: {
        promise: string;
        actions: NavLink[];
        columns: FooterColumn[];
        legal: NavLink[];
        socials: SocialLink[];
    };
    showroom: ShowroomInfo;
}

export const siteSettings: SiteSettings = {
    name: "Wise Furniture",
    tagline: "Furniture and décor for every room.",
    announcement: {
        enabled: true,
        message: "New season pieces are here — visit our showroom or message us to reserve yours.",
        links: [
            { label: "Book a Showroom Visit", href: "/contact" },
            { label: "WhatsApp Us", href: "https://wa.me/251111234567" },
        ],
    },
    searchEnabled: false,
    navigation: {
        primary: [
            { label: "Shop", href: "/shop" },
            { label: "Collections", href: "/collections" },
            { label: "About", href: "/about" },
            { label: "Inspiration", href: "/journal" },
            { label: "Contact", href: "/contact" },
        ],
        shop: {
            label: "Shop",
            href: "/shop",
            items: [
                { label: "Living Room", href: "/shop/living-room" },
                { label: "Bedroom", href: "/shop/bedroom" },
                { label: "Dining", href: "/shop/dining" },
                { label: "Office", href: "/shop/office" },
                { label: "Outdoor", href: "/shop/outdoor" },
                { label: "Storage", href: "/shop/storage" },
                { label: "Lighting", href: "/shop/lighting" },
                { label: "Decor & Accessories", href: "/shop/decor-accessories" },
                { label: "New Arrivals", href: "/shop/new-arrivals" },
                { label: "Best Sellers", href: "/shop/best-sellers" },
                { label: "Sale / Offers", href: "/shop/sale" },
            ],
        },
    },
    showroomCta: { label: "Visit Showroom", href: "/contact#showroom" },
    footer: {
        promise: "Rooms you love to come home to — chosen with care and shown in person.",
        actions: [
            { label: "Visit Showroom", href: "/contact#showroom" },
            { label: "Contact Us", href: "/contact" },
        ],
        columns: [
            {
                title: "Shop",
                links: [
                    { label: "Living Room", href: "/shop/living-room" },
                    { label: "Bedroom", href: "/shop/bedroom" },
                    { label: "Dining", href: "/shop/dining" },
                    { label: "Office", href: "/shop/office" },
                    { label: "Outdoor", href: "/shop/outdoor" },
                    { label: "Storage", href: "/shop/storage" },
                    { label: "Lighting", href: "/shop/lighting" },
                    { label: "Decor & Accessories", href: "/shop/decor-accessories" },
                    { label: "New Arrivals", href: "/shop/new-arrivals" },
                    { label: "Best Sellers", href: "/shop/best-sellers" },
                    { label: "Sale / Offers", href: "/shop/sale" },
                ],
            },
            {
                title: "Collections",
                links: [
                    { label: "Modern", href: "/collections/modern" },
                    { label: "Minimalist", href: "/collections/minimalist" },
                    { label: "Classic", href: "/collections/classic" },
                    { label: "Outdoor Living", href: "/collections/outdoor-living" },
                    { label: "Workspace", href: "/collections/workspace" },
                ],
            },
            {
                title: "Company",
                links: [
                    { label: "About", href: "/about" },
                    { label: "Our Story", href: "/about#story" },
                    { label: "Materials & Craftsmanship", href: "/about#craftsmanship" },
                    { label: "Showroom", href: "/about#showroom" },
                    { label: "Journal", href: "/journal" },
                ],
            },
            {
                title: "Help",
                links: [
                    { label: "Shipping & Delivery", href: "/support/shipping-delivery" },
                    { label: "Returns & Exchanges", href: "/support/returns-exchanges" },
                    { label: "Payment Options", href: "/support/payment-options" },
                    { label: "FAQs", href: "/support/faqs" },
                    { label: "Size & Care Guides", href: "/support/size-care-guides" },
                    { label: "Contact", href: "/contact" },
                ],
            },
        ],
        legal: [
            { label: "Privacy Policy", href: "/legal/privacy-policy" },
            { label: "Terms & Conditions", href: "/legal/terms" },
            { label: "Cookie Policy", href: "/legal/cookie-policy" },
        ],
        socials: [
            { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
            { label: "Facebook", href: "https://facebook.com", icon: "facebook" },
        ],
    },
    showroom: {
        addressLines: ["Bole Road, Near Edna Mall", "Addis Ababa, Ethiopia"],
        hours: [
            { day: "Monday – Friday", time: "9:00 – 19:00" },
            { day: "Saturday", time: "10:00 – 18:00" },
            { day: "Sunday", time: "Closed" },
        ],
        phone: "+251 11 123 4567",
        phoneHref: "tel:+251111234567",
        whatsapp: "+251 11 123 4567",
        whatsappHref: "https://wa.me/251111234567",
        email: "hello@wisefurniture.com",
        mapUrl: "https://maps.google.com/?q=Bole+Addis+Ababa",
    },
};
