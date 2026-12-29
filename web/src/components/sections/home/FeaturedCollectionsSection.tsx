// src/components/sections/home/FeaturedCollectionsSection.tsx
import Image from "next/image";
import Link from "next/link";
import { SectionContainer } from "@/components/layouts/SectionContainer";
import { PageContainer } from "@/components/layouts/PageContainer";
import { SectionHeading } from "@/components/ui/atoms/SectionHeading";
import { ArrowRightIcon } from "@/components/ui/atoms/Icons";
import { AnimatedSection } from "@/lib/motion/AnimatedSection";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import { StaggerItem } from "@/components/motion/StaggerItem";
import { featuredCollections } from "@/lib/mock/home";

export function FeaturedCollectionsSection() {
    return (
        <SectionContainer tone="surface" spacing="lg" aria-labelledby="featured-collections-title">
            <PageContainer>
                <AnimatedSection>
                    <SectionHeading
                        id="featured-collections-title"
                        eyebrow="Featured Collections"
                        title="Curated collections for the way you live."
                        intro="A complete look, chosen for you — modern, minimalist, classic, and more."
                    />
                </AnimatedSection>

                <StaggerGroup className="mt-10 grid gap-8 md:grid-cols-3">
                    {featuredCollections.map((collection) => (
                        <StaggerItem key={collection.href}>
                            <Link
                                href={collection.href}
                                className="group flex flex-col gap-4 rounded-2xl outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
                            >
                                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-card-border bg-surface-sunken">
                                    <Image
                                        src={collection.image}
                                        alt={collection.name}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 33vw"
                                        className="object-cover transition-transform duration-500 ease-craft group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                                    />
                                </div>
                                <div className="flex flex-col gap-1.5">
                                    <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted">
                                        {collection.pieces} pieces
                                    </p>
                                    <h3 className="font-display text-2xl font-medium text-foreground">
                                        {collection.name}
                                    </h3>
                                    <p className="text-sm leading-relaxed text-muted">{collection.line}</p>
                                    <span className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors group-hover:text-accent-hover">
                                        Explore the collection
                                        <ArrowRightIcon className="size-4 transition-transform duration-300 ease-craft group-hover:translate-x-1" />
                                    </span>
                                </div>
                            </Link>
                        </StaggerItem>
                    ))}
                </StaggerGroup>
            </PageContainer>
        </SectionContainer>
    );
}
