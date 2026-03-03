import Link from "next/link";

import { cn } from "@/lib/utils";
import type { FeaturedConfig } from "./nav-data";

interface FeaturedCardProps {
    featured: FeaturedConfig;
    theme: "pink" | "orange" | "green" | "purple";
    onNavigate?: () => void;
}

const GRADIENTS = {
    pink: "bg-gradient-to-br from-[#E11D48]/10 via-[#E11D48]/5 to-transparent",
    orange: "bg-gradient-to-br from-[#F97316]/10 via-[#F97316]/5 to-transparent",
    green: "bg-gradient-to-br from-[#10B981]/10 via-[#10B981]/5 to-transparent",
    purple: "bg-gradient-to-br from-[#7C3AED]/10 via-[#7C3AED]/5 to-transparent",
} as const;

const TEXT_ACCENTS = {
    pink: "text-[#E11D48]",
    orange: "text-[#F97316]",
    green: "text-[#10B981]",
    purple: "text-[#7C3AED]",
} as const;

export function FeaturedCard({ featured, theme, onNavigate }: FeaturedCardProps) {
    return (
        <aside className={cn("rounded-2xl border border-slate-200 p-4", GRADIENTS[theme])}>
            <div className={cn("h-28 rounded-xl", featured.imageClass)} />
            <h4 className="mt-3 text-sm font-semibold text-slate-900">{featured.title}</h4>
            <p className="mt-1 text-xs text-slate-500 leading-snug">{featured.desc}</p>
            <Link
                href={featured.href}
                onClick={onNavigate}
                className={cn("mt-3 inline-flex text-sm font-semibold transition-colors", TEXT_ACCENTS[theme])}
            >
                {featured.cta}
            </Link>
        </aside>
    );
}
