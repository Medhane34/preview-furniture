// src/components/sections/home/BestSellersSection.tsx
import Link from "next/link";
import { SectionContainer } from "@/components/layouts/SectionContainer";
import { PageContainer } from "@/components/layouts/PageContainer";
import { SectionHeading } from "@/components/ui/atoms/SectionHeading";
import { ArrowRightIcon } from "@/components/ui/atoms/Icons";
import { ProductCard } from "@/components/ui/molecules/ProductCard";
import { AnimatedSection } from "@/lib/motion/AnimatedSection";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import { StaggerItem } from "@/components/motion/StaggerItem";
import { bestSellerIds, productById } from "@/lib/mock/home";

export function BestSellersSection() {
    const bestSellers = bestSellerIds.map(productById).filter((product) => product !== undefined);

    return (
        <SectionContainer spacing="lg" aria-labelledby="best-sellers-title">
            <PageContainer>
                <AnimatedSection>
                    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                        <SectionHeading
                            id="best-sellers-title"
                            eyebrow="Best Sellers"
                            title="Loved by our customers."
                            intro="The pieces our customers love most — chosen again and again."
                        />
                        <Link
                            href="/shop/best-sellers"
                            className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
                        >
                            View all best sellers
                            <ArrowRightIcon className="size-4" />
                        </Link>
                    </div>
                </AnimatedSection>

                <StaggerGroup className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-6 lg:grid-cols-4">
                    {bestSellers.map((product) => (
                        <StaggerItem key={product.id}>
                            <ProductCard product={product} />
                        </StaggerItem>
                    ))}
                </StaggerGroup>
            </PageContainer>
        </SectionContainer>
    );
}
