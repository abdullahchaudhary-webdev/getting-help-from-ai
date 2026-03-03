import {
    Activity,
    Banknote,
    Bot,
    BrainCircuit,
    Briefcase,
    Building2,
    CalendarClock,
    Car,
    Cloud,
    Code2,
    Database,
    Flag,
    GitCommit,
    Handshake,
    Headset,
    Languages,
    Library,
    LifeBuoy,
    Lock,
    Mail,
    Mic2,
    Newspaper,
    PhoneMissed,
    Plug,
    Scale,
    Server,
    Settings2,
    ShieldCheck,
    Slack,
    Sparkles,
    Star,
    Stethoscope,
    TrendingUp,
    User,
    UserX,
    Users,
    Users2,
    Workflow,
    Zap,
    type LucideIcon,
} from "lucide-react";

export type IconName =
    | "Activity"
    | "Banknote"
    | "Bot"
    | "BrainCircuit"
    | "Briefcase"
    | "Building2"
    | "CalendarClock"
    | "Car"
    | "Cloud"
    | "Code2"
    | "Database"
    | "Flag"
    | "GitCommit"
    | "Handshake"
    | "Headset"
    | "Languages"
    | "Library"
    | "LifeBuoy"
    | "Lock"
    | "Mail"
    | "Mic2"
    | "Newspaper"
    | "PhoneMissed"
    | "Plug"
    | "Scale"
    | "Server"
    | "Settings2"
    | "ShieldCheck"
    | "Slack"
    | "Sparkles"
    | "Star"
    | "Stethoscope"
    | "TrendingUp"
    | "User"
    | "UserX"
    | "Users"
    | "Users2"
    | "Workflow"
    | "Zap";

export interface NavLinkItem {
    title: string;
    href: string;
    icon: IconName;
    desc?: string;
}

export interface NavColumn {
    heading: string;
    links: NavLinkItem[];
}

export interface FeaturedConfig {
    title: string;
    desc: string;
    cta: string;
    href: string;
    imageClass: string;
}

export interface NavCategory {
    id: string;
    label: string;
    theme: "pink" | "orange" | "green" | "purple";
    layout: "grid-cols-[1fr_1fr_300px]" | "grid-cols-[1fr_1fr_1fr_300px]";
    columns: NavColumn[];
    featured: FeaturedConfig;
}

export const NAV_DATA: Record<"intelligence" | "solutions" | "resources" | "company", NavCategory> = {
    intelligence: {
        id: "intelligence",
        label: "Intelligence",
        theme: "pink",
        layout: "grid-cols-[1fr_1fr_300px]",
        columns: [
            {
                heading: "Core Platform (The Engine)",
                links: [
                    { title: "Autonomous Receptionist", href: "/product/receptionist", icon: "Bot", desc: "24/7 Human-like voice handling." },
                    { title: "Neural Analytics", href: "/product/analytics", icon: "BrainCircuit", desc: "Real-time sentiment & intent detection." },
                    { title: "Workflow Orchestrator", href: "/product/workflows", icon: "Workflow", desc: "Connect calls to CRM & n8n instantly." },
                    { title: "Smart Scheduler", href: "/product/scheduling", icon: "CalendarClock", desc: "Syncs with Google/Outlook/Cal.com." },
                ],
            },
            {
                heading: "Advanced Capabilities (The Scale)",
                links: [
                    { title: "Global Linguistics", href: "/features/languages", icon: "Languages", desc: "Native Urdu/English dialect switching." },
                    { title: "Knowledge Base", href: "/features/knowledge", icon: "Database", desc: "Train on your own PDFs & Website data." },
                    { title: "Security Guardrails", href: "/features/security", icon: "ShieldCheck", desc: "SOC2 compliant PII redaction." },
                    { title: "Outbound Power", href: "/features/outbound", icon: "Zap", desc: "Automated lead qualification calls." },
                ],
            },
        ],
        featured: {
            title: "See the Magic",
            desc: "Listen to a sample call between Superior AI and a real customer.",
            cta: "Play Demo →",
            href: "/demo",
            imageClass: "bg-gradient-to-br from-brand-purple/20 to-brand-pink/20",
        },
    },
    solutions: {
        id: "solutions",
        label: "Solutions",
        theme: "green",
        layout: "grid-cols-[1fr_1fr_300px]",
        columns: [
            {
                heading: "By Industry",
                links: [
                    { title: "Healthcare", href: "/solutions/healthcare", icon: "Stethoscope", desc: "Patient scheduling & triage." },
                    { title: "Real Estate", href: "/solutions/real-estate", icon: "Building2", desc: "Property inquiries & lead qualification." },
                    { title: "Automotive", href: "/solutions/automotive", icon: "Car", desc: "Service booking & test drives." },
                    { title: "Legal & Finance", href: "/solutions/legal", icon: "Scale", desc: "Client intake & consultation booking." },
                ],
            },
            {
                heading: "By Team",
                links: [
                    { title: "Sales Teams", href: "/solutions/sales", icon: "TrendingUp", desc: "Instant lead response (Speed to Lead)." },
                    { title: "Customer Support", href: "/solutions/support", icon: "Headset", desc: "Deflect 80% of tier-1 support calls." },
                    { title: "Operations", href: "/solutions/ops", icon: "Settings2", desc: "Automate dispatch & logistics." },
                    { title: "Agencies", href: "/solutions/agencies", icon: "Briefcase", desc: "White-label infrastructure for clients." },
                ],
            },
        ],
        featured: {
            title: "ROI Calculator",
            desc: "Calculate how much you save by switching to AI receptionists.",
            cta: "Calculate Savings →",
            href: "/roi",
            imageClass: "bg-emerald-50",
        },
    },
    resources: {
        id: "resources",
        label: "Resources",
        theme: "orange",
        layout: "grid-cols-[1fr_1fr_300px]",
        columns: [
            {
                heading: "Learn",
                links: [
                    { title: "Resource Library", href: "/resources/library", icon: "Library", desc: "Ebooks, guides, and templates." },
                    { title: "Blog", href: "/blog", icon: "Newspaper", desc: "Latest in Voice AI and Automation." },
                    { title: "Customer Stories", href: "/customers", icon: "Users", desc: "How others are scaling with us." },
                    { title: "Community", href: "/community", icon: "Slack", desc: "Join 5,000+ automation experts." },
                ],
            },
            {
                heading: "Support & Devs",
                links: [
                    { title: "Help Center", href: "/help", icon: "LifeBuoy", desc: "Step-by-step guides." },
                    { title: "API Documentation", href: "/docs", icon: "Code2", desc: "Build custom integrations (BYOK)." },
                    { title: "System Status", href: "/status", icon: "Activity", desc: "Real-time uptime monitoring." },
                    { title: "Changelog", href: "/changelog", icon: "GitCommit", desc: "Weekly product updates." },
                ],
            },
        ],
        featured: {
            title: "State of Voice AI 2026",
            desc: "Read our annual report on the future of AI communication.",
            cta: "Download Report →",
            href: "/report",
            imageClass: "bg-amber-50",
        },
    },
    company: {
        id: "company",
        label: "Company",
        theme: "purple",
        layout: "grid-cols-[1fr_1fr_1fr_300px]",
        columns: [
            {
                heading: "Our Organization",
                links: [
                    { title: "Our Manifesto", href: "/company/manifesto", icon: "Flag" },
                    { title: "The Founder", href: "/company/founder", icon: "User" },
                    { title: "Our Team", href: "/company/team", icon: "Users2" },
                    { title: "Careers", href: "/company/careers", icon: "Sparkles" },
                    { title: "Press & Media", href: "/company/press", icon: "Mic2" },
                    { title: "Contact Us", href: "/company/contact", icon: "Mail" },
                ],
            },
            {
                heading: "Trust & Ecosystem",
                links: [
                    { title: "Security Portal", href: "/legal/security", icon: "Lock" },
                    { title: "Partner Program", href: "/partners", icon: "Handshake" },
                    { title: "Affiliate Program", href: "/affiliates", icon: "Banknote" },
                    { title: "Integrations", href: "/integrations", icon: "Plug" },
                    { title: "Reviews", href: "/reviews", icon: "Star" },
                ],
            },
            {
                heading: "Comparisons",
                links: [
                    { title: "vs Human Receptionists", href: "/compare/human", icon: "UserX" },
                    { title: "vs Traditional IVR", href: "/compare/ivr", icon: "PhoneMissed" },
                    { title: "vs Vapi Direct", href: "/compare/vapi", icon: "Server" },
                    { title: "vs Bland AI", href: "/compare/bland", icon: "Zap" },
                    { title: "vs Air AI", href: "/compare/air", icon: "Cloud" },
                ],
            },
        ],
        featured: {
            title: "Culture at Superior",
            desc: "We are building the infrastructure for the next generation of business.",
            cta: "View Values →",
            href: "/company/values",
            imageClass: "bg-blue-50",
        },
    },
};

export type NavKey = keyof typeof NAV_DATA;

export const NAV_MENU_ENTRIES = Object.entries(NAV_DATA) as [NavKey, NavCategory][];

export const ICON_MAP: Record<IconName, LucideIcon> = {
    Activity,
    Banknote,
    Bot,
    BrainCircuit,
    Briefcase,
    Building2,
    CalendarClock,
    Car,
    Cloud,
    Code2,
    Database,
    Flag,
    GitCommit,
    Handshake,
    Headset,
    Languages,
    Library,
    LifeBuoy,
    Lock,
    Mail,
    Mic2,
    Newspaper,
    PhoneMissed,
    Plug,
    Scale,
    Server,
    Settings2,
    ShieldCheck,
    Slack,
    Sparkles,
    Star,
    Stethoscope,
    TrendingUp,
    User,
    UserX,
    Users,
    Users2,
    Workflow,
    Zap,
};
