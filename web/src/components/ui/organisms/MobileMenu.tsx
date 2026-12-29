// src/components/ui/organisms/MobileMenu.tsx
"use client";

import Link from "next/link";
import { Drawer } from "@heroui/react";
import { siteSettings } from "@/lib/mock/site";
import { Logo } from "@/components/ui/atoms/Logo";
import { ActionLink } from "@/components/ui/atoms/ActionLink";
import { ThemeSwitch } from "@/components/ui/shared/ThemeSwitch";
import { ArrowRightIcon } from "@/components/ui/atoms/Icons";

interface MobileMenuProps {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
}

export function MobileMenu({ isOpen, onOpenChange }: MobileMenuProps) {
    const close = () => onOpenChange(false);
    const { navigation, showroomCta } = siteSettings;

    return (
        <Drawer isOpen={isOpen} onOpenChange={onOpenChange}>
            <Drawer.Backdrop>
                <Drawer.Content placement="right">
                    <Drawer.Dialog className="flex w-full max-w-sm flex-col bg-surface">
                        <Drawer.CloseTrigger />
                        <Drawer.Header>
                            <Drawer.Heading className="sr-only">Menu</Drawer.Heading>
                            <Logo onClick={close} />
                        </Drawer.Header>
                        <Drawer.Body className="flex flex-col gap-6">
                            <nav aria-label="Main navigation" className="flex flex-col">
                                {navigation.primary.map((item) => (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={close}
                                        className="flex items-center justify-between border-b border-separator py-3.5 font-display text-2xl text-foreground transition-colors hover:text-accent"
                                    >
                                        {item.label}
                                        <ArrowRightIcon className="size-4 text-muted" />
                                    </Link>
                                ))}
                            </nav>

                            <div className="flex flex-col gap-2">
                                <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">
                                    Shop by room
                                </p>
                                <div className="grid grid-cols-2 gap-x-3 gap-y-1">
                                    {navigation.shop.items.map((item) => (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            onClick={close}
                                            className="py-1.5 text-sm text-foreground/85 transition-colors hover:text-accent"
                                        >
                                            {item.label}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </Drawer.Body>
                        <Drawer.Footer className="flex flex-col gap-3 border-t border-separator">
                            <div className="flex items-center justify-between">
                                <span className="text-xs text-muted">Appearance</span>
                                <ThemeSwitch variant="minimal" />
                            </div>
                            <ActionLink href={showroomCta.href} onClick={close} className="w-full">
                                {showroomCta.label}
                            </ActionLink>
                        </Drawer.Footer>
                    </Drawer.Dialog>
                </Drawer.Content>
            </Drawer.Backdrop>
        </Drawer>
    );
}
