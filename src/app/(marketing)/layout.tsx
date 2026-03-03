import type { ReactNode } from "react";

import { MarketingFooter } from "@/components/marketing/footer/marketing-footer";
import { MarketingNavbar } from "@/components/marketing/navbar";

type MarketingLayoutProps = {
    children: ReactNode;
};

export default function MarketingLayout({ children }: MarketingLayoutProps) {
    return (
        <div className="min-h-screen bg-white text-slate-900">
            <MarketingNavbar />
            <main>{children}</main>
            <MarketingFooter />
        </div>
    );
}
