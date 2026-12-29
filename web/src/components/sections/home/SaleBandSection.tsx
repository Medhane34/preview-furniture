// src/components/sections/home/SaleBandSection.tsx
import Link from "next/link";
import { SectionContainer } from "@/components/layouts/SectionContainer";
import { PageContainer } from "@/components/layouts/PageContainer";
import { ArrowRightIcon } from "@/components/ui/atoms/Icons";
import { ProductCard } from "@/components/ui/molecules/ProductCard";
import { AnimatedSection } from "@/lib/motion/AnimatedSection";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import { StaggerItem } from "@/components/motion/StaggerItem";
import { productById, saleContent, saleIds } from "@/lib/mock/home";

export function SaleBandSection() {
    const saleProducts = saleIds.map(productById).filter((product) => product !== undefined);

    return (
        <SectionContainer
            spacing="md"
            grain
            className="bg-accent text-accent-foreground"
            aria-labelledby="sale-title"
        >
            <PageContainer>
                <AnimatedSection>
                    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                        <div className="flex max-w-2xl flex-col gap-2">
                            <span className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.2em] text-accent-foreground/75">
                                Sale / Offers · {saleContent.endDate}
                            </span>
                            <h2
                                id="sale-title"
                                className="font-display text-3xl font-medium tracking-[-0.015em] text-accent-foreground sm:text-4xl"
                            >
                                {saleContent.title}
                            </h2>
                            <p className="text-sm leading-relaxed text-accent-foreground/80 sm:text-base">
                                {saleContent.intro}
                            </p>
                        </div>
                        <Link
                            href={saleContent.href}
                            className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-accent-foreground underline decoration-accent-foreground/40 underline-offset-4 transition-colors hover:decoration-accent-foreground"
                        >
                            View all offers
                            <ArrowRightIcon className="size-4" />
                        </Link>
                    </div>
                </AnimatedSection>

                <StaggerGroup className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 md:gap-6">
                    {saleProducts.map((product) => (
                        <StaggerItem key={product.id}>
                            <div className="rounded-2xl bg-surface p-3 text-foreground shadow-surface">
                                <ProductCard product={product} />
                            </div>
                        </StaggerItem>
                    ))}
                </StaggerGroup>
            </PageContainer>
        </SectionContainer>
    );
}
