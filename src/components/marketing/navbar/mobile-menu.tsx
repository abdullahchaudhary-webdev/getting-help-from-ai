"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Menu } from "lucide-react";

import { FeaturedCard } from "@/components/marketing/navbar/featured-card";
import { MenuItem } from "@/components/marketing/navbar/menu-item";
import { NAV_MENU_ENTRIES } from "@/components/marketing/navbar/nav-data";

interface MobileMenuProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function MobileMenu({ open, onOpenChange }: MobileMenuProps) {
    return (
        <div className="lg:hidden">
            <Sheet open={open} onOpenChange={onOpenChange}>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="text-slate-900">
                        <Menu className="h-6 w-6" />
                    </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-full max-w-md border-l bg-white p-0">
                    <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                    <div className="h-full overflow-y-auto px-5 py-6 font-sans">
                        <div className="mb-5 flex items-center gap-2.5">
                            <div className="h-8 w-8 rounded-xl bg-linear-to-br from-brand-pink to-brand-purple" />
                            <p className="text-base font-semibold text-slate-900">Superior AI</p>
                        </div>

                        <Accordion type="multiple" className="space-y-2">
                            {NAV_MENU_ENTRIES.map(([menuKey, menu]) => (
                                <AccordionItem key={menuKey} value={menuKey} className="rounded-xl border border-slate-200 px-3">
                                    <AccordionTrigger className="text-sm font-semibold text-slate-900 hover:no-underline">
                                        {menu.label}
                                    </AccordionTrigger>
                                    <AccordionContent>
                                        <div className="space-y-4 pb-2">
                                            {menu.columns.map((column) => (
                                                <div key={column.heading}>
                                                    <h4 className="mb-1.5 text-sm font-semibold text-slate-900">{column.heading}</h4>
                                                    <div className="grid gap-y-2">
                                                        {column.links.map((link) => (
                                                            <MenuItem
                                                                key={link.title}
                                                                href={link.href}
                                                                title={link.title}
                                                                description={link.desc}
                                                                icon={link.icon}
                                                                theme={menu.theme}
                                                                onNavigate={() => onOpenChange(false)}
                                                            />
                                                        ))}
                                                    </div>
                                                </div>
                                            ))}

                                            <FeaturedCard
                                                featured={menu.featured}
                                                theme={menu.theme}
                                                onNavigate={() => onOpenChange(false)}
                                            />
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>

                        <div className="mt-6 space-y-3 border-t border-slate-200 pt-5">
                            <Link
                                href="/client-portal"
                                onClick={() => onOpenChange(false)}
                                className="block text-sm font-medium text-slate-600 hover:text-slate-900"
                            >
                                Client Portal
                            </Link>
                            <Button className="h-10 w-full rounded-full bg-[#0F172A] text-sm font-medium text-white hover:bg-slate-800">
                                Talk to Sales
                            </Button>
                        </div>
                    </div>
                </SheetContent>
            </Sheet>
        </div>
    );
}
