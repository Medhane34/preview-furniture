// src/components/sections/home/ShopByStyleSection.tsx
import Image from "next/image";
import Link from "next/link";
import { SectionContainer } from "@/components/layouts/SectionContainer";
import { PageContainer } from "@/components/layouts/PageContainer";
import { SectionHeading } from "@/components/ui/atoms/SectionHeading";
import { AnimatedSection } from "@/lib/motion/AnimatedSection";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import { StaggerItem } from "@/components/motion/StaggerItem";
import { styleTiles } from "@/lib/mock/home";

export function ShopByStyleSection() {
    return (
        <SectionContainer tone="sunken" spacing="lg" grain aria-labelledby="shop-by-style-title">
            <PageContainer>
                <AnimatedSection>
                    <SectionHeading
                        id="shop-by-style-title"
                        eyebrow="Shop by Style"
                        title="Find your style — start with the look you love."
                        intro="Not sure which room to start with? Start with the feeling you want."
                    />
                </AnimatedSection>

                <StaggerGroup className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                    {styleTiles.map((tile, index) => (
                        <StaggerItem
                            key={tile.href}
                            className={index === styleTiles.length - 1 ? "col-span-2 sm:col-span-1" : undefined}
                        >
                            <Link
                                href={tile.href}
                                className="group relative block aspect-[3/4] overflow-hidden rounded-2xl border border-card-border bg-surface outline-none transition-transform duration-150 ease-press active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                            >
                                <Image
                                    src={tile.image}
                                    alt={tile.name}
                                    fill
                                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                                    className="object-cover transition-transform duration-500 ease-craft group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                                />
                                <div
                                    aria-hidden="true"
                                    className="absolute inset-0 bg-gradient-to-t from-[oklch(0.17_0.015_52/0.8)] via-[oklch(0.17_0.015_52/0.1)] to-transparent"
                                />
                                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-0.5 p-4">
                                    <h3 className="font-display text-lg font-medium text-footer-foreground sm:text-xl">
                                        {tile.name}
                                    </h3>
                                    <p className="text-xs text-footer-foreground/75">{tile.line}</p>
                                </div>
                            </Link>
                        </StaggerItem>
                    ))}
                </StaggerGroup>
            </PageContainer>
        </SectionContainer>
    );
}
