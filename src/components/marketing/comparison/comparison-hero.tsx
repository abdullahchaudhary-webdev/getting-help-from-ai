"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
    ArrowRight,
    Sparkles,
    User,
    Bot,
    XCircle,
    CheckCircle2,
    Clock,
    Zap,
    MessageSquare,
    ShieldAlert,
    BarChart3
} from "lucide-react";
import { Button } from "@/components/ui/button";

// --- DATA ---

const HUMAN_ISSUES = [
    { text: "Missed calls during breaks", icon: Clock },
    { text: "Inconsistent tone & mood", icon: MessageSquare },
    { text: "Forgot to log details to CRM", icon: XCircle },
    { text: "Can only take 1 call at a time", icon: User },
    { text: "Unavailable after 5:00 PM", icon: ShieldAlert },
    { text: "High monthly salary costs", icon: BarChart3 },
    { text: "Sick days and holidays", icon: Clock },
    { text: "Requires training & onboarding", icon: User },
];

const AI_BENEFITS = [
    { text: "Instant 0.1s response time", icon: Zap },
    { text: "Perfectly consistent brand voice", icon: CheckCircle2 },
    { text: "Auto-syncs to CRM & Calendar", icon: Zap },
    { text: "Handles 10,000+ calls at once", icon: Bot },
    { text: "Active 24/7/365 nights & weekends", icon: Clock },
    { text: "Fraction of the cost of hiring", icon: BarChart3 },
    { text: "Never sick, never tired", icon: ShieldAlert },
    { text: "Instant knowledge updates", icon: Zap },
];

// --- COMPONENT: VERTICAL SCROLLING LIST ---
// This mimics the Lattice video animation
const InfiniteList = ({ items, tone }: { items: typeof HUMAN_ISSUES, tone: "rose" | "indigo" }) => {
    return (
        <div className="relative h-[320px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,white_20%,white_80%,transparent)]">
            {/* We duplicate the list to create a seamless loop */}
            <motion.div
                animate={{ y: [0, -500] }} // Adjust based on height of items
                transition={{
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 20, // Speed of scroll (slower is smoother)
                    ease: "linear",
                }}
                className="flex flex-col gap-4"
            >
                {[...items, ...items, ...items].map((item, i) => (
                    <div 
                        key={i} 
                        className={`flex items-center gap-4 rounded-2xl p-4 transition-all hover:scale-[1.02] hover:bg-white/60 hover:shadow-sm ${
                            tone === 'rose' ? 'bg-rose-50/40 text-rose-900' : 'bg-indigo-50/40 text-indigo-900'
                        }`}
                    >
                        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                            tone === 'rose' ? 'bg-rose-100 text-rose-600' : 'bg-indigo-100 text-indigo-600'
                        }`}>
                            <item.icon className="h-5 w-5" />
                        </div>
                        <span className="text-[15px] font-semibold tracking-tight opacity-80">{item.text}</span>
                    </div>
                ))}
            </motion.div>
        </div>
    );
};

export function ComparisonHero() {
    return (
        <section className="relative overflow-hidden bg-[#FAFAFA] py-24">
            
            {/* Background Gradients (Subtle Lattice Style) */}
            <div className="pointer-events-none absolute -top-[20%] left-0 h-[800px] w-[800px] rounded-full bg-rose-100/40 blur-[120px]" />
            <div className="pointer-events-none absolute -bottom-[20%] right-0 h-[800px] w-[800px] rounded-full bg-indigo-100/40 blur-[120px]" />

            <div className="container relative z-10 mx-auto px-6 max-w-7xl">

                {/* Header: Clean & Centered */}
                <div className="mx-auto mb-20 max-w-3xl text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-indigo-600 shadow-sm"
                    >
                        <Sparkles className="h-3 w-3" />
                        <span>The Modern Standard</span>
                    </motion.div>
                    
                    <h2 className="text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl md:text-7xl mb-6">
                        High performance <br/> starts with <span className="text-indigo-600">AI.</span>
                    </h2>
                    
                    <p className="mx-auto max-w-2xl text-lg font-medium text-slate-500">
                        Replace the limitations of traditional staffing with the infinite scalability of a neural receptionist.
                    </p>
                </div>

                {/* The Comparison Cards */}
                <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">

                    {/* --- LEFT CARD: HUMAN (Rose) --- */}
                    {/* Visual Reference: Pink Theme */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative overflow-hidden rounded-[40px] bg-white border border-rose-100 shadow-xl shadow-rose-100/50"
                    >
                        {/* Card Header */}
                        <div className="p-10 pb-0">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-3xl font-bold tracking-tight text-slate-900">Human Limits</h3>
                                <div className="rounded-full bg-rose-100 p-2">
                                    <div className="h-8 w-8 rounded-full bg-rose-500 flex items-center justify-center text-white">
                                        <User className="h-5 w-5" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Scrolling Animation */}
                        <div className="px-6 pb-12">
                            <InfiniteList items={HUMAN_ISSUES} tone="rose" />
                        </div>

                        {/* Bottom Decoration */}
                        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent pointer-events-none" />
                        
                        <div className="absolute bottom-6 left-10 right-10">
                            <p className="text-sm font-medium text-rose-400">
                                *Traditional staffing creates operational bottlenecks.
                            </p>
                        </div>
                    </motion.div>

                    {/* --- RIGHT CARD: AI (Indigo/Blue) --- */}
                    {/* Visual Reference: Blue/Purple Theme */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="relative overflow-hidden rounded-[40px] bg-indigo-600 text-white shadow-2xl shadow-indigo-200"
                    >
                         {/* Abstract background shape for the AI card */}
                         <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-indigo-500 blur-3xl opacity-50" />
                         <div className="absolute bottom-0 left-0 h-full w-full bg-gradient-to-b from-transparent to-indigo-900/50" />

                        {/* Card Header */}
                        <div className="relative z-10 p-10 pb-0">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-3xl font-bold tracking-tight text-white">AI Capabilities</h3>
                                <div className="rounded-full bg-indigo-500/50 p-2 backdrop-blur-sm border border-indigo-400/30">
                                    <div className="h-8 w-8 rounded-full bg-white flex items-center justify-center text-indigo-600">
                                        <Bot className="h-5 w-5" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Scrolling Animation (White text on blue) */}
                        <div className="relative z-10 px-6 pb-28">
                            <div className="relative h-[320px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,white_10%,white_90%,transparent)]">
                                <motion.div
                                    animate={{ y: [0, -500] }}
                                    transition={{
                                        repeat: Infinity,
                                        repeatType: "loop",
                                        duration: 20,
                                        ease: "linear",
                                    }}
                                    className="flex flex-col gap-4"
                                >
                                    {[...AI_BENEFITS, ...AI_BENEFITS, ...AI_BENEFITS].map((item, i) => (
                                        <div 
                                            key={i} 
                                            className="flex items-center gap-4 rounded-2xl bg-indigo-500/20 border border-indigo-400/20 p-4 backdrop-blur-md"
                                        >
                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-500 text-white shadow-inner">
                                                <item.icon className="h-5 w-5" />
                                            </div>
                                            <span className="text-[15px] font-medium tracking-tight text-indigo-50">{item.text}</span>
                                        </div>
                                    ))}
                                </motion.div>
                            </div>
                        </div>

                        {/* Bottom CTA Area - Matches the footer in the images */}
                        <div className="absolute bottom-0 left-0 right-0 z-20 bg-indigo-900/40 p-6 backdrop-blur-xl border-t border-indigo-500/30">
                            <Button
                                asChild
                                className="w-full h-12 rounded-2xl bg-white text-indigo-900 font-bold text-md hover:bg-indigo-50 hover:shadow-lg transition-all"
                            >
                                <Link href="/demo">
                                    Deploy AI Receptionist <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}