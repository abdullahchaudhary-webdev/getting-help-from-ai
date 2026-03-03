"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
    Sparkles,
    PhoneCall,
    PhoneOff,
    Mic,
    MicOff,
    Volume2,
    Clock,
    Zap,
    CheckCircle2,
    BarChart3,
    Bot,
    User,
    RefreshCcw,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type TranscriptLine = {
    speaker: "ai" | "caller";
    text: string;
    time: string;
};

const TRANSCRIPT: TranscriptLine[] = [
    {
        speaker: "ai",
        text: "Good afternoon! You've reached Horizon Dental. I'm your AI receptionist. How can I help you today?",
        time: "2:04:12 PM",
    },
    {
        speaker: "caller",
        text: "Hi, I'd like to book an appointment for a teeth cleaning.",
        time: "2:04:18 PM",
    },
    {
        speaker: "ai",
        text: "Absolutely! I can get that set up for you right now. Do you have a preferred day or time that works best?",
        time: "2:04:19 PM",
    },
    {
        speaker: "caller",
        text: "Maybe Thursday afternoon if possible.",
        time: "2:04:26 PM",
    },
    {
        speaker: "ai",
        text: "Thursday at 3:00 PM is available. Shall I go ahead and book that slot under your name?",
        time: "2:04:27 PM",
    },
    {
        speaker: "caller",
        text: "Yes, please. That works perfectly.",
        time: "2:04:33 PM",
    },
    {
        speaker: "ai",
        text: "Done! You're all set for Thursday at 3:00 PM. A confirmation will be sent to your phone. Is there anything else I can help you with?",
        time: "2:04:34 PM",
    },
];

const WAVEFORM_BARS = 28;

/* ── animated waveform ── */
function Waveform({ active, color = "violet" }: { active: boolean; color?: string }) {
    return (
        <div className="flex h-10 items-center gap-0.75">
            {Array.from({ length: WAVEFORM_BARS }).map((_, i) => (
                <motion.div
                    key={i}
                    className={cn("w-0.75 rounded-full", `bg-${color}-400`)}
                    animate={
                        active
                            ? {
                                height: [
                                    `${8 + Math.random() * 22}px`,
                                    `${12 + Math.random() * 28}px`,
                                    `${6 + Math.random() * 18}px`,
                                ],
                            }
                            : { height: "4px" }
                    }
                    transition={
                        active
                            ? {
                                duration: 0.4 + Math.random() * 0.4,
                                repeat: Infinity,
                                repeatType: "mirror",
                                ease: "easeInOut",
                                delay: i * 0.03,
                            }
                            : { duration: 0.3 }
                    }
                />
            ))}
        </div>
    );
}

/* ── call timer ── */
function CallTimer({ running }: { running: boolean }) {
    const [secs, setSecs] = useState(0);
    const ref = useRef<ReturnType<typeof setInterval> | null>(null);

    useEffect(() => {
        if (running) {
            ref.current = setInterval(() => setSecs((s) => s + 1), 1000);
        } else {
            if (ref.current) clearInterval(ref.current);
            setSecs(0);
        }
        return () => { if (ref.current) clearInterval(ref.current); };
    }, [running]);

    const mm = String(Math.floor(secs / 60)).padStart(2, "0");
    const ss = String(secs % 60).padStart(2, "0");
    return <span className="font-mono text-xs font-semibold text-emerald-600">{mm}:{ss}</span>;
}

export function VoiceLab() {
    const [phase, setPhase] = useState<"idle" | "calling" | "active" | "done">("idle");
    const [visibleLines, setVisibleLines] = useState(0);
    const [muted, setMuted] = useState(false);
    const transcriptRef = useRef<HTMLDivElement>(null);

    /* advance transcript line-by-line while call is active */
    useEffect(() => {
        if (phase !== "active") return;
        if (visibleLines >= TRANSCRIPT.length) {
            const t = setTimeout(() => setPhase("done"), 1400);
            return () => clearTimeout(t);
        }
        const delay = visibleLines === 0 ? 500 : TRANSCRIPT[visibleLines - 1].speaker === "caller" ? 900 : 1400;
        const t = setTimeout(() => setVisibleLines((p) => p + 1), delay);
        return () => clearTimeout(t);
    }, [phase, visibleLines]);

    /* auto-scroll transcript */
    useEffect(() => {
        if (transcriptRef.current) {
            transcriptRef.current.scrollTop = transcriptRef.current.scrollHeight;
        }
    }, [visibleLines]);

    /* simulate ringing then connect */
    const startCall = () => {
        setPhase("calling");
        setVisibleLines(0);
        const t = setTimeout(() => setPhase("active"), 1600);
        return () => clearTimeout(t);
    };

    const reset = () => {
        setPhase("idle");
        setVisibleLines(0);
        setMuted(false);
    };

    const isLive = phase === "active";
    const lastSpeaker = visibleLines > 0 ? TRANSCRIPT[visibleLines - 1].speaker : null;

    return (
        <section className="relative overflow-hidden bg-white py-20 sm:py-24">
            {/* bg texture */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-[0.022]"
                style={{
                    backgroundImage:
                        "linear-gradient(#94a3b8 1px, transparent 1px), linear-gradient(to right, #94a3b8 1px, transparent 1px)",
                    backgroundSize: "44px 44px",
                }}
            />
            {/* glow orbs */}
            <div className="pointer-events-none absolute -top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-200/30 blur-3xl" />
            <div className="pointer-events-none absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-cyan-200/25 blur-3xl" />

            <div className="container relative z-10 mx-auto px-6">

                {/* ── header ── */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="mx-auto mb-12 max-w-2xl text-center"
                >
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-600 shadow-sm">
                        <Sparkles className="h-3.5 w-3.5 text-violet-500" />
                        Interactive Demo
                    </div>
                    <h2 className="mb-4 text-3xl font-extrabold leading-[1.1] tracking-tighter text-slate-900 sm:text-4xl lg:text-5xl">
                        Watch the AI handle a{" "}
                        <span className="text-violet-600">real call</span> live
                    </h2>
                    <p className="text-sm leading-relaxed text-slate-500 sm:text-base">
                        Press "Start Call" below. The AI picks up instantly, qualifies the caller, and books
                        the appointment — all without a single human on duty.
                    </p>
                </motion.div>

                {/* ── demo shell ── */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="mx-auto max-w-5xl"
                >
                    {/* window chrome */}
                    <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-[0_32px_80px_-24px_rgba(15,23,42,0.18)]">

                        {/* title bar */}
                        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3">
                            <div className="flex items-center gap-2">
                                <div className="h-3 w-3 rounded-full bg-red-400" />
                                <div className="h-3 w-3 rounded-full bg-amber-400" />
                                <div className="h-3 w-3 rounded-full bg-emerald-400" />
                            </div>
                            <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold text-slate-500">
                                <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                                superior-ai.app / demo / live-call
                            </div>
                            <div className="flex items-center gap-1.5">
                                {phase === "active" && (
                                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600">
                                        <span className="relative flex h-2 w-2">
                                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                                            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                                        </span>
                                        Live
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* main grid */}
                        <div className="grid bg-white lg:grid-cols-[1fr_340px]">

                            {/* left: call panel */}
                            <div className="flex flex-col border-r border-slate-100 p-6">

                                {/* caller card */}
                                <div className="mb-5 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200 text-slate-600">
                                            <User className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-900">Incoming Caller</p>
                                            <p className="text-[11px] text-slate-400">+1 (555) 847-2091 · Prospect</p>
                                        </div>
                                    </div>
                                    <div
                                        className={cn(
                                            "rounded-full border px-2.5 py-1 text-[10px] font-semibold",
                                            phase === "idle"
                                                ? "border-slate-200 bg-slate-100 text-slate-500"
                                                : phase === "calling"
                                                    ? "border-amber-200 bg-amber-50 text-amber-700"
                                                    : phase === "active"
                                                        ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                                                        : "border-slate-200 bg-slate-50 text-slate-500"
                                        )}
                                    >
                                        {phase === "idle"
                                            ? "Waiting"
                                            : phase === "calling"
                                                ? "Ringing…"
                                                : phase === "active"
                                                    ? "Connected"
                                                    : "Call Ended"}
                                    </div>
                                </div>

                                {/* ai avatar + waveform */}
                                <div className="relative mb-5 flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 py-7">
                                    {/* AI orb */}
                                    <div className="relative mb-4">
                                        {phase === "active" && [0, 1, 2].map((r) => (
                                            <motion.div
                                                key={r}
                                                className="absolute inset-0 rounded-full border border-violet-300/50"
                                                animate={{ scale: [1, 1.5 + r * 0.35, 1], opacity: [0.5, 0, 0.5] }}
                                                transition={{ duration: 2, repeat: Infinity, delay: r * 0.5, ease: "easeOut" }}
                                            />
                                        ))}
                                        <div
                                            className={cn(
                                                "relative flex h-16 w-16 items-center justify-center rounded-full shadow-lg transition-all duration-500",
                                                isLive
                                                    ? "bg-linear-to-br from-violet-500 to-indigo-600 shadow-violet-200"
                                                    : "bg-slate-200"
                                            )}
                                        >
                                            <Bot className={cn("h-7 w-7", isLive ? "text-white" : "text-slate-400")} />
                                        </div>
                                    </div>

                                    <p className="mb-1 text-sm font-bold text-slate-800">Superior AI Receptionist</p>
                                    <p className="mb-4 text-[11px] text-slate-400">Horizon Dental · Front Desk Agent</p>

                                    {/* waveform */}
                                    <Waveform active={isLive && lastSpeaker === "ai"} color="violet" />

                                    {/* call timer */}
                                    {(phase === "active" || phase === "done") && (
                                        <div className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-400">
                                            <Clock className="h-3 w-3" />
                                            <CallTimer running={phase === "active"} />
                                        </div>
                                    )}
                                </div>

                                {/* stats row */}
                                <div className="mb-5 grid grid-cols-3 gap-2">
                                    {[
                                        { label: "First Response", value: "0.48 s", icon: Zap, color: "text-violet-600" },
                                        { label: "Accuracy", value: "98.4 %", icon: BarChart3, color: "text-emerald-600" },
                                        { label: "Booking", value: phase === "done" ? "Confirmed" : "—", icon: CheckCircle2, color: "text-indigo-600" },
                                    ].map(({ label, value, icon: Icon, color }) => (
                                        <div key={label} className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-center shadow-sm">
                                            <Icon className={cn("mx-auto mb-1 h-4 w-4", color)} />
                                            <p className="text-[11px] font-semibold text-slate-400">{label}</p>
                                            <p className={cn("text-xs font-bold", color)}>{value}</p>
                                        </div>
                                    ))}
                                </div>

                                {/* controls */}
                                <div className="mt-auto flex items-center gap-3">
                                    {phase === "idle" && (
                                        <Button
                                            onClick={startCall}
                                            className="flex-1 gap-2 rounded-xl bg-violet-600 font-semibold text-white hover:bg-violet-700"
                                        >
                                            <PhoneCall className="h-4 w-4" />
                                            Start Call
                                        </Button>
                                    )}
                                    {phase === "calling" && (
                                        <Button disabled className="flex-1 gap-2 rounded-xl bg-amber-500 font-semibold text-white">
                                            <motion.span
                                                animate={{ opacity: [1, 0.4, 1] }}
                                                transition={{ duration: 0.9, repeat: Infinity }}
                                            >
                                                Ringing…
                                            </motion.span>
                                        </Button>
                                    )}
                                    {phase === "active" && (
                                        <>
                                            <Button
                                                variant="outline"
                                                size="icon"
                                                className={cn(
                                                    "h-10 w-10 rounded-xl border",
                                                    muted
                                                        ? "border-rose-200 bg-rose-50 text-rose-600"
                                                        : "border-slate-200 text-slate-600"
                                                )}
                                                onClick={() => setMuted((m) => !m)}
                                            >
                                                {muted ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                                            </Button>
                                            <Button
                                                variant="outline"
                                                size="icon"
                                                className="h-10 w-10 rounded-xl border-slate-200 text-slate-600"
                                            >
                                                <Volume2 className="h-4 w-4" />
                                            </Button>
                                            <Button
                                                onClick={reset}
                                                className="flex-1 gap-2 rounded-xl bg-rose-500 font-semibold text-white hover:bg-rose-600"
                                            >
                                                <PhoneOff className="h-4 w-4" />
                                                End Call
                                            </Button>
                                        </>
                                    )}
                                    {phase === "done" && (
                                        <Button
                                            onClick={reset}
                                            variant="outline"
                                            className="flex-1 gap-2 rounded-xl border-slate-200 font-semibold text-slate-700 hover:bg-slate-50"
                                        >
                                            <RefreshCcw className="h-4 w-4" />
                                            Replay Demo
                                        </Button>
                                    )}
                                </div>
                            </div>

                            {/* right: transcript */}
                            <div className="flex flex-col">
                                <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                        Live Transcript
                                    </p>
                                    <span className="text-[10px] text-slate-400">Auto-generated · Real-time</span>
                                </div>

                                <div
                                    ref={transcriptRef}
                                    className="flex-1 space-y-3 overflow-y-auto p-4"
                                    style={{ maxHeight: 420 }}
                                >
                                    {phase === "idle" && (
                                        <div className="flex h-32 items-center justify-center text-center">
                                            <p className="text-sm text-slate-400">
                                                Transcript will appear here
                                                <br />
                                                once the call begins.
                                            </p>
                                        </div>
                                    )}
                                    {phase === "calling" && (
                                        <div className="flex h-32 items-center justify-center">
                                            <div className="flex items-center gap-2 text-sm text-amber-600">
                                                <motion.span
                                                    animate={{ opacity: [1, 0.3, 1] }}
                                                    transition={{ duration: 0.8, repeat: Infinity }}
                                                >
                                                    ● Connecting to agent…
                                                </motion.span>
                                            </div>
                                        </div>
                                    )}

                                    <AnimatePresence initial={false}>
                                        {TRANSCRIPT.slice(0, visibleLines).map((line, i) => (
                                            <motion.div
                                                key={i}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ duration: 0.3 }}
                                                className={cn(
                                                    "flex flex-col gap-1",
                                                    line.speaker === "caller" ? "items-end" : "items-start"
                                                )}
                                            >
                                                <div className="flex items-center gap-1.5">
                                                    {line.speaker === "ai" && (
                                                        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-violet-100">
                                                            <Bot className="h-3 w-3 text-violet-600" />
                                                        </div>
                                                    )}
                                                    <span className="text-[10px] font-semibold text-slate-400">
                                                        {line.speaker === "ai" ? "AI Agent" : "Caller"} · {line.time}
                                                    </span>
                                                    {line.speaker === "caller" && (
                                                        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100">
                                                            <User className="h-3 w-3 text-slate-500" />
                                                        </div>
                                                    )}
                                                </div>
                                                <div
                                                    className={cn(
                                                        "max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed",
                                                        line.speaker === "ai"
                                                            ? "rounded-tl-sm bg-violet-50 text-slate-800 ring-1 ring-violet-100"
                                                            : "rounded-tr-sm bg-slate-100 text-slate-700"
                                                    )}
                                                >
                                                    {line.text}
                                                </div>
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>

                                    {/* typing indicator */}
                                    {isLive && visibleLines < TRANSCRIPT.length && TRANSCRIPT[visibleLines].speaker === "ai" && (
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            className="flex items-center gap-1.5"
                                        >
                                            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-violet-100">
                                                <Bot className="h-3 w-3 text-violet-600" />
                                            </div>
                                            <div className="flex gap-1 rounded-2xl rounded-tl-sm bg-violet-50 px-3 py-2.5 ring-1 ring-violet-100">
                                                {[0, 1, 2].map((d) => (
                                                    <motion.span
                                                        key={d}
                                                        className="h-1.5 w-1.5 rounded-full bg-violet-400"
                                                        animate={{ y: [0, -4, 0] }}
                                                        transition={{ duration: 0.6, repeat: Infinity, delay: d * 0.15 }}
                                                    />
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}

                                    {phase === "done" && (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-center"
                                        >
                                            <CheckCircle2 className="mx-auto mb-1 h-5 w-5 text-emerald-500" />
                                            <p className="text-xs font-semibold text-emerald-700">Appointment booked successfully</p>
                                            <p className="text-[11px] text-slate-400">CRM synced · Confirmation SMS sent</p>
                                        </motion.div>
                                    )}
                                </div>

                                {/* tech stack footer */}
                                <div className="border-t border-slate-100 bg-slate-50 px-4 py-3">
                                    <p className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                                        Powered by
                                    </p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {["Deepgram STT", "Groq LLaMA 3", "ElevenLabs TTS", "OpenAI NLU"].map((t) => (
                                            <span
                                                key={t}
                                                className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-600"
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* ── bottom CTA ── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-2xl"
                >
                    <div className="flex flex-col items-center gap-6 px-8 py-10 text-center sm:flex-row sm:text-left">
                        <div className="flex-1">
                            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                                Ready to deploy?
                            </p>
                            <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                                Your AI receptionist can be live in 5 minutes.
                            </h3>
                            <p className="mt-2 text-sm text-slate-400">
                                No contracts, no training, no missed calls.
                            </p>
                        </div>
                        <div className="flex shrink-0 flex-col gap-2 sm:items-end">
                            <Button asChild size="lg" className="rounded-xl bg-violet-500 font-semibold text-white hover:bg-violet-400">
                                <Link href="/register">Create Your Agent Free</Link>
                            </Button>
                            <p className="text-[11px] text-slate-500">14-day trial · No credit card</p>
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}