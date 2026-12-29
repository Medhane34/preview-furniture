// src/components/sections/home/JournalSection.tsx
import Image from "next/image";
import Link from "next/link";
import { SectionContainer } from "@/components/layouts/SectionContainer";
import { PageContainer } from "@/components/layouts/PageContainer";
import { SectionHeading } from "@/components/ui/atoms/SectionHeading";
import { ArrowRightIcon } from "@/components/ui/atoms/Icons";
import { AnimatedSection } from "@/lib/motion/AnimatedSection";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import { StaggerItem } from "@/components/motion/StaggerItem";
import { journalArticles } from "@/lib/mock/home";

export function JournalSection() {
    return (
        <SectionContainer spacing="lg" aria-labelledby="journal-title">
            <PageContainer>
                <AnimatedSection>
                    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                        <SectionHeading
                            id="journal-title"
                            eyebrow="The Wise Journal"
                            title="Ideas for your home — from our journal."
                            intro="Real rooms, practical tips, and honest buying advice."
                        />
                        <Link
                            href="/journal"
                            className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
                        >
                            Read the journal
                            <ArrowRightIcon className="size-4" />
                        </Link>
                    </div>
                </AnimatedSection>

                <StaggerGroup className="mt-10 grid gap-8 md:grid-cols-3">
                    {journalArticles.map((article) => (
                        <StaggerItem key={article.href}>
                            <Link
                                href={article.href}
                                className="group flex flex-col gap-4 rounded-2xl outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
                            >
                                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-card-border bg-surface-sunken">
                                    <Image
                                        src={article.image}
                                        alt={article.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 33vw"
                                        className="object-cover transition-transform duration-500 ease-craft group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                                    />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-accent">
                                        {article.category}
                                    </span>
                                    <h3 className="font-display text-xl font-medium leading-snug text-foreground">
                                        {article.title}
                                    </h3>
                                    <p className="text-sm leading-relaxed text-muted">{article.teaser}</p>
                                </div>
                            </Link>
                        </StaggerItem>
                    ))}
                </StaggerGroup>
            </PageContainer>
        </SectionContainer>
    );
}
