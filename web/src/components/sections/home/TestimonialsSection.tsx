// src/components/sections/home/TestimonialsSection.tsx
import { SectionContainer } from "@/components/layouts/SectionContainer";
import { PageContainer } from "@/components/layouts/PageContainer";
import { SectionHeading } from "@/components/ui/atoms/SectionHeading";
import { AnimatedSection } from "@/lib/motion/AnimatedSection";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import { StaggerItem } from "@/components/motion/StaggerItem";
import { testimonials } from "@/lib/mock/home";

export function TestimonialsSection() {
    return (
        <SectionContainer tone="surface" spacing="lg" aria-labelledby="testimonials-title">
            <PageContainer>
                <AnimatedSection>
                    <SectionHeading
                        id="testimonials-title"
                        eyebrow="Customer Words"
                        title="What our customers say about Wise Furniture."
                        intro="Chosen for real homes — here is what our customers told us."
                        align="center"
                    />
                </AnimatedSection>

                <StaggerGroup className="mt-10 grid gap-6 md:grid-cols-3">
                    {testimonials.map((testimonial) => (
                        <StaggerItem key={testimonial.name}>
                            <figure className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-card-border bg-background p-6">
                                <blockquote className="font-display text-lg leading-relaxed text-foreground">
                                    “{testimonial.quote}”
                                </blockquote>
                                <figcaption className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted">
                                    {testimonial.name} — {testimonial.area}
                                </figcaption>
                            </figure>
                        </StaggerItem>
                    ))}
                </StaggerGroup>
            </PageContainer>
        </SectionContainer>
    );
}
