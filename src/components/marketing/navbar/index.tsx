"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { DesktopMenu } from "./desktop-menu";
import { MobileMenu } from "./mobile-menu";
import { NAV_MENU_ENTRIES, type NavKey } from "./nav-data";

export function MarketingNavbar() {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);
    const [activeMenu, setActiveMenu] = useState<NavKey | null>(null);
    const [mobileOpen, setMobileOpen] = useState(false);
    const navbarRef = useRef<HTMLElement>(null);

    useMotionValueEvent(scrollY, "change", (latest) => {
        const nextScrolled = latest > 50;

        setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
    });

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (!navbarRef.current?.contains(event.target as Node)) {
                setActiveMenu(null);
            }
        };

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setActiveMenu(null);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleEscape);
        };
    }, []);

    const handleToggleMenu = (key: NavKey) => {
        setActiveMenu((prev) => (prev === key ? null : key));
    };

    return (
        <motion.header
            ref={navbarRef}
            className={cn(
                "fixed left-0 right-0 z-50 mx-auto transition-all duration-300 ease-in-out font-sans",
                scrolled
                    ? "top-0 w-full rounded-none border-b border-black/5 bg-white/90 backdrop-blur-xl"
                    : "top-6 w-[95%] max-w-5xl rounded-full border border-black/5 bg-white/80 backdrop-blur-md shadow-lg shadow-black/5"
            )}
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
            <div className="mx-auto max-w-7xl px-6 md:px-6">
                <div className={cn("flex items-center justify-between gap-6", scrolled ? "h-16" : "h-20")}>
                    <Link href="/" className="flex items-center gap-2.5 shrink-0">
                        <svg aria-hidden="true" viewBox="0 0 40 40" className="h-9 w-9" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <defs>
                                <linearGradient id="superior-gradient" x1="0" y1="0" x2="1" y2="1">
                                    <stop offset="0%" stopColor="hsl(var(--brand-pink))" />
                                    <stop offset="100%" stopColor="hsl(var(--brand-purple))" />
                                </linearGradient>
                            </defs>
                            <rect x="2" y="2" width="36" height="36" rx="12" fill="url(#superior-gradient)" />
                            <path d="M26 13H16a3 3 0 0 0 0 6h8a3 3 0 0 1 0 6H14" stroke="white" strokeWidth="3" strokeLinecap="round" />
                        </svg>
                        <span className="text-lg font-semibold text-slate-900">Superior AI</span>
                    </Link>

                    <nav className="hidden lg:flex h-full items-center gap-7" aria-label="Primary navigation">
                        {NAV_MENU_ENTRIES.map(([key, category]) => {
                            const isActive = activeMenu === key;

                            return (
                                <button
                                    key={key}
                                    type="button"
                                    aria-expanded={isActive}
                                    aria-controls={`menu-${key}`}
                                    onClick={() => handleToggleMenu(key)}
                                    className={`inline-flex items-center gap-1.5 text-[15px] font-medium transition-colors ${isActive ? "text-slate-900" : "text-slate-600 hover:text-slate-900"
                                        }`}
                                >
                                    {category.label}
                                    <ChevronDown className={`h-4 w-4 transition-transform ${isActive ? "rotate-180 text-slate-900" : "text-slate-400"}`} />
                                </button>
                            );
                        })}
                    </nav>

                    <div className="hidden lg:flex h-full items-center gap-5">
                        <Link href="/client-portal" className="text-[15px] font-medium text-slate-600 transition-colors hover:text-slate-900">
                            Client Portal
                        </Link>
                        <Button className={cn("rounded-full bg-[#0F172A] px-6 text-sm font-medium text-white hover:bg-slate-800", scrolled ? "h-9" : "h-10")}>
                            Talk to Sales
                        </Button>
                    </div>

                    <MobileMenu open={mobileOpen} onOpenChange={setMobileOpen} />
                </div>
            </div>

            <DesktopMenu activeMenu={activeMenu} onClose={() => setActiveMenu(null)} />
        </motion.header>
    );
}
