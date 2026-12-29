// src/components/sections/home/FinalCtaSection.tsx
import { SectionContainer } from "@/components/layouts/SectionContainer";
import { PageContainer } from "@/components/layouts/PageContainer";
import { ContentStack } from "@/components/layouts/ContentStack";
import { InlineCluster } from "@/components/layouts/InlineCluster";
import { Eyebrow } from "@/components/ui/atoms/Eyebrow";
import { ActionLink } from "@/components/ui/atoms/ActionLink";
import { ClockIcon, MapPinIcon } from "@/components/ui/atoms/Icons";
import { NewsletterForm } from "@/components/ui/molecules/NewsletterForm";
import { AnimatedSection } from "@/lib/motion/AnimatedSection";
import { siteSettings } from "@/lib/mock/site";
import { finalCtaContent } from "@/lib/mock/home";

export function FinalCtaSection() {
    const { showroom } = siteSettings;

    return (
        <SectionContainer tone="footer" spacing="lg" grain aria-labelledby="final-cta-title">
            <PageContainer>
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
                    {/* Showroom visit */}
                    <AnimatedSection>
                        <ContentStack gap="md">
                            <Eyebrow className="text-oak">Visit Our Showroom</Eyebrow>
                            <h2
                                id="final-cta-title"
                                className="font-display text-3xl font-medium tracking-[-0.015em] text-footer-foreground sm:text-4xl"
                            >
                                {finalCtaContent.title}
                            </h2>
                            <ul className="flex flex-col gap-2.5 text-sm text-footer-foreground/80">
                                <li className="flex gap-3">
                                    <MapPinIcon className="mt-0.5 size-4 shrink-0 text-oak" />
                                    <span>{showroom.addressLines.join(", ")}</span>
                                </li>
                                <li className="flex gap-3">
                                    <ClockIcon className="mt-0.5 size-4 shrink-0 text-oak" />
                                    <span>
                                        {showroom.hours.map((slot) => `${slot.day}: ${slot.time}`).join(" · ")}
                                    </span>
                                </li>
                            </ul>
                            <InlineCluster gap="sm" className="pt-1">
                                <ActionLink href={finalCtaContent.bookCta.href} size="lg">
                                    {finalCtaContent.bookCta.label}
                                </ActionLink>
                                <ActionLink
                                    href={finalCtaContent.whatsappCta.href}
                                    variant="outline"
                                    size="lg"
                                    external
                                    className="border-white/30 text-footer-foreground hover:bg-white/10"
                                >
                                    {finalCtaContent.whatsappCta.label}
                                </ActionLink>
                            </InlineCluster>
                        </ContentStack>
                    </AnimatedSection>

                    {/* Newsletter */}
                    <AnimatedSection>
                        <div className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
                            <div className="flex flex-col gap-2">
                                <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-oak">
                                    Newsletter
                                </span>
                                <h3 className="font-display text-2xl font-medium text-footer-foreground">
                                    {finalCtaContent.newsletterTitle}
                                </h3>
                            </div>
                            <NewsletterForm />
                        </div>
                    </AnimatedSection>
                </div>
            </PageContainer>
        </SectionContainer>
    );
}
