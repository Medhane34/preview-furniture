// src/components/ui/organisms/Footer.tsx
import Link from "next/link";
import { siteSettings } from "@/lib/mock/site";
import { SectionContainer } from "@/components/layouts/SectionContainer";
import { PageContainer } from "@/components/layouts/PageContainer";
import { ActionLink } from "@/components/ui/atoms/ActionLink";
import { Logo } from "@/components/ui/atoms/Logo";
import { InlineCluster } from "@/components/layouts/InlineCluster";
import {
    ClockIcon,
    FacebookIcon,
    InstagramIcon,
    MailIcon,
    MapPinIcon,
    PhoneIcon,
    WhatsappIcon,
} from "@/components/ui/atoms/Icons";

const socialIcons = {
    instagram: InstagramIcon,
    facebook: FacebookIcon,
};

export function Footer() {
    const { footer, showroom, name } = siteSettings;
    const year = new Date().getFullYear();

    return (
        <SectionContainer as="footer" tone="footer" spacing="md" grain>
            <PageContainer>
                {/* Top band: brand promise + quick actions */}
                <div className="flex flex-col gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end md:justify-between">
                    <div className="flex max-w-md flex-col gap-3">
                        <Logo />
                        <p className="text-sm leading-relaxed text-footer-foreground/70">{footer.promise}</p>
                    </div>
                    <InlineCluster gap="sm">
                        {footer.actions.map((action, index) =>
                            index === 0 ? (
                                <ActionLink key={action.href} href={action.href} size="md">
                                    {action.label}
                                </ActionLink>
                            ) : (
                                <ActionLink
                                    key={action.href}
                                    href={action.href}
                                    variant="outline"
                                    size="md"
                                    className="border-white/25 text-footer-foreground hover:bg-white/10"
                                >
                                    {action.label}
                                </ActionLink>
                            )
                        )}
                    </InlineCluster>
                </div>

                {/* Link columns + showroom */}
                <div className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-6">
                    {footer.columns.map((column) => (
                        <nav key={column.title} aria-label={column.title} className="flex flex-col gap-3">
                            <h3 className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.2em] text-footer-foreground/55">
                                {column.title}
                            </h3>
                            <ul className="flex flex-col gap-2">
                                {column.links.map((link) => (
                                    <li key={link.href + link.label}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-footer-foreground/80 transition-colors hover:text-oak"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}

                    <div className="flex flex-col gap-3 md:col-span-2 lg:col-span-2">
                        <h3 className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.2em] text-footer-foreground/55">
                            Showroom
                        </h3>
                        <address className="flex not-italic flex-col gap-2.5 text-sm text-footer-foreground/80">
                            <span className="flex gap-2.5">
                                <MapPinIcon className="mt-0.5 size-4 shrink-0 text-oak" />
                                <span>
                                    {showroom.addressLines.map((line) => (
                                        <span key={line} className="block">
                                            {line}
                                        </span>
                                    ))}
                                </span>
                            </span>
                            <span className="flex gap-2.5">
                                <ClockIcon className="mt-0.5 size-4 shrink-0 text-oak" />
                                <span>
                                    {showroom.hours.map((slot) => (
                                        <span key={slot.day} className="block">
                                            <span className="text-footer-foreground/60">{slot.day}:</span> {slot.time}
                                        </span>
                                    ))}
                                </span>
                            </span>
                            <a href={showroom.phoneHref} className="flex items-center gap-2.5 transition-colors hover:text-oak">
                                <PhoneIcon className="size-4 shrink-0 text-oak" />
                                {showroom.phone}
                            </a>
                            <a
                                href={showroom.whatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2.5 transition-colors hover:text-oak"
                            >
                                <WhatsappIcon className="size-4 shrink-0 text-oak" />
                                WhatsApp: {showroom.whatsapp}
                            </a>
                            <a href={`mailto:${showroom.email}`} className="flex items-center gap-2.5 transition-colors hover:text-oak">
                                <MailIcon className="size-4 shrink-0 text-oak" />
                                {showroom.email}
                            </a>
                        </address>
                        <Link
                            href={showroom.mapUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1 inline-flex w-fit items-center gap-2 text-sm font-medium text-oak underline decoration-oak/40 underline-offset-4 transition-colors hover:text-footer-foreground"
                        >
                            Open in Maps
                        </Link>
                    </div>
                </div>

                {/* Bottom row */}
                <div className="flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-footer-foreground/60 md:flex-row md:items-center md:justify-between">
                    <p>
                        © {year} {name}. All rights reserved.
                    </p>
                    <InlineCluster gap="md">
                        {footer.legal.map((link) => (
                            <Link key={link.href} href={link.href} className="transition-colors hover:text-footer-foreground">
                                {link.label}
                            </Link>
                        ))}
                    </InlineCluster>
                    <InlineCluster gap="sm">
                        {footer.socials.map((social) => {
                            const Icon = socialIcons[social.icon];
                            return (
                                <a
                                    key={social.href}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    className="grid size-8 place-items-center rounded-full border border-white/15 text-footer-foreground/80 transition-colors hover:border-oak hover:text-oak"
                                >
                                    <Icon className="size-4" />
                                </a>
                            );
                        })}
                    </InlineCluster>
                </div>
            </PageContainer>
        </SectionContainer>
    );
}
