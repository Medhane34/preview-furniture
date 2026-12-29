// src/lib/mock/home.ts
// Mock data for the Home page sections (HM-01 to HM-14).
// The shape follows the planned Sanity content types, so connecting Sanity later
// is a data-source change only.

export type Availability = "In showroom" | "In stock" | "Made to order";

export interface Product {
    id: string;
    name: string;
    href: string;
    price: number;
    salePrice?: number;
    descriptor: string;
    availability: Availability;
    isNew?: boolean;
    image: string;
    hoverImage: string;
}

export interface RoomCategory {
    label: string;
    href: string;
    image: string;
    line: string;
}

export interface Collection {
    name: string;
    href: string;
    image: string;
    line: string;
    pieces: number;
}

export interface LookHotspot {
    x: number;
    y: number;
    label: string;
    productId: string;
}

export interface LookRoom {
    id: string;
    title: string;
    image: string;
    hotspots: LookHotspot[];
}

export interface CraftPillar {
    title: string;
    line: string;
}

export interface JournalArticle {
    title: string;
    href: string;
    category: string;
    teaser: string;
    image: string;
}

export interface Testimonial {
    quote: string;
    name: string;
    area: string;
}

export interface TrustItem {
    title: string;
    line: string;
    href: string;
    icon: "delivery" | "returns" | "guide" | "support";
}

export const formatPrice = (value: number) => `ETB ${value.toLocaleString("en-US")}`;

export const products: Product[] = [
    {
        id: "linen-cloud-sofa",
        name: "Linen Cloud Sofa",
        href: "/shop/product/linen-cloud-sofa",
        price: 68500,
        descriptor: "Solid oak frame · Washed linen",
        availability: "In showroom",
        image: "/images/product-sofa.jpg",
        hoverImage: "/images/hero-room.jpg",
    },
    {
        id: "sage-lounge-chair",
        name: "Sage Lounge Chair",
        href: "/shop/product/sage-lounge-chair",
        price: 24900,
        descriptor: "Walnut frame · Sage bouclé",
        availability: "In showroom",
        isNew: true,
        image: "/images/product-armchair.jpg",
        hoverImage: "/images/look-room.jpg",
    },
    {
        id: "walnut-halo-coffee-table",
        name: "Walnut Halo Coffee Table",
        href: "/shop/product/walnut-halo-coffee-table",
        price: 12800,
        salePrice: 10900,
        descriptor: "Solid walnut · Rounded edge",
        availability: "In stock",
        isNew: true,
        image: "/images/product-coffee-table.jpg",
        hoverImage: "/images/look-room.jpg",
    },
    {
        id: "aster-floor-lamp",
        name: "Aster Floor Lamp",
        href: "/shop/product/aster-floor-lamp",
        price: 9400,
        descriptor: "Oak base · Natural linen shade",
        availability: "In stock",
        isNew: true,
        image: "/images/room-lighting.jpg",
        hoverImage: "/images/hero-room.jpg",
    },
    {
        id: "terra-stoneware-vases",
        name: "Terra Stoneware Vases",
        href: "/shop/product/terra-stoneware-vases",
        price: 3200,
        salePrice: 2600,
        descriptor: "Hand-glazed clay · Set of three",
        availability: "In stock",
        isNew: true,
        image: "/images/room-decor.jpg",
        hoverImage: "/images/room-lighting.jpg",
    },
    {
        id: "amber-dining-set",
        name: "Amber Oak Dining Set",
        href: "/shop/product/amber-dining-set",
        price: 84000,
        salePrice: 74500,
        descriptor: "Solid oak table · Two woven chairs",
        availability: "Made to order",
        image: "/images/room-dining.jpg",
        hoverImage: "/images/room-storage.jpg",
    },
    {
        id: "oakline-sideboard",
        name: "Oakline Sideboard",
        href: "/shop/product/oakline-sideboard",
        price: 42000,
        descriptor: "Oak veneer · Sliding doors",
        availability: "In showroom",
        image: "/images/room-storage.jpg",
        hoverImage: "/images/room-decor.jpg",
    },
    {
        id: "nora-oak-bed",
        name: "Nora Oak Bed Frame",
        href: "/shop/product/nora-oak-bed",
        price: 56000,
        descriptor: "Solid oak · Low profile",
        availability: "Made to order",
        image: "/images/room-bedroom.jpg",
        hoverImage: "/images/room-lighting.jpg",
    },
    {
        id: "terra-wool-rug",
        name: "Terra Wool Rug",
        href: "/shop/product/terra-wool-rug",
        price: 16500,
        salePrice: 13900,
        descriptor: "Handwoven wool · Terracotta tones",
        availability: "In stock",
        image: "/images/look-room.jpg",
        hoverImage: "/images/hero-room.jpg",
    },
];

export const productById = (id: string) => products.find((product) => product.id === id);

export const heroContent = {
    eyebrow: "Wise Furniture",
    title: "Furniture that makes a house feel like home.",
    subtitle:
        "Sofas, dining sets, bedroom pieces, lighting, and décor — chosen for comfort, made to last, and ready to see in our showroom.",
    primaryCta: { label: "Shop by Room", href: "/shop" },
    secondaryCta: { label: "Visit Our Showroom", href: "/contact#showroom" },
    factsLine: "Delivery and assembly available · Showroom open Monday to Saturday",
    image: "/images/hero-room.jpg",
};

export const roomCategories: RoomCategory[] = [
    { label: "Living Room", href: "/shop/living-room", image: "/images/look-room.jpg", line: "Sofas, tables, and calm corners" },
    { label: "Bedroom", href: "/shop/bedroom", image: "/images/room-bedroom.jpg", line: "Beds, nightstands, and soft linen" },
    { label: "Dining", href: "/shop/dining", image: "/images/room-dining.jpg", line: "Tables and chairs for gatherings" },
    { label: "Office", href: "/shop/office", image: "/images/room-office.jpg", line: "Desks and shelves for focus" },
    { label: "Outdoor", href: "/shop/outdoor", image: "/images/room-outdoor.jpg", line: "Patio pieces for open air" },
    { label: "Storage", href: "/shop/storage", image: "/images/room-storage.jpg", line: "Cabinets and shelves that tidy" },
    { label: "Lighting", href: "/shop/lighting", image: "/images/room-lighting.jpg", line: "Warm light at every height" },
    { label: "Decor & Accessories", href: "/shop/decor-accessories", image: "/images/room-decor.jpg", line: "Cushions, vases, and finishing touches" },
];

export const featuredCollections: Collection[] = [
    {
        name: "Modern",
        href: "/collections/modern",
        image: "/images/look-room.jpg",
        line: "Clean lines, warm oak, and quiet shapes for everyday living.",
        pieces: 24,
    },
    {
        name: "Minimalist",
        href: "/collections/minimalist",
        image: "/images/room-bedroom.jpg",
        line: "Soft neutrals and calm textures, with nothing extra.",
        pieces: 18,
    },
    {
        name: "Classic",
        href: "/collections/classic",
        image: "/images/room-dining.jpg",
        line: "Timeless silhouettes in solid wood and woven detail.",
        pieces: 21,
    },
];

export const styleTiles: Collection[] = [
    { name: "Modern", href: "/collections/modern", image: "/images/look-room.jpg", line: "Clean lines, warm wood", pieces: 24 },
    { name: "Minimalist", href: "/collections/minimalist", image: "/images/room-bedroom.jpg", line: "Calm, simple, soft", pieces: 18 },
    { name: "Classic", href: "/collections/classic", image: "/images/room-dining.jpg", line: "Timeless and grounded", pieces: 21 },
    { name: "Outdoor Living", href: "/collections/outdoor-living", image: "/images/room-outdoor.jpg", line: "Made for open air", pieces: 14 },
    { name: "Workspace", href: "/collections/workspace", image: "/images/room-office.jpg", line: "Focused and comfortable", pieces: 12 },
];

export const newArrivalIds = [
    "sage-lounge-chair",
    "walnut-halo-coffee-table",
    "aster-floor-lamp",
    "terra-stoneware-vases",
];

export const bestSellerIds = [
    "linen-cloud-sofa",
    "nora-oak-bed",
    "amber-dining-set",
    "terra-wool-rug",
];

export const saleIds = [
    "amber-dining-set",
    "terra-wool-rug",
    "walnut-halo-coffee-table",
    "terra-stoneware-vases",
];

export const lookRooms: LookRoom[] = [
    {
        id: "warm-minimal-living",
        title: "Warm Minimal Living Room",
        image: "/images/look-room.jpg",
        hotspots: [
            { x: 54, y: 66, label: "Coffee table", productId: "walnut-halo-coffee-table" },
            { x: 32, y: 56, label: "Sofa", productId: "linen-cloud-sofa" },
            { x: 77, y: 55, label: "Lounge chair", productId: "sage-lounge-chair" },
            { x: 24, y: 82, label: "Rug", productId: "terra-wool-rug" },
            { x: 85, y: 30, label: "Floor lamp", productId: "aster-floor-lamp" },
        ],
    },
    {
        id: "sunlit-reading-corner",
        title: "Sunlit Reading Corner",
        image: "/images/hero-room.jpg",
        hotspots: [
            { x: 30, y: 62, label: "Sofa", productId: "linen-cloud-sofa" },
            { x: 55, y: 72, label: "Coffee table", productId: "walnut-halo-coffee-table" },
            { x: 74, y: 48, label: "Lounge chair", productId: "sage-lounge-chair" },
            { x: 82, y: 30, label: "Floor lamp", productId: "aster-floor-lamp" },
        ],
    },
];

export const craftContent = {
    eyebrow: "Our Craft",
    title: "Made to be lived with.",
    intro: "Honest materials. Careful making. We tell you exactly what each piece is made of — and how to keep it beautiful.",
    image: "/images/craft-material.jpg",
    pillars: [
        {
            title: "Materials",
            line: "Oak, walnut, linen, wool, and clay — chosen for how they feel and how they age.",
        },
        {
            title: "Making",
            line: "Every piece is checked by hand before it reaches you — joints, seams, and finishes.",
        },
        {
            title: "Care",
            line: "Simple care steps keep each piece looking good, year after year.",
        },
    ] satisfies CraftPillar[],
    link: { label: "More about our materials", href: "/about#craftsmanship" },
};

export const showroomContent = {
    eyebrow: "Visit Our Showroom",
    title: "See it in person. Sit on it. Feel the finish.",
    image: "/images/showroom.jpg",
    parkingNote: "Parking available in front of the showroom.",
    invite: "No appointment needed — or message us and we will have pieces ready for you.",
    primaryCta: { label: "Book a Visit", href: "/contact?subject=Showroom+visit" },
    secondaryCta: { label: "Get Directions", href: "https://maps.google.com/?q=Bole+Addis+Ababa" },
};

export const saleContent = {
    title: "Season offers — while stock lasts.",
    intro: "Good pieces, kinder prices. A short list from our showroom floor.",
    endDate: "Offer ends 31 January.",
    href: "/shop/sale",
};

export const journalArticles: JournalArticle[] = [
    {
        title: "How to choose the right sofa size for your living room",
        href: "/journal/choose-right-sofa-size",
        category: "Room Ideas",
        teaser: "Measure the room, the doorway, and the walkways before you fall for a sofa.",
        image: "/images/look-room.jpg",
    },
    {
        title: "Wood finishes explained: oak, walnut, and teak",
        href: "/journal/wood-finishes-explained",
        category: "Buying Advice",
        teaser: "What each wood looks like with age, and which pieces suit busy homes.",
        image: "/images/craft-material.jpg",
    },
    {
        title: "A simple five-step guide to styling shelves",
        href: "/journal/styling-shelves-five-steps",
        category: "Style Guides",
        teaser: "Balance books, ceramics, and empty space in a way that feels personal.",
        image: "/images/room-storage.jpg",
    },
];

export const testimonials: Testimonial[] = [
    {
        quote: "The sofa is the most comfortable thing in our home. The team helped us pick a fabric that works with two kids and a dog.",
        name: "Hanna",
        area: "Bole",
    },
    {
        quote: "We walked in for a dining table and left with the whole room planned. No pressure, just good advice.",
        name: "Selam",
        area: "Kazanchis",
    },
    {
        quote: "Delivery was on time and carefully handled. Two years on, the oak still looks beautiful.",
        name: "Daniel",
        area: "Old Airport",
    },
];

export const trustItems: TrustItem[] = [
    {
        title: "Delivery & Assembly",
        line: "Clear delivery areas, timing, and assembly options.",
        href: "/support/shipping-delivery",
        icon: "delivery",
    },
    {
        title: "Returns & Exchanges",
        line: "Simple steps if something is not right.",
        href: "/support/returns-exchanges",
        icon: "returns",
    },
    {
        title: "Size & Care Guides",
        line: "Measure once, and care for pieces for years.",
        href: "/support/size-care-guides",
        icon: "guide",
    },
    {
        title: "Showroom Support",
        line: "Real people to help before and after you choose.",
        href: "/contact",
        icon: "support",
    },
];

export const finalCtaContent = {
    title: "Come and see us — or let’s talk about your room.",
    newsletterTitle: "One good room idea a month — no noise.",
    newsletterLine: "New pieces, offers, and room ideas. Unsubscribe anytime.",
    newsletterButton: "Join the list",
    bookCta: { label: "Book a Visit", href: "/contact?subject=Showroom+visit" },
    whatsappCta: { label: "WhatsApp Us", href: "https://wa.me/251111234567" },
};
