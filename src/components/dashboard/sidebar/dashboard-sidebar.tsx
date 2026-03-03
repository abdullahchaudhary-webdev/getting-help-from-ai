import Link from "next/link";

export function DashboardSidebar() {
    return (
        <aside className="hidden w-64 shrink-0 border-r bg-white p-5 md:block">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
                Workspace
            </p>
            <nav className="mt-6 flex flex-col gap-2">
                <Link className="rounded-md px-3 py-2 text-sm hover:bg-slate-100" href="/overview">
                    Overview
                </Link>
                <Link className="rounded-md px-3 py-2 text-sm hover:bg-slate-100" href="/voice-agents">
                    Voice Agents
                </Link>
                <Link className="rounded-md px-3 py-2 text-sm hover:bg-slate-100" href="/crm">
                    CRM
                </Link>
                <Link className="rounded-md px-3 py-2 text-sm hover:bg-slate-100" href="/settings">
                    Settings
                </Link>
            </nav>
        </aside>
    );
}
