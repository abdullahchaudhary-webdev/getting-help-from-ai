"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, PlayCircle, Zap, MessageSquare, Calendar, BarChart3, Users, Phone, Mic } from "lucide-react";
import { useEffect, useState, useRef } from "react";

// --- Previous Helper Components (FlipWords, Logos) remain same ---
const TRUSTED_LOGOS = ["Stripe", "Notion", "HubSpot", "Linear", "Vercel", "Ramp", "Twilio"];

function FlipWords({ words }: { words: string[] }) {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = window.setInterval(() => {
            setIndex((prev) => (prev + 1) % words.length);
        }, 1800);
        return () => window.clearInterval(interval);
    }, [words.length]);

    return (
        <span className="relative inline-flex h-[1.1em] min-w-[8ch] items-center overflow-hidden align-bottom">
            <AnimatePresence mode="wait">
                <motion.span
                    key={words[index]}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-0 top-0 bg-linear-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent"
                >
                    {words[index]}
                </motion.span>
            </AnimatePresence>
        </span>
    );
}

// --- NEW: Moving Particle Component (The "Data" flowing on lines) ---
const BeamParticle = ({ delay, path, duration = 3 }: any) => (
    <motion.div
        className="absolute h-2 w-2 rounded-full bg-linear-to-r from-violet-400 to-pink-400 shadow-[0_0_10px_rgba(167,139,250,0.8)] z-20"
        style={{ offsetPath: `path('${path}')` }}
        animate={{ offsetDistance: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
        transition={{ duration: duration, repeat: Infinity, ease: "linear", delay: delay, repeatDelay: 1 }}
    />
);

export function Hero() {
    // 3D Tilt State
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - left - width / 2) / 25; // Sensitivity
        const y = (e.clientY - top - height / 2) / 25;
        setMousePosition({ x, y });
    };

    // Paths for data flow (SVG path strings)
    // 1. Input (Top Left) -> Center
    const pathInputToCore = "M 60 60 Q 140 100 190 190";
    // 2. Center -> Output (Bottom Right)
    const pathCoreToOutput = "M 210 210 Q 280 300 340 340";
    // 3. Center -> CRM (Bottom Left)
    const pathCoreToCRM = "M 190 210 Q 120 300 80 340";

    return (
        <section className="relative overflow-hidden bg-white">
            {/* Background Grid */}
            <div
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]"
                style={{
                    maskImage: "radial-gradient(ellipse_at_center, black 56%, transparent 100%)",
                    WebkitMaskImage: "radial-gradient(ellipse_at_center, black 56%, transparent 100%)",
                }}
            />

            <div className="relative z-10 mx-auto max-w-7xl px-6 pb-12 pt-24 md:pt-28 lg:px-8">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">

                    {/* Left Content (Same as before) */}
                    <div className="text-center lg:text-left">
                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45 }}
                            className="mb-10 inline-flex rounded-full border border-violet-100 bg-violet-50/50 px-4 py-1.5 text-sm font-medium text-violet-700 shadow-sm mt-4 backdrop-blur-sm"
                        >
                            <span className="mr-2 flex h-2 w-2 relative">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
                            </span>
                            New: Vapi 2.0 Engine ⚡
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.05 }}
                            className="mb-6 text-4xl font-extrabold leading-[1.05] tracking-tighter text-slate-900 sm:text-5xl lg:text-6xl xl:text-7xl"
                        >
                            Enterprise Voice AI that drives <FlipWords words={["Revenue", "Growth", "Scale"]} />
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-600 sm:text-xl lg:mx-0"
                        >
                            Automate inbound and outbound conversations with human-like latency. Qualify leads, book meetings, and update your CRM instantly.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.15 }}
                            className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:items-start"
                        >
                            <Link href="/register" className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-8 font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-xl hover:shadow-slate-900/20 sm:w-auto">
                                Start Free Trial
                                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                            </Link>
                            <Link href="/demo" className="inline-flex h-12 w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-8 font-medium text-slate-900 transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-lg hover:shadow-slate-200/50 sm:w-auto">
                                <PlayCircle className="mr-2 h-4 w-4 text-slate-500" />
                                View Demo
                            </Link>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45, delay: 0.2 }}
                            className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-500 lg:justify-start"
                        >
                            <span className="inline-flex items-center gap-2">
                                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                                SOC2 Type II Certified
                            </span>
                            <span className="inline-flex items-center gap-2">
                                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                                99.99% Uptime SLA
                            </span>
                        </motion.div>
                    </div>

                    {/* --- RIGHT VISUAL COLUMN (IMPROVED) --- */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative w-full max-w-137.5 mx-auto lg:mx-0 perspective-1000"
                        onMouseMove={handleMouseMove}
                        onMouseLeave={() => setMousePosition({ x: 0, y: 0 })}
                    >
                        {/* Dynamic Background Glows */}
                        <motion.div
                            className="absolute -left-20 -top-20 h-100 w-100 rounded-full bg-violet-400/20 blur-[100px] mix-blend-multiply"
                            animate={{ x: [0, 20, 0], y: [0, 20, 0] }}
                            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                        />
                        <motion.div
                            className="absolute -right-20 -bottom-20 h-100 w-100 rounded-full bg-pink-400/20 blur-[100px] mix-blend-multiply"
                            animate={{ x: [0, -20, 0], y: [0, -20, 0] }}
                            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        />

                        {/* Main Glass Dashboard with 3D Tilt */}
                        <motion.div
                            className="relative overflow-hidden rounded-2xl border border-white/60 bg-white/40 shadow-2xl backdrop-blur-xl ring-1 ring-slate-900/5 h-112.5"
                            style={{
                                rotateX: -mousePosition.y,
                                rotateY: mousePosition.x,
                                transition: "transform 0.1s ease-out"
                            }}
                        >
                            {/* SVG Layer for Connecting Lines & Particles */}
                            <svg className="absolute inset-0 h-full w-full pointer-events-none z-0">
                                <defs>
                                    <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.2" />
                                        <stop offset="100%" stopColor="#ec4899" stopOpacity="0.2" />
                                    </linearGradient>
                                </defs>

                                {/* Path 1: Input -> Core */}
                                <path d={pathInputToCore} stroke="url(#lineGrad)" strokeWidth="2" fill="none" strokeDasharray="4 4" />
                                {/* Path 2: Core -> Output */}
                                <path d={pathCoreToOutput} stroke="url(#lineGrad)" strokeWidth="2" fill="none" strokeDasharray="4 4" />
                                {/* Path 3: Core -> CRM */}
                                <path d={pathCoreToCRM} stroke="url(#lineGrad)" strokeWidth="2" fill="none" strokeDasharray="4 4" />
                            </svg>

                            {/* Particles moving along paths */}
                            <div className="absolute inset-0 pointer-events-none z-10">
                                <BeamParticle delay={0} path={pathInputToCore} duration={2.5} />
                                <BeamParticle delay={1.2} path={pathInputToCore} duration={2.5} />

                                <BeamParticle delay={1.5} path={pathCoreToOutput} duration={2} />
                                <BeamParticle delay={1.8} path={pathCoreToCRM} duration={2} />
                            </div>

                            {/* --- FLOATING COMPONENTS --- */}
                            <div className="relative h-full w-full p-6">

                                {/* 1. TOP LEFT: INPUT (Voice Call) */}
                                <motion.div
                                    className="absolute left-6 top-10 md:left-12 md:top-14 z-20"
                                    animate={{ y: [0, -6, 0] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                >
                                    <div className="flex flex-col gap-2 rounded-xl border border-white/80 bg-white/90 p-4 shadow-lg backdrop-blur-md w-48">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600">
                                                    <Phone className="h-4 w-4" />
                                                </div>
                                                <span className="text-xs font-bold text-slate-700">Incoming Call</span>
                                            </div>
                                            <span className="flex h-2 w-2 relative">
                                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                            </span>
                                        </div>
                                        {/* Audio Waveform Animation */}
                                        <div className="flex items-center justify-center gap-1 h-8 mt-1">
                                            {[1, 2, 3, 4, 5, 4, 3, 2, 1].map((i, index) => (
                                                <motion.div
                                                    key={`wave-${index}-${i}`}
                                                    className="w-1 rounded-full bg-violet-500"
                                                    animate={{ height: [8, 24, 8] }}
                                                    transition={{
                                                        duration: 0.8,
                                                        repeat: Infinity,
                                                        delay: i * 0.05,
                                                        ease: "easeInOut"
                                                    }}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>

                                {/* 2. CENTER: THE CORE (Processing) */}
                                <div className="absolute inset-0 flex items-center justify-center z-10">
                                    <div className="relative flex h-28 w-28 items-center justify-center">
                                        {/* Multiple Ripples */}
                                        <motion.div
                                            className="absolute inset-0 rounded-full bg-violet-500/10"
                                            animate={{ scale: [1, 2.5], opacity: [0.5, 0] }}
                                            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                                        />
                                        <motion.div
                                            className="absolute inset-0 rounded-full bg-pink-500/10"
                                            animate={{ scale: [1, 2], opacity: [0.5, 0] }}
                                            transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
                                        />

                                        {/* The Core Orb */}
                                        <motion.div
                                            className="relative z-20 flex h-20 w-20 items-center justify-center rounded-full bg-linear-to-br from-slate-900 to-slate-800 shadow-[0_0_40px_rgba(139,92,246,0.3)] border border-slate-700"
                                            whileHover={{ scale: 1.1 }}
                                        >
                                            <Zap className="h-8 w-8 text-violet-400 drop-shadow-[0_0_8px_rgba(167,139,250,0.8)]" />
                                        </motion.div>
                                    </div>
                                </div>

                                {/* 3. TOP RIGHT: ANALYSIS (Context) */}
                                <motion.div
                                    className="absolute right-6 top-20 md:right-10 md:top-24 z-10"
                                    animate={{ y: [0, 8, 0] }}
                                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                >
                                    <div className="rounded-lg border border-white/60 bg-white/60 p-3 shadow-sm backdrop-blur-sm">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Mic className="h-3 w-3 text-slate-400" />
                                            <div className="h-1.5 w-16 rounded-full bg-slate-200" />
                                        </div>
                                        <div className="space-y-1">
                                            <motion.div className="h-1.5 w-24 rounded-full bg-violet-200" animate={{ width: ["0%", "100%", "0%"] }} transition={{ duration: 3, repeat: Infinity }} />
                                            <div className="h-1.5 w-20 rounded-full bg-slate-100" />
                                        </div>
                                    </div>
                                </motion.div>

                                {/* 4. BOTTOM RIGHT: OUTPUT (Calendar) */}
                                <motion.div
                                    className="absolute bottom-12 right-6 md:bottom-16 md:right-16 z-20"
                                    animate={{ y: [0, -5, 0] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                                >
                                    <div className="flex items-center gap-3 rounded-xl border border-white/80 bg-white/95 px-4 py-3 shadow-[0_8px_30px_rgb(0,0,0,0.06)] backdrop-blur-md">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-pink-50 text-pink-600">
                                            <Calendar className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <p className="text-xs font-bold text-slate-800">Meeting Booked</p>
                                                <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                                            </div>
                                            <p className="text-[10px] text-slate-500">Google Calendar • 10m ago</p>
                                        </div>
                                    </div>
                                </motion.div>

                                {/* 5. BOTTOM LEFT: OUTPUT (CRM) */}
                                <motion.div
                                    className="absolute bottom-20 left-6 md:bottom-28 md:left-12 z-20"
                                    animate={{ y: [0, 6, 0] }}
                                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
                                >
                                    <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900 px-4 py-2.5 shadow-xl text-white">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400">
                                            <BarChart3 className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-slate-100">CRM Updated</p>
                                            <p className="text-[10px] text-slate-400">HubSpot • Lead Qualified</p>
                                        </div>
                                    </div>
                                </motion.div>

                            </div>
                        </motion.div>
                    </motion.div>
                </div>
                {/* Footer Logos (Same as before) */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.25 }}
                    className="mt-16 border-t border-slate-200/60 pt-8"
                >
                    <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Trusted by market leaders</p>
                    <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                        {TRUSTED_LOGOS.map((logo) => (
                            <span
                                key={logo}
                                className="cursor-pointer text-sm font-bold uppercase tracking-widest text-slate-400 transition-colors hover:text-slate-800"
                            >
                                {logo}
                            </span>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}