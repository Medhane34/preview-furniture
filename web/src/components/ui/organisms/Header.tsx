// src/components/ui/organisms/Header.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button, Popover } from "@heroui/react";
import { cn } from "@/lib/cn";
import { siteSettings } from "@/lib/mock/site";
import { Logo } from "@/components/ui/atoms/Logo";
import { ActionLink } from "@/components/ui/atoms/ActionLink";
import { ThemeSwitch } from "@/components/ui/shared/ThemeSwitch";
import { MobileMenu } from "@/components/ui/organisms/MobileMenu";
import { ArrowRightIcon, ChevronDownIcon, MapPinIcon, MenuIcon } from "@/components/ui/atoms/Icons";

interface HeaderProps {
    /**
     * "overlay": transparent over the Home hero, solid after scroll.
     * "solid": always solid (inner pages).
     */
    variant?: "overlay" | "solid";
}

export function Header({ variant = "solid" }: HeaderProps) {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [shopOpen, setShopOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        setMenuOpen(false);
        setShopOpen(false);
    }, [pathname]);

    const isOverlay = variant === "overlay" && !scrolled;
    const isActive = (href: string) =>
        href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

    const { navigation, showroomCta } = siteSettings;
    const rooms = navigation.shop.items.slice(0, 8);
    const discover = navigation.shop.items.slice(8);
    const shopActive = isActive(navigation.shop.href) || rooms.some((room) => isActive(room.href));

    const navLinkClass =
        "group relative inline-flex items-center gap-1 py-1 text-sm font-medium transition-colors";

    return (
        <header
            className={cn(
                "sticky top-0 z-50 w-full transition-[background-color,border-color,color,box-shadow] duration-300 ease-craft",
                isOverlay
                    ? "border-b border-transparent bg-transparent text-footer-foreground"
                    : "border-b border-border bg-background/90 text-foreground shadow-surface backdrop-blur-md"
            )}
        >
            <div className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 md:h-16 lg:px-8">
                <Logo className="shrink-0" />

                {/* Desktop navigation */}
                <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
                    {navigation.primary.map((item) =>
                        item.label === navigation.shop.label ? (
                            <Popover key={item.href} isOpen={shopOpen} onOpenChange={setShopOpen}>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className={cn(
                                        navLinkClass,
                                        "h-auto min-w-0 rounded-none bg-transparent px-0 text-inherit hover:bg-transparent data-[hovered=true]:bg-transparent",
                                        shopActive ? "text-accent" : "hover:text-accent"
                                    )}
                                >
                                    {item.label}
                                    <ChevronDownIcon
                                        className={cn(
                                            "size-3.5 opacity-70 transition-transform duration-200 ease-craft",
                                            shopOpen && "rotate-180"
                                        )}
                                    />
                                    <span
                                        aria-hidden="true"
                                        className={cn(
                                            "absolute -bottom-0.5 left-0 h-0.5 w-full origin-left rounded-full bg-accent transition-transform duration-300 ease-craft",
                                            shopActive ? "scale-x-100" : "scale-x-0"
                                        )}
                                    />
                                </Button>
                                <Popover.Content
                                    placement="bottom"
                                    className="w-[min(92vw,46rem)] max-w-none p-0"
                                >
                                    <Popover.Dialog className="p-0">
                                        <div className="grid gap-6 p-6 sm:grid-cols-[1fr_15rem] sm:gap-0">
                                            {/* Shop by room */}
                                            <div className="sm:pr-6">
                                                <p className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.2em] text-muted">
                                                    Shop by room
                                                </p>
                                                <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-0.5">
                                                    {rooms.map((room) => (
                                                        <Link
                                                            key={room.href}
                                                            href={room.href}
                                                            onClick={() => setShopOpen(false)}
                                                            className="group/item flex items-center justify-between rounded-field px-3 py-2 text-sm text-foreground transition-colors hover:bg-default hover:text-accent"
                                                        >
                                                            {room.label}
                                                            <ArrowRightIcon className="size-3.5 -translate-x-1 text-accent opacity-0 transition-all duration-200 ease-craft group-hover/item:translate-x-0 group-hover/item:opacity-100" />
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Discover */}
                                            <div className="flex flex-col gap-1 border-t border-separator pt-5 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                                                <p className="px-3 font-mono text-[0.65rem] font-medium uppercase tracking-[0.2em] text-muted">
                                                    Discover
                                                </p>
                                                <div className="mt-2 flex flex-col gap-0.5">
                                                    {discover.map((extra) => (
                                                        <Link
                                                            key={extra.href}
                                                            href={extra.href}
                                                            onClick={() => setShopOpen(false)}
                                                            className="rounded-field px-3 py-2 text-sm text-foreground transition-colors hover:bg-default hover:text-accent"
                                                        >
                                                            {extra.label}
                                                        </Link>
                                                    ))}
                                                </div>
                                                <ActionLink
                                                    href="/shop"
                                                    onClick={() => setShopOpen(false)}
                                                    size="sm"
                                                    className="mt-4 self-start"
                                                >
                                                    View all furniture
                                                    <ArrowRightIcon className="size-4" />
                                                </ActionLink>
                                            </div>
                                        </div>
                                    </Popover.Dialog>
                                </Popover.Content>
                            </Popover>
                        ) : (
                            <Link
                                key={item.href}
                                href={item.href}
                                aria-current={isActive(item.href) ? "page" : undefined}
                                className={cn(
                                    navLinkClass,
                                    isActive(item.href) ? "text-accent" : "hover:text-accent"
                                )}
                            >
                                {item.label}
                                <span
                                    aria-hidden="true"
                                    className={cn(
                                        "absolute -bottom-0.5 left-0 h-0.5 w-full origin-left rounded-full bg-accent transition-transform duration-300 ease-craft",
                                        isActive(item.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                                    )}
                                />
                            </Link>
                        )
                    )}
                </nav>

                {/* Right actions */}
                <div className="flex items-center gap-1.5 sm:gap-2">
                    <Link
                        href={showroomCta.href}
                        className="hidden items-center gap-1.5 rounded-full border border-current/20 px-3.5 py-1.5 text-xs font-medium transition-colors hover:border-accent hover:text-accent sm:inline-flex"
                    >
                        <MapPinIcon className="size-3.5" />
                        {showroomCta.label}
                    </Link>
                    <ThemeSwitch variant="minimal" className="hidden lg:inline-flex" />
                    <Button
                        isIconOnly
                        variant="ghost"
                        size="sm"
                        aria-label="Open menu"
                        onPress={() => setMenuOpen(true)}
                        className="text-inherit hover:bg-default/50 lg:hidden"
                    >
                        <MenuIcon />
                    </Button>
                </div>
            </div>

            <MobileMenu isOpen={menuOpen} onOpenChange={setMenuOpen} />
        </header>
    );
}
