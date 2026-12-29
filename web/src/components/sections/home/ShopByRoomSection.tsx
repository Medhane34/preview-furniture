// src/components/sections/home/ShopByRoomSection.tsx
import Image from "next/image";
import Link from "next/link";
import { SectionContainer } from "@/components/layouts/SectionContainer";
import { PageContainer } from "@/components/layouts/PageContainer";
import { SectionHeading } from "@/components/ui/atoms/SectionHeading";
import { ActionLink } from "@/components/ui/atoms/ActionLink";
import { ArrowRightIcon } from "@/components/ui/atoms/Icons";
import { AnimatedSection } from "@/lib/motion/AnimatedSection";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import { StaggerItem } from "@/components/motion/StaggerItem";
import { roomCategories } from "@/lib/mock/home";

export function ShopByRoomSection() {
    return (
        <SectionContainer spacing="lg" aria-labelledby="shop-by-room-title">
            <PageContainer>
                <AnimatedSection>
                    <SectionHeading
                        id="shop-by-room-title"
                        eyebrow="Shop by Room"
                        title="Shop by room — find your starting point."
                        intro="From the sofa to the last cushion — choose a room and explore."
                    />
                </AnimatedSection>

                <StaggerGroup className="mt-10 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
                    {roomCategories.map((room, index) => (
                        <StaggerItem key={room.href}>
                            <Link
                                href={room.href}
                                className="group relative block aspect-[3/4] overflow-hidden rounded-2xl border border-card-border bg-surface-sunken outline-none transition-transform duration-150 ease-press active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                            >
                                <Image
                                    src={room.image}
                                    alt={room.label}
                                    fill
                                    priority={index < 4}
                                    sizes="(max-width: 640px) 50vw, 25vw"
                                    className="object-cover transition-transform duration-500 ease-craft group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                                />
                                <div
                                    aria-hidden="true"
                                    className="absolute inset-0 bg-gradient-to-t from-[oklch(0.17_0.015_52/0.82)] via-[oklch(0.17_0.015_52/0.12)] to-transparent"
                                />
                                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-0.5 p-4">
                                    <h3 className="font-display text-lg font-medium text-footer-foreground sm:text-xl">
                                        {room.label}
                                    </h3>
                                    <p className="text-xs text-footer-foreground/75">{room.line}</p>
                                </div>
                            </Link>
                        </StaggerItem>
                    ))}
                </StaggerGroup>

                <AnimatedSection className="mt-8">
                    <Link
                        href="/shop"
                        className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
                    >
                        View all furniture
                        <ArrowRightIcon className="size-4" />
                    </Link>
                </AnimatedSection>
            </PageContainer>
        </SectionContainer>
    );
}
