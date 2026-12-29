// src/components/sections/home/ShopTheLookSection.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { SectionContainer } from "@/components/layouts/SectionContainer";
import { PageContainer } from "@/components/layouts/PageContainer";
import { SectionHeading } from "@/components/ui/atoms/SectionHeading";
import { ActionLink } from "@/components/ui/atoms/ActionLink";
import { ArrowRightIcon } from "@/components/ui/atoms/Icons";
import { AnimatedSection } from "@/lib/motion/AnimatedSection";
import { cn } from "@/lib/cn";
import { formatPrice, lookRooms, productById } from "@/lib/mock/home";
import { DURATION, EASE_CRAFT } from "@/lib/motion/transitions";

export function ShopTheLookSection() {
    const [roomIndex, setRoomIndex] = useState(0);
    const [activeHotspot, setActiveHotspot] = useState<number | null>(null);

    const room = lookRooms[roomIndex];

    const selectRoom = (index: number) => {
        setRoomIndex(index);
        setActiveHotspot(null);
    };

    return (
        <SectionContainer tone="surface" spacing="lg" aria-labelledby="shop-the-look-title">
            <PageContainer>
                <AnimatedSection>
                    <SectionHeading
                        id="shop-the-look-title"
                        eyebrow="Room Inspiration"
                        title="Steal the look — rooms we love, piece by piece."
                        intro="Every piece in the photo, one click away — ask us about any of them."
                    />
                </AnimatedSection>

                {/* Room tabs */}
                <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Choose a room">
                    {lookRooms.map((item, index) => (
                        <button
                            key={item.id}
                            type="button"
                            role="tab"
                            aria-selected={index === roomIndex}
                            onClick={() => selectRoom(index)}
                            className={cn(
                                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                                index === roomIndex
                                    ? "border-accent bg-accent text-accent-foreground"
                                    : "border-card-border bg-background text-foreground hover:border-accent/50"
                            )}
                        >
                            {item.title}
                        </button>
                    ))}
                </div>

                <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr]">
                    {/* Photo with numbered hotspots */}
                    <div
                        role="tabpanel"
                        className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-card-border bg-surface-sunken"
                    >
                        <AnimatePresence mode="wait" initial={false}>
                            <m.div
                                key={room.id}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: DURATION.base, ease: EASE_CRAFT }}
                                className="absolute inset-0"
                            >
                                <Image
                                    src={room.image}
                                    alt={room.title}
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 60vw"
                                    className="object-cover"
                                />
                            </m.div>
                        </AnimatePresence>

                        {room.hotspots.map((hotspot, index) => {
                            const product = productById(hotspot.productId);
                            if (!product) return null;
                            const isActive = activeHotspot === index;
                            return (
                                <div
                                    key={`${room.id}-${hotspot.productId}`}
                                    className="absolute z-10"
                                    style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
                                >
                                    <button
                                        type="button"
                                        onClick={() => setActiveHotspot(isActive ? null : index)}
                                        aria-label={`Show ${hotspot.label}`}
                                        aria-expanded={isActive}
                                        className={cn(
                                            "relative grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border font-mono text-xs font-semibold shadow-surface transition-colors",
                                            isActive
                                                ? "border-accent bg-accent text-accent-foreground"
                                                : "border-card-border bg-surface/95 text-foreground hover:bg-surface"
                                        )}
                                    >
                                        {index + 1}
                                        {!isActive && (
                                            <span
                                                aria-hidden="true"
                                                className="absolute inset-0 -z-10 animate-ping rounded-full bg-surface/60 [animation-duration:2.4s] motion-reduce:hidden"
                                            />
                                        )}
                                    </button>

                                    <AnimatePresence>
                                        {isActive && (
                                            <m.div
                                                initial={{ opacity: 0, y: 6, scale: 0.94 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, y: 4, scale: 0.96 }}
                                                transition={{ duration: DURATION.fast, ease: EASE_CRAFT }}
                                                className="pointer-events-none absolute left-0 top-0 -translate-x-1/2 -translate-y-[calc(100%+14px)] whitespace-nowrap rounded-xl border border-card-border bg-surface px-3 py-2 text-xs text-foreground shadow-overlay"
                                            >
                                                <span className="font-medium">{product.name}</span>
                                                <span className="ml-2 text-muted">{formatPrice(product.salePrice ?? product.price)}</span>
                                            </m.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            );
                        })}
                    </div>

                    {/* Numbered product list */}
                    <div className="flex flex-col gap-2">
                        <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">
                            {room.title} — {room.hotspots.length} pieces
                        </p>
                        <ol className="flex flex-col">
                            {room.hotspots.map((hotspot, index) => {
                                const product = productById(hotspot.productId);
                                if (!product) return null;
                                const isActive = activeHotspot === index;
                                return (
                                    <li key={product.id}>
                                        <Link
                                            href={product.href}
                                            onMouseEnter={() => setActiveHotspot(index)}
                                            onFocus={() => setActiveHotspot(index)}
                                            className={cn(
                                                "flex items-center gap-3 rounded-xl border-b border-separator px-3 py-3.5 transition-colors",
                                                isActive ? "bg-default" : "hover:bg-default/60"
                                            )}
                                        >
                                            <span className="grid size-7 shrink-0 place-items-center rounded-full border border-card-border font-mono text-[0.7rem] text-muted">
                                                {index + 1}
                                            </span>
                                            <span className="flex flex-1 flex-col">
                                                <span className="font-display text-base font-medium text-foreground">
                                                    {product.name}
                                                </span>
                                                <span className="text-xs text-muted">{hotspot.label}</span>
                                            </span>
                                            <span className="text-sm font-medium text-foreground">
                                                {formatPrice(product.salePrice ?? product.price)}
                                            </span>
                                            <ArrowRightIcon className="size-4 text-muted" />
                                        </Link>
                                    </li>
                                );
                            })}
                        </ol>

                        <ActionLink href="/journal?topic=room-ideas" variant="outline" size="sm" className="mt-3 self-start">
                            See more room ideas
                            <ArrowRightIcon className="size-4" />
                        </ActionLink>
                    </div>
                </div>
            </PageContainer>
        </SectionContainer>
    );
}
