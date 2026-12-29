// src/components/ui/molecules/NewsletterForm.tsx
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import { finalCtaContent } from "@/lib/mock/home";

/**
 * Newsletter form. Phase One shows a friendly thank-you message.
 * Connect an email service later (see Contact form plan).
 */
export function NewsletterForm() {
    const [email, setEmail] = useState("");
    const [sent, setSent] = useState(false);

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!email.trim()) return;
        setSent(true);
        setEmail("");
    };

    if (sent) {
        return (
            <p
                role="status"
                className="rounded-field border border-white/15 bg-white/5 px-4 py-3 text-sm text-footer-foreground"
            >
                Thank you — you are on the list. One good room idea a month, no noise.
            </p>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div className="flex flex-col gap-2 sm:flex-row">
                <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                </label>
                <input
                    id="newsletter-email"
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    placeholder="Your email address"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="h-11 flex-1 rounded-field border border-white/20 bg-white/5 px-4 text-sm text-footer-foreground placeholder:text-footer-foreground/50 focus:border-oak focus:outline-none"
                />
                <Button type="submit" variant="primary" className="h-11 shrink-0">
                    {finalCtaContent.newsletterButton}
                </Button>
            </div>
            <p className="text-xs leading-relaxed text-footer-foreground/65">
                {finalCtaContent.newsletterLine}{" "}
                <Link
                    href="/legal/privacy-policy"
                    className="underline decoration-footer-foreground/30 underline-offset-2 transition-colors hover:text-footer-foreground"
                >
                    Privacy Policy
                </Link>
                .
            </p>
        </form>
    );
}
