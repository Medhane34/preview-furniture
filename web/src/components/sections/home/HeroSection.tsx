// src/components/sections/home/HeroSection.tsx
"use client";

import Image from "next/image";
import { m } from "framer-motion";
import { SectionContainer } from "@/components/layouts/SectionContainer";
import { PageContainer } from "@/components/layouts/PageContainer";
import { ContentStack } from "@/components/layouts/ContentStack";
import { InlineCluster } from "@/components/layouts/InlineCluster";
import { Eyebrow } from "@/components/ui/atoms/Eyebrow";
import { ActionLink } from "@/components/ui/atoms/ActionLink";
import { heroContent } from "@/lib/mock/home";
import { fadeInUp, staggerContainer } from "@/lib/motion/variants";

export function HeroSection() {
    return (
        <SectionContainer
            spacing="none"
            className="-mt-14 flex min-h-[600px] items-center overflow-hidden bg-footer text-footer-foreground md:-mt-16 md:min-h-[680px]"
        >
            <Image
                src={heroContent.image}
                alt="A warm Wise Furniture living room in natural daylight"
                fill
                priority
                sizes="100vw"
                className="object-cover"
            />
            {/* Warm espresso scrim so text stays readable over the photo */}
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[oklch(0.17_0.015_52/0.88)] via-[oklch(0.17_0.015_52/0.52)] to-[oklch(0.17_0.015_52/0.08)]"
            />
            <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[oklch(0.17_0.015_52/0.55)] to-transparent"
            />

            <PageContainer paddingX="lg" className="relative z-10 py-28 md:py-40">
                <m.div
                    variants={staggerContainer}
                    initial="initial"
                    animate="animate"
                    className="max-w-2xl"
                >
                    <ContentStack gap="md">
                        <m.div variants={fadeInUp}>
                            <Eyebrow className="text-oak">{heroContent.eyebrow}</Eyebrow>
                        </m.div>
                        <m.h1
                            variants={fadeInUp}
                            className="font-display text-4xl font-medium leading-[1.05] tracking-[-0.02em] text-balance text-footer-foreground sm:text-5xl lg:text-6xl"
                        >
                            {heroContent.title}
                        </m.h1>
                        <m.p
                            variants={fadeInUp}
                            className="max-w-xl text-base leading-relaxed text-footer-foreground/80 sm:text-lg"
                        >
                            {heroContent.subtitle}
                        </m.p>
                        <m.div variants={fadeInUp}>
                            <InlineCluster gap="sm" className="pt-1">
                                <ActionLink href={heroContent.primaryCta.href} size="lg">
                                    {heroContent.primaryCta.label}
                                </ActionLink>
                                <ActionLink
                                    href={heroContent.secondaryCta.href}
                                    variant="outline"
                                    size="lg"
                                    className="border-white/35 text-footer-foreground hover:bg-white/10"
                                >
                                    {heroContent.secondaryCta.label}
                                </ActionLink>
                            </InlineCluster>
                        </m.div>
                        <m.p variants={fadeInUp} className="text-xs text-footer-foreground/65 sm:text-sm">
                            {heroContent.factsLine}
                        </m.p>
                    </ContentStack>
                </m.div>
            </PageContainer>
        </SectionContainer>
    );
}
