"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useMotionTemplate } from "framer-motion";
import {
    MessageCircle,
    Sparkles,
    Calendar,
    Check,
    Mic,
    Globe,
    Lock,
    Zap,
    ArrowRight,
    ShieldCheck,
    Activity,
    BrainCircuit
} from "lucide-react";
import { cn } from "@/lib/utils";

// --- PREMIUM ASSETS ---
const Icons = {
    Google: () => <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" /></svg>,
    Hubspot: () => <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#FF7A59"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" /><circle cx="12" cy="12" r="5" /></svg>,
    Slack: () => <svg viewBox="0 0 24 24" className="w-5 h-5" fill="white"><path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.52v-3.792h-.001z" fill="white" /></svg>,
    Stripe: () => <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#635BFF"><path d="M20 10V8h-4V4h-2v4h-4V4H8v4H4v2h4v4H4v2h4v4h2v-4h4v4h2v-4h4v-2h-4v-4h4z" fill="white" /></svg>,
    Twilio: () => <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#F22F46"><circle cx="12" cy="12" r="10" fill="#F22F46" /><circle cx="8" cy="12" r="2" fill="white" /><circle cx="16" cy="8" r="2" fill="white" /><circle cx="16" cy="16" r="2" fill="white" /><circle cx="8" cy="12" r="2" fill="white" /></svg>,
};

// --- WIDGETS ---

const ChatWidget = () => {
    const initialMsg = { id: 1, role: 'ai', text: 'Assalam-o-Alaikum! How can I assist you today?' };
    const [messages, setMessages] = useState([initialMsg]);
    const [isTyping, setIsTyping] = useState(false);
    const [isFading, setIsFading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let isActive = true;
        const sequence = async () => {
            if (!isActive) return;

            await new Promise(r => setTimeout(r, 2500));
            if (!isActive) return;
            setMessages(prev => [...prev, { id: Date.now(), role: 'user', text: 'Dr. Sahab available hain kal?' }]);

            await new Promise(r => setTimeout(r, 1200));
            setIsTyping(true);
            await new Promise(r => setTimeout(r, 2000));
            setIsTyping(false);
            if (!isActive) return;
            setMessages(prev => [...prev, { id: Date.now() + 1, role: 'ai', text: 'Jee bilkul, 3:00 PM ka slot free hai. Book kardun?' }]);

            await new Promise(r => setTimeout(r, 2500));
            if (!isActive) return;
            setMessages(prev => [...prev, { id: Date.now() + 2, role: 'user', text: 'Jee kar dain.' }]);

            await new Promise(r => setTimeout(r, 800));
            setIsTyping(true);
            await new Promise(r => setTimeout(r, 1500));
            setIsTyping(false);
            if (!isActive) return;
            setMessages(prev => [...prev, { id: Date.now() + 3, role: 'ai', text: 'Booked! Confirmation sent & synced to calendar.' }]);

            // Smooth fade before reset
            await new Promise(r => setTimeout(r, 4000));
            if (!isActive) return;
            setIsFading(true);
            await new Promise(r => setTimeout(r, 800));
            if (!isActive) return;
            setMessages([initialMsg]);
            setIsFading(false);

            await new Promise(r => setTimeout(r, 1500));
            if (isActive) sequence();
        };
        sequence();
        return () => { isActive = false; };
    }, []);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
        }
    }, [messages, isTyping]);

    return (
        <div className="relative h-full w-full flex flex-col justify-end p-4 overflow-hidden bg-zinc-950/40">
            <motion.div
                ref={scrollRef}
                animate={{ opacity: isFading ? 0 : 1 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="relative z-10 flex flex-col gap-2.5 flex-1 justify-end overflow-y-auto no-scrollbar pb-1"
            >
                <AnimatePresence mode="popLayout" initial={false}>
                    {messages.map((m) => (
                        <motion.div
                            layout
                            key={m.id}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4, transition: { duration: 0.15 } }}
                            transition={{ type: "spring", stiffness: 300, damping: 28 }}
                            className={cn(
                                "max-w-[85%] px-3.5 py-2 rounded-2xl text-[12px] font-medium backdrop-blur-md border",
                                m.role === 'user' ? "self-end bg-blue-600 border-blue-400 text-white rounded-br-sm shadow-xl" : "self-start bg-zinc-800 border-white/10 text-zinc-100 rounded-bl-sm shadow-lg"
                            )}
                        >
                            {m.text}
                        </motion.div>
                    ))}
                    {isTyping && (
                        <motion.div layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="self-start bg-zinc-800 border border-white/10 px-4 py-2 rounded-2xl flex gap-1.5 items-center">
                            {[0, 0.15, 0.3].map((d) => (
                                <motion.span key={d} animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 0.8, delay: d, ease: "easeInOut" }} className="w-1.5 h-1.5 bg-zinc-400 rounded-full" />
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
};

const SolarEcosystem = () => {
    const integrations = [
        { Icon: Icons.Google, size: 80, duration: 18 },
        { Icon: Icons.Slack, size: 130, duration: 24 },
        { Icon: Icons.Hubspot, size: 180, duration: 20 },
        { Icon: Icons.Stripe, size: 225, duration: 28 },
    ];

    return (
        <div className="relative h-full w-full flex items-center justify-center bg-zinc-950 overflow-hidden">
            <motion.div
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", repeatType: "loop" }}
                className="relative z-20 h-12 w-12 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center shadow-2xl overflow-hidden"
            >
                <div className="absolute inset-0 bg-blue-600/10 animate-pulse" />
                <BrainCircuit className="h-5 w-5 text-blue-500 relative z-10" />
            </motion.div>
            {integrations.map((item, i) => (
                <React.Fragment key={i}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
                        className="absolute rounded-full border border-white/5"
                        style={{ width: item.size, height: item.size }}
                    />
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: item.duration, repeat: Infinity, ease: "linear" }}
                        className="absolute"
                        style={{ width: item.size, height: item.size }}
                    >
                        <motion.div
                            animate={{ rotate: -360 }}
                            transition={{ duration: item.duration, repeat: Infinity, ease: "linear" }}
                            className="h-8 w-8 bg-zinc-900 border border-white/10 rounded-lg flex items-center justify-center shadow-xl backdrop-blur-md p-1.5"
                        >
                            <item.Icon />
                        </motion.div>
                    </motion.div>
                </React.Fragment>
            ))}
        </div>
    );
};

const BOOKINGS = [
    { name: "Dr. Ahmed — Checkup", time: "Tomorrow • 3:00 PM" },
    { name: "Fatima — Follow-up", time: "Wed • 11:00 AM" },
    { name: "Ali Khan — Consultation", time: "Thu • 2:30 PM" },
    { name: "Sara — Lab Review", time: "Fri • 10:00 AM" },
];

const BookingWidget = () => {
    const [visibleIdx, setVisibleIdx] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setVisibleIdx(prev => (prev + 1) % BOOKINGS.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const current = BOOKINGS[visibleIdx];
    const next = BOOKINGS[(visibleIdx + 1) % BOOKINGS.length];

    return (
        <div className="h-full w-full flex flex-col justify-center p-4 gap-3 bg-zinc-950 overflow-hidden">
            <AnimatePresence mode="wait">
                <motion.div
                    key={current.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="flex items-center gap-3 p-3 rounded-2xl bg-zinc-900 border border-white/5 shadow-xl"
                >
                    <div className="h-8 w-8 shrink-0 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg">
                        <Check className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                        <p className="text-[12px] font-bold text-white truncate">{current.name}</p>
                        <p className="text-[10px] text-zinc-500">{current.time}</p>
                    </div>
                </motion.div>
            </AnimatePresence>
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-zinc-900/50 border border-white/[0.03] opacity-40">
                <div className="h-8 w-8 shrink-0 rounded-xl bg-zinc-800 flex items-center justify-center text-zinc-600">
                    <Calendar className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                    <p className="text-[12px] font-medium text-zinc-500 truncate">{next.name}</p>
                    <p className="text-[10px] text-zinc-600">{next.time}</p>
                </div>
            </div>
        </div>
    );
};

// --- MAIN CARD COMPONENTS ---

function FeatureCard({
    children,
    className,
    title,
    subtitle,
    icon: Icon,
}: {
    children: React.ReactNode;
    className?: string;
    title: string;
    subtitle: string;
    icon: React.ElementType;
}) {
    const divRef = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const springX = useSpring(x, { stiffness: 150, damping: 20 });
    const springY = useSpring(y, { stiffness: 150, damping: 20 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!divRef.current) return;
        const rect = divRef.current.getBoundingClientRect();
        x.set(e.clientX - rect.left);
        y.set(e.clientY - rect.top);
    };

    const spotlight = useMotionTemplate`radial-gradient(400px circle at ${springX}px ${springY}px, rgba(59, 130, 246, 0.12), transparent 40%)`;

    return (
        <motion.div
            ref={divRef}
            onMouseMove={handleMouseMove}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
                "group relative flex flex-col overflow-hidden rounded-[2.5rem] bg-zinc-900 border border-white/5 shadow-2xl h-[450px]",
                className
            )}
        >
            <motion.div className="absolute inset-0 bg-zinc-950 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ background: spotlight }} />
            <div className="relative z-10 flex flex-col p-8 pb-4">
                <div className="flex items-center justify-between mb-4">
                    <motion.div
                        whileHover={{ scale: 1.08, rotate: 3 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-800 border border-white/5 text-zinc-400 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-500 transition-all duration-500"
                    >
                        <Icon className="h-6 w-6" />
                    </motion.div>
                    <ArrowRight className="h-4 w-4 text-zinc-700 group-hover:text-white group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="text-2xl font-extrabold text-white tracking-tighter leading-[1.05] sm:text-3xl">{title}</h3>
                <p className="mt-3 text-sm text-zinc-400 leading-relaxed max-w-[90%]">{subtitle}</p>
            </div>
            <div className="relative z-10 flex-1 px-5 pb-5 pt-2">
                <div className="h-full w-full rounded-3xl border border-white/5 overflow-hidden shadow-inner bg-black/20 group-hover:border-white/10 transition-colors">
                    {children}
                </div>
            </div>
        </motion.div>
    );
}

export function FeaturesBentoGrid() {
    return (
        <section id="features" className="relative bg-black py-32 px-6 md:px-8 overflow-hidden">
            <div className="absolute top-0 left-1/4 w-1/2 h-1/2 bg-blue-600/10 blur-[120px] rounded-full pointer-events-none animate-pulse" />

            <div className="relative z-10 mx-auto max-w-7xl">
                <div className="mb-24 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-400 text-sm font-medium mb-6"
                    >
                        <Sparkles className="h-3 w-3 animate-spin-slow" /> Voice AI Features
                    </motion.div>
                    <motion.h2 initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.05 }} className="text-4xl font-extrabold text-white tracking-tighter leading-[1.05] sm:text-5xl lg:text-6xl xl:text-7xl">
                        Your AI receptionist <br /> <span className="text-zinc-600">never sleeps.</span>
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-6 gap-8">
                    <FeatureCard
                        className="md:col-span-4"
                        title="Voice Receptionist"
                        subtitle="Handles calls in Urdu & English with human-like understanding and context memory."
                        icon={MessageCircle}
                    >
                        <ChatWidget />
                    </FeatureCard>

                    <FeatureCard
                        className="md:col-span-2"
                        title="Call Sentiment"
                        subtitle="Detects caller mood & intent in real-time."
                        icon={Activity}
                    >
                        <div className="h-full w-full flex flex-col items-center justify-center bg-zinc-950 p-4">
                            <div className="flex items-center gap-1 h-14">
                                {[...Array(8)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        className="w-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.3)]"
                                        animate={{ height: [8, 32, 12, 26, 8] }}
                                        transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.12, ease: "easeInOut", repeatType: "loop" }}
                                    />
                                ))}
                            </div>
                            <motion.div
                                animate={{ opacity: [0.5, 1, 0.5] }}
                                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", repeatType: "loop" }}
                                className="mt-4 flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-white/5"
                            >
                                <Mic className="h-3 w-3 text-emerald-500" />
                                <span className="text-[10px] font-bold text-white uppercase tracking-widest">Analyzing call...</span>
                            </motion.div>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        className="md:col-span-2"
                        title="CRM & Tools"
                        subtitle="Syncs with your existing stack after every call."
                        icon={Globe}
                    >
                        <SolarEcosystem />
                    </FeatureCard>

                    <FeatureCard
                        className="md:col-span-2"
                        title="Smart Booking"
                        subtitle="Books appointments directly during the call."
                        icon={Calendar}
                    >
                        <BookingWidget />
                    </FeatureCard>

                    <FeatureCard
                        className="md:col-span-2"
                        title="Call Encryption"
                        subtitle="Every call is end-to-end encrypted."
                        icon={ShieldCheck}
                    >
                        <div className="h-full w-full flex flex-col items-center justify-center bg-zinc-950 p-4 text-center overflow-hidden">
                            <div className="relative mb-3">
                                <motion.div
                                    animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.25, 0.1] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", repeatType: "loop" }}
                                    className="absolute -inset-4 bg-emerald-500 rounded-full blur-xl"
                                />
                                <motion.div
                                    animate={{ y: [0, -4, 0] }}
                                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", repeatType: "loop" }}
                                >
                                    <Lock className="h-10 w-10 text-emerald-500 relative z-10" />
                                </motion.div>
                            </div>
                            <p className="text-[11px] font-bold text-white uppercase tracking-widest">Call Encrypted</p>
                        </div>
                    </FeatureCard>
                </div>
            </div>
        </section>
    );
}