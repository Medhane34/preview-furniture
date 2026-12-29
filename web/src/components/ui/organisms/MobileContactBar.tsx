// src/components/ui/organisms/MobileContactBar.tsx
import { siteSettings } from "@/lib/mock/site";
import { WhatsappIcon, MapPinIcon } from "@/components/ui/atoms/Icons";

/**
 * GX-02 Sticky Mobile Contact Bar. Mobile only, 56px tall.
 * Replaces the missing cart in Phase One with a real person.
 */
export function MobileContactBar() {
    const whatsappHref = `${siteSettings.showroom.whatsappHref}?text=${encodeURIComponent(
        "Hello, I saw your website and have a question."
    )}`;
    const showroomHref = siteSettings.showroomCta.href;

    return (
        <nav
            aria-label="Quick contact"
            className="fixed inset-x-0 bottom-0 z-40 grid h-14 grid-cols-2 gap-2 border-t border-card-border bg-surface/95 px-3 backdrop-blur-md md:hidden"
        >
            <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="my-2 inline-flex items-center justify-center gap-2 rounded-field bg-whatsapp text-sm font-medium text-whatsapp-foreground transition-transform duration-150 ease-press active:scale-[0.98]"
            >
                <WhatsappIcon className="size-4" />
                WhatsApp Us
            </a>
            <a
                href={showroomHref}
                className="my-2 inline-flex items-center justify-center gap-2 rounded-field bg-accent text-sm font-medium text-accent-foreground transition-transform duration-150 ease-press active:scale-[0.98]"
            >
                <MapPinIcon className="size-4" />
                Visit Showroom
            </a>
        </nav>
    );
}
