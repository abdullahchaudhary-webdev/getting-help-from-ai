import type { ReactNode } from "react";

import { DashboardSidebar } from "@/components/dashboard/sidebar/dashboard-sidebar";

type DashboardLayoutProps = {
    children: ReactNode;
};

export default function DashboardLayout({ children }: DashboardLayoutProps) {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-900">
            <div className="mx-auto flex max-w-7xl">
                <DashboardSidebar />
                <div className="flex min-h-screen flex-1 flex-col">
                    <header className="border-b bg-white px-6 py-4">
                        <h1 className="text-lg font-semibold">Superior AI Dashboard</h1>
                    </header>
                    <main className="flex-1 p-6">{children}</main>
                </div>
            </div>
        </div>
    );
}
