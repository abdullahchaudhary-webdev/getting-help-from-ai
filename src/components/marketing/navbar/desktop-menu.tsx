"use client";

import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

import { FeaturedCard } from "@/components/marketing/navbar/featured-card";
import { MenuItem } from "@/components/marketing/navbar/menu-item";
import { NAV_DATA, type NavKey } from "@/components/marketing/navbar/nav-data";

interface DesktopMenuProps {
    activeMenu: NavKey | null;
    onClose: () => void;
}

export function DesktopMenu({ activeMenu, onClose }: DesktopMenuProps) {
    const category = activeMenu ? NAV_DATA[activeMenu] : null;

    return (
        <AnimatePresence>
            {activeMenu && category ? (
                <motion.div
                    key={activeMenu}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.2 }}
                    className={
                        category.layout === "grid-cols-[1fr_1fr_1fr_300px]"
                            ? "absolute left-1/2 -translate-x-1/2 top-[calc(100%+10px)] w-250 rounded-2xl border border-slate-100 shadow-2xl bg-white/95 backdrop-blur-sm overflow-hidden z-50"
                            : "absolute left-1/2 -translate-x-1/2 top-[calc(100%+10px)] w-200 rounded-2xl border border-slate-100 shadow-2xl bg-white/95 backdrop-blur-sm overflow-hidden z-50"
                    }
                >
                    <div className="grid grid-cols-12 p-6 gap-6">
                        <div
                            className={
                                category.layout === "grid-cols-[1fr_1fr_1fr_300px]"
                                    ? "col-span-9 grid grid-cols-3 gap-6"
                                    : "col-span-8 grid grid-cols-2 gap-6"
                            }
                        >
                            {category.columns.map((column, index) => (
                                <div
                                    key={column.heading}
                                    className={cn(
                                        index !== category.columns.length - 1 && "border-r border-slate-100 pr-6",
                                    )}
                                >
                                    <h3 className="mb-2 text-sm font-semibold text-slate-900">{column.heading}</h3>
                                    <div className="grid gap-y-2">
                                        {column.links.map((link) => (
                                            <MenuItem
                                                key={link.title}
                                                href={link.href}
                                                title={link.title}
                                                description={link.desc}
                                                icon={link.icon}
                                                theme={category.theme}
                                                onNavigate={onClose}
                                            />
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className={category.layout === "grid-cols-[1fr_1fr_1fr_300px]" ? "col-span-3" : "col-span-4"}>
                            <FeaturedCard
                                featured={category.featured}
                                theme={category.theme}
                                onNavigate={onClose}
                            />
                        </div>
                    </div>
                </motion.div>
            ) : null}
        </AnimatePresence>
    );
}
