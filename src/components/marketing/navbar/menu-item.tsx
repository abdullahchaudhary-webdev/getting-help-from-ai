"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { ICON_MAP, type IconName } from "./nav-data";

interface MenuItemProps {
    href: string;
    title: string;
    description?: string;
    icon: IconName;
    theme: "pink" | "orange" | "green" | "purple";
    onNavigate?: () => void;
}

const THEME_STYLES = {
    pink: {
        icon: "text-[#E11D48] group-hover:bg-[#E11D48]/10",
        text: "group-hover:text-[#E11D48]",
    },
    orange: {
        icon: "text-[#F97316] group-hover:bg-[#F97316]/10",
        text: "group-hover:text-[#F97316]",
    },
    green: {
        icon: "text-[#10B981] group-hover:bg-[#10B981]/10",
        text: "group-hover:text-[#10B981]",
    },
    purple: {
        icon: "text-[#7C3AED] group-hover:bg-[#7C3AED]/10",
        text: "group-hover:text-[#7C3AED]",
    },
} as const;

export function MenuItem({
    href,
    title,
    description,
    icon,
    theme,
    onNavigate,
}: MenuItemProps) {
    const Icon = ICON_MAP[icon];
    const styles = THEME_STYLES[theme];

    return (
        <Link
            href={href}
            onClick={onNavigate}
            className="group flex items-start gap-3 rounded-lg p-2.5 transition-colors hover:bg-slate-50/50"
        >
            <div className={cn(
                "h-10 w-10 rounded-lg flex items-center justify-center bg-slate-50 text-slate-400 transition-all duration-300",
                styles.icon,
            )}>
                <Icon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </div>

            <div className="min-w-0 flex-1 flex flex-col gap-0.5">
                <div className="flex items-center gap-1">
                    <span className={cn("text-sm font-semibold text-slate-900 transition-colors", styles.text)}>
                        {title}
                    </span>
                    <ChevronRight className={cn(
                        "h-3.5 w-3.5 text-slate-400 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all",
                        styles.text,
                    )} />
                </div>
                {description ? (
                    <p className="text-[11px] font-medium text-slate-500 leading-tight">{description}</p>
                ) : null}
            </div>
        </Link>
    );
}
