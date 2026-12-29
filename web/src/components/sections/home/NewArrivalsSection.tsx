// src/components/sections/home/NewArrivalsSection.tsx
import Link from "next/link";
import { SectionContainer } from "@/components/layouts/SectionContainer";
import { PageContainer } from "@/components/layouts/PageContainer";
import { SectionHeading } from "@/components/ui/atoms/SectionHeading";
import { ArrowRightIcon } from "@/components/ui/atoms/Icons";
import { ProductCard } from "@/components/ui/molecules/ProductCard";
import { AnimatedSection } from "@/lib/motion/AnimatedSection";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import { StaggerItem } from "@/components/motion/StaggerItem";
import { newArrivalIds, productById } from "@/lib/mock/home";

export function NewArrivalsSection() {
    const arrivals = newArrivalIds.map(productById).filter((product) => product !== undefined);

    return (
        <SectionContainer spacing="lg" aria-labelledby="new-arrivals-title">
            <PageContainer>
                <AnimatedSection>
                    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                        <SectionHeading
                            id="new-arrivals-title"
                            eyebrow="New Arrivals"
                            title="Just in — new pieces for the season."
                            intro="New pieces, fresh ideas. Be the first to see what just arrived."
                        />
                        <Link
                            href="/shop/new-arrivals"
                            className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
                        >
                            View all new arrivals
                            <ArrowRightIcon className="size-4" />
                        </Link>
                    </div>
                </AnimatedSection>

                <StaggerGroup className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-6 lg:grid-cols-4">
                    {arrivals.map((product) => (
                        <StaggerItem key={product.id}>
                            <ProductCard product={product} />
                        </StaggerItem>
                    ))}
                </StaggerGroup>
            </PageContainer>
        </SectionContainer>
    );
}
