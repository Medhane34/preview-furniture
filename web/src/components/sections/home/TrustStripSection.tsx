// src/components/sections/home/TrustStripSection.tsx
import Link from "next/link";
import { SectionContainer } from "@/components/layouts/SectionContainer";
import { PageContainer } from "@/components/layouts/PageContainer";
import { AnimatedSection } from "@/lib/motion/AnimatedSection";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import { StaggerItem } from "@/components/motion/StaggerItem";
import { BookIcon, ReturnIcon, TruckIcon, MapPinIcon } from "@/components/ui/atoms/Icons";
import { trustItems, type TrustItem } from "@/lib/mock/home";

const trustIcons: Record<TrustItem["icon"], typeof TruckIcon> = {
    delivery: TruckIcon,
    returns: ReturnIcon,
    guide: BookIcon,
    support: MapPinIcon,
};

export function TrustStripSection() {
    return (
        <SectionContainer tone="linen" spacing="md" aria-labelledby="trust-title">
            <PageContainer>
                <AnimatedSection>
                    <div className="mb-8 max-w-2xl">
                        <h2 id="trust-title" className="font-display text-2xl font-medium sm:text-3xl">
                            Delivery, assembly, and aftercare — help after you choose.
                        </h2>
                        <p className="mt-2 text-sm text-muted">
                            Clear answers before you buy. We stay with you after delivery.
                        </p>
                    </div>
                </AnimatedSection>

                <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {trustItems.map((item) => {
                        const Icon = trustIcons[item.icon];
                        return (
                            <StaggerItem key={item.title}>
                                <Link
                                    href={item.href}
                                    className="group flex h-full flex-col gap-3 rounded-xl border-l-2 border-accent/60 pl-4 transition-colors hover:border-accent"
                                >
                                    <span className="grid size-10 place-items-center rounded-full bg-surface text-accent shadow-surface">
                                        <Icon className="size-5" />
                                    </span>
                                    <h3 className="font-display text-lg font-medium text-foreground">{item.title}</h3>
                                    <p className="text-sm leading-relaxed text-muted">{item.line}</p>
                                </Link>
                            </StaggerItem>
                        );
                    })}
                </StaggerGroup>
            </PageContainer>
        </SectionContainer>
    );
}
