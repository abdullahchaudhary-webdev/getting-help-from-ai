"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Brain,
  Mic,
  Workflow,
  Zap,
  ShieldCheck,
  Layers,
  Activity
} from "lucide-react";
import {
  SiClerk,
  SiDeepgram,
  SiGooglecalendar,
  SiHubspot,
  SiN8N,
  SiOpenai,
  SiSupabase,
  SiWhatsapp,
} from "react-icons/si";
import { cn } from "@/lib/utils";

// --- Configuration ---
// Canvas Size (Fixed to ensure perfect SVG alignment)
const CANVAS_WIDTH = 1200;
const CANVAS_HEIGHT = 800;

const COORDS = {
  // Level 1: Intake
  user: { x: 100, y: 400 },
  clerk: { x: 280, y: 400 },
  orchestrator: { x: 500, y: 400 }, // CENTER HUB

  // Level 2: Processing
  // Upper Branch (Primary)
  vapi: { x: 750, y: 200 },
  groq: { x: 950, y: 200 },

  // Lower Branch (Backup)
  openai: { x: 750, y: 600 },
  deepgram: { x: 950, y: 600 },

  // Database (Below Hub)
  supabase: { x: 500, y: 600 },

  // Level 3: Automation Hub
  n8n: { x: 1100, y: 400 }, // Re-joins here

  // Level 4: Outputs (Vertical Stack)
  whatsapp: { x: 1300, y: 240 },
  hubspot: { x: 1300, y: 400 },
  calendar: { x: 1300, y: 560 },
};

// --- Components ---

const ConnectionLine = ({
  start,
  end,
  color = "#22d3ee",
  dashed = false,
  delay = 0
}: {
  start: { x: number, y: number },
  end: { x: number, y: number },
  color?: string,
  dashed?: boolean,
  delay?: number
}) => {
  // Bezier Curve Logic (S-Shape)
  const midX = (start.x + end.x) / 2;
  const d = `M ${start.x} ${start.y} C ${midX} ${start.y} ${midX} ${end.y} ${end.x} ${end.y}`;
  const pathRef = useRef<SVGPathElement>(null);
  const [pathLength, setPathLength] = useState(260);

  useEffect(() => {
    if (!pathRef.current) return;
    const totalLength = pathRef.current.getTotalLength();
    if (Number.isFinite(totalLength) && totalLength > 0) {
      setPathLength(totalLength);
    }
  }, [d]);

  const pulseLength = dashed ? 14 : 62;
  const animatedPathLength = Math.max(pathLength + pulseLength, 200);
  const animationDuration = Math.max(2, pathLength / 175);

  return (
    <>
      {/* Base Line */}
      <path
        d={d}
        stroke={color}
        strokeWidth={dashed ? 1 : 2}
        strokeOpacity={0.2}
        fill="none"
        strokeLinecap="round"
        strokeDasharray={dashed ? "6 6" : "none"}
      />
      {/* Animated Pulse */}
      <motion.path
        ref={pathRef}
        d={d}
        stroke={color}
        strokeWidth={2.8}
        fill="none"
        strokeLinecap="round"
        strokeDasharray={dashed ? "7 10" : `${pulseLength} ${animatedPathLength}`}
        initial={{ strokeDashoffset: 0 }}
        animate={{ strokeDashoffset: -animatedPathLength }}
        transition={{
          duration: animationDuration,
          ease: "linear",
          repeat: Infinity,
          delay: delay,
        }}
        style={{ opacity: dashed ? 0.5 : 1 }}
      />
    </>
  );
};

const TechNode = ({
  pos,
  label,
  subtitle,
  icon: Icon,
  isCenter = false,
  variant = "default",
  nodeClassName,
  labelClassName,
}: {
  pos: { x: number, y: number };
  label: string;
  subtitle: string;
  icon?: any;
  isCenter?: boolean;
  variant?: "default" | "primary" | "warning" | "secondary";
  nodeClassName?: string;
  labelClassName?: string;
}) => {
  // Manual Centering Offset
  // Width 64px (w-16) -> Offset 32px
  // Width 96px (w-24) -> Offset 48px
  const offset = isCenter ? 48 : 32;

  const styles = {
    default: "bg-white border-slate-200 text-slate-600 shadow-sm",
    primary: "bg-cyan-50/80 border-cyan-200 text-cyan-600 shadow-cyan-100",
    warning: "bg-amber-50/80 border-amber-200 text-amber-600 shadow-amber-100",
    secondary: "bg-purple-50/80 border-purple-200 text-purple-600 shadow-purple-100"
  };

  return (
    <motion.div
      // Using style for positioning instead of className to prevent conflicts
      style={{
        left: pos.x - offset,
        top: pos.y - offset,
        position: 'absolute',
        zIndex: 20
      }}
      initial={{ scale: 0, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
    >
      <div className="relative group cursor-pointer">
        {/* Pulsing Ring for Center */}
        {isCenter && (
          <div className="absolute -inset-4 rounded-full bg-cyan-500/10 animate-[pulse_3s_ease-in-out_infinite]" />
        )}

        {/* Main Circle */}
        <div className={cn(
          "flex items-center justify-center rounded-full border transition-all duration-300 group-hover:scale-105",
          styles[variant],
          isCenter ? "h-24 w-24 border-2 shadow-xl" : "h-16 w-16 border shadow-lg",
          nodeClassName
        )}>
          <Icon className={cn("transition-all", isCenter ? "h-10 w-10" : "h-7 w-7")} />
        </div>

        {/* Label - Absolute positioned below circle */}
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 flex flex-col items-center whitespace-nowrap">
          <span className={cn(
            "px-2.5 py-1 rounded-md text-xs font-bold border bg-white/90 backdrop-blur shadow-sm",
            variant === 'primary' ? 'border-cyan-100 text-cyan-700' :
              variant === 'warning' ? 'border-amber-100 text-amber-700' :
                'border-slate-100 text-slate-700',
            labelClassName
          )}>
            {label}
          </span>
          <span className="mt-1 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
            {subtitle}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

// --- Main Component ---

export function TechStackArchitecture() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    if (!wrapperRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setScale(Math.min(entry.contentRect.width / 1400, 1));
      }
    });
    observer.observe(wrapperRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative overflow-hidden bg-slate-50 py-16 sm:py-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-300/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-violet-300/20 blur-3xl" />
        <div className="absolute right-0 top-1/3 h-64 w-64 rounded-full bg-amber-200/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-355 px-2 sm:px-4">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-violet-200 bg-violet-50/60 px-4 py-1.5 text-sm font-medium text-violet-700 mb-5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-500" />
            </span>
            System Architecture
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.05] tracking-tighter text-slate-900">
            From voice call to action
          </h2>
          <p className="mt-3 text-lg text-slate-600 max-w-2xl mx-auto">
            See how every call flows through our AI pipeline in real time.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <span className="rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-700">
              Primary Flow
            </span>
            <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
              Backup Path
            </span>
            <span className="rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
              Automation Outputs
            </span>
          </div>
        </div>

        {/* Scaled Diagram — no scrollbar, scales to fit */}
        <div
          ref={wrapperRef}
          className="relative w-full overflow-hidden rounded-3xl border border-slate-200/80 bg-white/60 p-2 shadow-[0_25px_80px_-35px_rgba(15,23,42,0.35)] backdrop-blur"
          style={{ height: 800 * scale }}
        >
          <div
            className="absolute rounded-2xl border border-slate-200/80 bg-white shadow-xl"
            style={{
              width: 1400,
              height: 800,
              transform: `scale(${scale})`,
              transformOrigin: 'top center',
              left: '50%',
              marginLeft: -700,
            }}
          >
            {/* Background Grid */}
            <div className="absolute inset-0 rounded-2xl bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[24px_24px]" />
            <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.08),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(139,92,246,0.08),transparent_28%)]" />

            {/* Lane Labels */}
            <div
              className="absolute z-20 rounded-full border border-cyan-200 bg-cyan-50/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-cyan-700"
              style={{ left: 710, top: 125 }}
            >
              Primary Lane
            </div>
            <div
              className="absolute z-20 rounded-full border border-amber-200 bg-amber-50/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-amber-700"
              style={{ left: 710, top: 640 }}
            >
              Fallback
            </div>
            <div
              className="absolute z-20 rounded-full border border-violet-200 bg-violet-50/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-violet-700"
              style={{ left: 1030, top: 70 }}
            >
              Action Hub
            </div>

            {/* SVG Layer (Lines) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
              {/* Input Flow */}
              <ConnectionLine start={COORDS.user} end={COORDS.clerk} delay={0} />
              <ConnectionLine start={COORDS.clerk} end={COORDS.orchestrator} delay={0.2} />

              {/* Primary Path (Up) */}
              <ConnectionLine start={COORDS.orchestrator} end={COORDS.vapi} color="#06b6d4" delay={0.4} />
              <ConnectionLine start={COORDS.vapi} end={COORDS.groq} color="#06b6d4" delay={0.6} />
              <ConnectionLine start={COORDS.groq} end={COORDS.n8n} color="#8b5cf6" delay={0.8} />

              {/* Backup Path (Down) */}
              <ConnectionLine start={COORDS.orchestrator} end={COORDS.openai} color="#f59e0b" dashed delay={0.4} />
              <ConnectionLine start={COORDS.openai} end={COORDS.deepgram} color="#f59e0b" dashed delay={0.6} />
              <ConnectionLine start={COORDS.deepgram} end={COORDS.n8n} color="#8b5cf6" dashed delay={0.8} />

              {/* Database */}
              <ConnectionLine start={COORDS.orchestrator} end={COORDS.supabase} color="#64748b" dashed />

              {/* Outputs */}
              <ConnectionLine start={COORDS.n8n} end={COORDS.whatsapp} color="#8b5cf6" delay={1} />
              <ConnectionLine start={COORDS.n8n} end={COORDS.hubspot} color="#8b5cf6" delay={1.1} />
              <ConnectionLine start={COORDS.n8n} end={COORDS.calendar} color="#8b5cf6" delay={1.2} />
            </svg>

            {/* Nodes Layer */}
            {/* 1. Entry */}
            <TechNode pos={COORDS.user} label="User" subtitle="Input" icon={Mic} />
            <TechNode
              pos={COORDS.clerk}
              label="Clerk"
              subtitle="Auth"
              icon={SiClerk}
              nodeClassName="bg-indigo-50/80 border-indigo-200 text-indigo-600 shadow-indigo-100"
              labelClassName="border-indigo-100 text-indigo-700"
            />

            {/* 2. Hub */}
            <TechNode pos={COORDS.orchestrator} label="Orchestrator" subtitle="Router" icon={Activity} isCenter variant="primary" />

            {/* 3. Primary Branch */}
            <TechNode pos={COORDS.vapi} label="Vapi" subtitle="Voice" icon={Zap} variant="primary" />
            <TechNode pos={COORDS.groq} label="Groq" subtitle="AI" icon={Brain} variant="primary" />

            {/* 4. Backup Branch */}
            <TechNode
              pos={COORDS.openai}
              label="OpenAI"
              subtitle="Backup"
              icon={SiOpenai}
              variant="warning"
              nodeClassName="bg-amber-50/90 border-amber-200 text-amber-600 shadow-amber-100"
              labelClassName="border-amber-100 text-amber-700"
            />
            <TechNode
              pos={COORDS.deepgram}
              label="Deepgram"
              subtitle="STT"
              icon={SiDeepgram}
              variant="warning"
              nodeClassName="bg-orange-50/90 border-orange-200 text-orange-600 shadow-orange-100"
              labelClassName="border-orange-100 text-orange-700"
            />

            {/* 5. Database */}
            <TechNode
              pos={COORDS.supabase}
              label="Supabase"
              subtitle="DB"
              icon={SiSupabase}
              nodeClassName="bg-emerald-50/90 border-emerald-200 text-emerald-600 shadow-emerald-100"
              labelClassName="border-emerald-100 text-emerald-700"
            />

            {/* 6. Automation */}
            <TechNode
              pos={COORDS.n8n}
              label="n8n"
              subtitle="Workflow"
              icon={SiN8N}
              variant="secondary"
              nodeClassName="bg-violet-50/90 border-violet-200 text-violet-600 shadow-violet-100"
              labelClassName="border-violet-100 text-violet-700"
            />

            {/* 7. Outputs */}
            <TechNode
              pos={COORDS.whatsapp}
              label="WhatsApp"
              subtitle="Alert"
              icon={SiWhatsapp}
              variant="secondary"
              nodeClassName="bg-emerald-50/90 border-emerald-200 text-emerald-600 shadow-emerald-100"
              labelClassName="border-emerald-100 text-emerald-700"
            />
            <TechNode
              pos={COORDS.hubspot}
              label="HubSpot"
              subtitle="CRM"
              icon={SiHubspot}
              variant="secondary"
              nodeClassName="bg-orange-50/90 border-orange-200 text-orange-600 shadow-orange-100"
              labelClassName="border-orange-100 text-orange-700"
            />
            <TechNode
              pos={COORDS.calendar}
              label="Calendar"
              subtitle="Booking"
              icon={SiGooglecalendar}
              variant="secondary"
              nodeClassName="bg-red-50/90 border-red-200 text-red-600 shadow-red-100"
              labelClassName="border-red-100 text-red-700"
            />

          </div>
        </div>

      </div>
    </section>
  );
}