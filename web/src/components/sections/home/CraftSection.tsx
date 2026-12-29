// src/components/sections/home/CraftSection.tsx
import Image from "next/image";
import { SectionContainer } from "@/components/layouts/SectionContainer";
import { PageContainer } from "@/components/layouts/PageContainer";
import { ContentStack } from "@/components/layouts/ContentStack";
import { SectionHeading } from "@/components/ui/atoms/SectionHeading";
import { ActionLink } from "@/components/ui/atoms/ActionLink";
import { ArrowRightIcon } from "@/components/ui/atoms/Icons";
import { AnimatedSection } from "@/lib/motion/AnimatedSection";
import { craftContent } from "@/lib/mock/home";

export function CraftSection() {
    return (
        <SectionContainer tone="sunken" spacing="lg" grain aria-labelledby="craft-title">
            <PageContainer>
                <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                    <AnimatedSection>
                        <div className="relative aspect-[4/5] overflow-hidden rounded-tl-[2.5rem] rounded-br-[2.5rem] rounded-tr-2xl rounded-bl-2xl border border-card-border bg-surface">
                            <Image
                                src={craftContent.image}
                                alt="Close-up of oak grain and natural linen weave"
                                fill
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-cover"
                            />
                        </div>
                    </AnimatedSection>

                    <AnimatedSection>
                        <ContentStack gap="md">
                            <SectionHeading
                                id="craft-title"
                                eyebrow={craftContent.eyebrow}
                                title={craftContent.title}
                                intro={craftContent.intro}
                            />

                            <ul className="mt-2 flex flex-col">
                                {craftContent.pillars.map((pillar, index) => (
                                    <li
                                        key={pillar.title}
                                        className="flex gap-4 border-t border-card-border py-4 last:border-b"
                                    >
                                        <span className="mt-1 font-mono text-xs text-accent">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                        <div className="flex flex-col gap-1">
                                            <h3 className="font-display text-xl font-medium text-foreground">
                                                {pillar.title}
                                            </h3>
                                            <p className="text-sm leading-relaxed text-muted">{pillar.line}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>

                            <ActionLink href={craftContent.link.href} variant="outline" size="sm" className="mt-2 self-start">
                                {craftContent.link.label}
                                <ArrowRightIcon className="size-4" />
                            </ActionLink>
                        </ContentStack>
                    </AnimatedSection>
                </div>
            </PageContainer>
        </SectionContainer>
    );
}
