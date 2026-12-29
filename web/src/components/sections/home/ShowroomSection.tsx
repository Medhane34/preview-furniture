// src/components/sections/home/ShowroomSection.tsx
import Image from "next/image";
import { SectionContainer } from "@/components/layouts/SectionContainer";
import { PageContainer } from "@/components/layouts/PageContainer";
import { ContentStack } from "@/components/layouts/ContentStack";
import { InlineCluster } from "@/components/layouts/InlineCluster";
import { SectionHeading } from "@/components/ui/atoms/SectionHeading";
import { ActionLink } from "@/components/ui/atoms/ActionLink";
import { ClockIcon, MapPinIcon, PhoneIcon, WhatsappIcon } from "@/components/ui/atoms/Icons";
import { AnimatedSection } from "@/lib/motion/AnimatedSection";
import { siteSettings } from "@/lib/mock/site";
import { showroomContent } from "@/lib/mock/home";

export function ShowroomSection() {
    const { showroom } = siteSettings;

    return (
        <SectionContainer spacing="lg" aria-labelledby="showroom-title">
            <PageContainer>
                <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                    <AnimatedSection>
                        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-card-border bg-surface-sunken">
                            <Image
                                src={showroomContent.image}
                                alt="Inside the Wise Furniture showroom"
                                fill
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-cover"
                            />
                        </div>
                    </AnimatedSection>

                    <AnimatedSection>
                        <ContentStack gap="md">
                            <SectionHeading
                                id="showroom-title"
                                eyebrow={showroomContent.eyebrow}
                                title={showroomContent.title}
                                intro="Bring your room photos and measurements — we will help you choose."
                            />

                            <ul className="flex flex-col gap-3 text-sm text-foreground/85">
                                <li className="flex gap-3">
                                    <MapPinIcon className="mt-0.5 size-4 shrink-0 text-accent" />
                                    <span>
                                        {showroom.addressLines.join(", ")}
                                        <span className="block text-xs text-muted">{showroomContent.parkingNote}</span>
                                    </span>
                                </li>
                                <li className="flex gap-3">
                                    <ClockIcon className="mt-0.5 size-4 shrink-0 text-accent" />
                                    <span>
                                        {showroom.hours.map((slot) => `${slot.day}: ${slot.time}`).join(" · ")}
                                    </span>
                                </li>
                                <li className="flex gap-3">
                                    <PhoneIcon className="mt-0.5 size-4 shrink-0 text-accent" />
                                    <a href={showroom.phoneHref} className="transition-colors hover:text-accent">
                                        {showroom.phone}
                                    </a>
                                    <span className="text-muted">·</span>
                                    <WhatsappIcon className="mt-0.5 size-4 shrink-0 text-accent" />
                                    <a
                                        href={showroom.whatsappHref}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="transition-colors hover:text-accent"
                                    >
                                        WhatsApp
                                    </a>
                                </li>
                            </ul>

                            <InlineCluster gap="sm">
                                <ActionLink href={showroomContent.primaryCta.href}>
                                    {showroomContent.primaryCta.label}
                                </ActionLink>
                                <ActionLink
                                    href={showroomContent.secondaryCta.href}
                                    variant="outline"
                                    external
                                >
                                    {showroomContent.secondaryCta.label}
                                </ActionLink>
                            </InlineCluster>

                            <p className="text-sm italic text-muted">{showroomContent.invite}</p>
                        </ContentStack>
                    </AnimatedSection>
                </div>
            </PageContainer>
        </SectionContainer>
    );
}
