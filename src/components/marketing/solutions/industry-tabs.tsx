"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck2, CarFront, HeartPulse, Home, MessageCircle, ShieldCheck, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";

type IndustryKey = "real-estate" | "healthcare" | "automotive";

type IndustryConfig = {
    key: IndustryKey;
    tab: string;
    headline: string;
    bullets: string[];
};

const INDUSTRIES: IndustryConfig[] = [
    {
        key: "real-estate",
        tab: "Real Estate",
        headline: "Never miss a property inquiry.",
        bullets: ["Qualifies buyers vs renters instantly.", "Schedules viewings in Google Calendar."],
    },
    {
        key: "healthcare",
        tab: "Healthcare",
        headline: "Empathy at scale for patients.",
        bullets: ["HIPAA compliant patient intake.", "Urgent vs Routine triage."],
    },
    {
        key: "automotive",
        tab: "Automotive",
        headline: "Fill your service bays automatically.",
        bullets: ["Handles oil change & repair bookings.", "Send WhatsApp reminders."],
    },
];

function RealEstateVisual() {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Property Listing</p>
                    <h4 className="mt-2 text-lg font-semibold text-slate-900">DHA Phase 6 · 3 Bedroom</h4>
                    <p className="mt-1 text-sm text-slate-500">PKR 2.8 Lac / month</p>
                </div>
                <div className="rounded-full bg-slate-100 p-2 text-slate-600">
                    <Home className="h-4 w-4" />
                </div>
            </div>

            <div className="mt-5 space-y-3">
                <div className="max-w-[82%] rounded-2xl rounded-bl-md bg-slate-100 px-3 py-2 text-sm text-slate-700">
                    Is this still available for a family move-in next month?
                </div>
                <motion.div
                    className="ml-auto max-w-[90%] rounded-2xl rounded-br-md bg-slate-900 px-3 py-2 text-sm text-white"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.2 }}
                >
                    Yes, the 3-bedroom in DHA Phase 6 is available. Want a tour?
                </motion.div>
            </div>
        </div>
    );
}

function HealthcareVisual() {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Doctor&apos;s Schedule</p>
                    <h4 className="mt-2 text-lg font-semibold text-slate-900">Dr. Ayesha Khan</h4>
                    <p className="mt-1 text-sm text-slate-500">Internal Medicine</p>
                </div>
                <div className="rounded-full bg-rose-50 p-2 text-rose-600">
                    <HeartPulse className="h-4 w-4" />
                </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-600">9:00 AM · Checkup</div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-600">10:30 AM · Follow-up</div>
                <motion.div
                    className="col-span-2 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-emerald-700"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35, delay: 0.2 }}
                >
                    <span>2:15 PM · New Intake</span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide">
                        <CalendarCheck2 className="h-3.5 w-3.5" />
                        Auto-booked
                    </span>
                </motion.div>
            </div>
        </div>
    );
}

function AutomotiveVisual() {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Service Dashboard</p>
                    <h4 className="mt-2 text-lg font-semibold text-slate-900">Bay Allocation</h4>
                    <p className="mt-1 text-sm text-slate-500">Live booking feed</p>
                </div>
                <div className="rounded-full bg-blue-50 p-2 text-blue-600">
                    <CarFront className="h-4 w-4" />
                </div>
            </div>

            <div className="mt-5 space-y-3 text-sm">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <p className="font-medium text-slate-900">Car: Honda Civic</p>
                    <p className="mt-1 text-slate-600">Service: Oil Change + Brake Check</p>
                </div>
                <motion.div
                    className="flex items-center justify-between rounded-xl border border-violet-200 bg-violet-50 px-3 py-2 text-violet-700"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.2 }}
                >
                    <span>Status: Booked for Tuesday</span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide">
                        <Wrench className="h-3.5 w-3.5" />
                        Confirmed
                    </span>
                </motion.div>
                <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp reminder queued
                </div>
            </div>
        </div>
    );
}

function IndustryVisual({ industry }: { industry: IndustryKey }) {
    if (industry === "healthcare") return <HealthcareVisual />;
    if (industry === "automotive") return <AutomotiveVisual />;
    return <RealEstateVisual />;
}

export function IndustryTabs() {
    const [activeIndustry, setActiveIndustry] = useState<IndustryKey>("real-estate");
    const activeConfig = INDUSTRIES.find((item) => item.key === activeIndustry) ?? INDUSTRIES[0];

    return (
        <section className="bg-white py-20 lg:py-28">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-3xl text-center">
                    <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-purple">Industry Solutions</p>
                    <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                        One AI engine. Different industry brains.
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                        Superior AI adapts its workflow to match how each business handles conversations, routing, and outcomes.
                    </p>
                </div>

                <div className="mt-10 flex justify-center">
                    <div className="inline-flex rounded-full bg-slate-100 p-1.5">
                        {INDUSTRIES.map((industry) => {
                            const isActive = industry.key === activeIndustry;

                            return (
                                <button
                                    key={industry.key}
                                    type="button"
                                    onClick={() => setActiveIndustry(industry.key)}
                                    className={cn(
                                        "rounded-full px-5 py-2 text-sm font-medium text-slate-600 transition-all duration-200",
                                        isActive && "bg-white text-slate-900 shadow-sm",
                                    )}
                                >
                                    {industry.tab}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-8">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeIndustry}
                            className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.24, ease: "easeOut" }}
                        >
                            <motion.div
                                initial={{ opacity: 0, x: -28 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -24 }}
                                transition={{ duration: 0.35, ease: "easeOut" }}
                                className="flex flex-col justify-center"
                            >
                                <h3 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{activeConfig.headline}</h3>
                                <ul className="mt-5 space-y-3">
                                    {activeConfig.bullets.map((bullet) => (
                                        <li key={bullet} className="flex items-start gap-3 text-slate-600">
                                            <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-white text-brand-purple shadow-sm">
                                                <ShieldCheck className="h-3.5 w-3.5" />
                                            </span>
                                            <span className="text-base leading-relaxed">{bullet}</span>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 34 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 28 }}
                                transition={{ duration: 0.38, ease: "easeOut" }}
                                className="flex items-center"
                            >
                                <div className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-8">
                                    <IndustryVisual industry={activeIndustry} />
                                </div>
                            </motion.div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
