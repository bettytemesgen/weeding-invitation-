"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";
import {
    Sparkles,
    ArrowRight,
    ExternalLink,
    Heart,
    CheckCircle2,
    Music,
    MapPin,
    Calendar,
    Smartphone,
    Eye,
    Volume2,
} from "lucide-react";

interface FeaturedWork {
    id: string;
    demoSlug: string;
    coupleAmharic: string;
    coupleEnglish: string;
    styleName: string;
    tagline: string;
    description: string;
    venue: string;
    date: string;
    music: string;
    badge: string;
    badgeColor: string;
    themeColor: string;
    cardBorder: string;
    cardBg: string;
    glowColor: string;
    thumbnail: string;
    accentHighlight: string;
    previewButtonBg: string;
    inspectButtonBorder: string;
}

const FEATURED_WORKS: FeaturedWork[] = [
    {
        id: "royal-gold",
        demoSlug: "demo-basic",
        coupleAmharic: "ሰሎሜ እና ዳዊት",
        coupleEnglish: "Salome & Dawit",
        styleName: "Cinematic Full-Photo Romance",
        tagline: "Romantic full-bleed couple portrait, 1 wedding event, 5 photos, love story & online RSVP",
        description: "Basic Package essentials: full-bleed cinematic portrait cover, 1 wedding event & venue with Google Maps GPS, 5 couple photos & love story section, and instant online RSVP attendance confirmation.",
        venue: "Sheraton Addis Grand Ballroom",
        date: "Sept 18, 2026",
        music: "Basic Package (No Music)",
        badge: "👑 Basic Plan (12,000 ETB)",
        badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/50",
        themeColor: "#D97706",
        cardBorder: "border-amber-400/80 hover:border-amber-300 ring-amber-400/20",
        cardBg: "bg-gradient-to-br from-amber-950/70 via-slate-950 to-slate-900",
        glowColor: "shadow-amber-500/20",
        thumbnail: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600",
        accentHighlight: "text-amber-300",
        previewButtonBg: "bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/30",
        inspectButtonBorder: "border-amber-500/40 hover:bg-amber-500/10 text-amber-300",
    },
    {
        id: "midnight-starry",
        demoSlug: "demo-midnight-starry",
        coupleAmharic: "ሜሮን እና አበበ",
        coupleEnglish: "Meron & Abebe",
        styleName: "Black & Gold Luxury Night",
        tagline: "Intimate cinematic photo with solid black luxury paper & gold foil serif typography",
        description: "Deep obsidian black luxury design with metallic gold typography, heartfelt message to family and friends, and elegant location link.",
        venue: "Kuriftu Lakefront Amphitheater",
        date: "Dec 25, 2026",
        music: "Enchanting Midnight Strings",
        badge: "✨ Black & Gold Luxury",
        badgeColor: "bg-indigo-500/20 text-indigo-300 border-indigo-500/50",
        themeColor: "#6366F1",
        cardBorder: "border-indigo-400/80 hover:border-indigo-300 ring-indigo-400/20",
        cardBg: "bg-gradient-to-br from-indigo-950/40 via-slate-950 to-slate-900",
        glowColor: "shadow-indigo-500/20",
        thumbnail: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=600",
        accentHighlight: "text-amber-300",
        previewButtonBg: "bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/30",
        inspectButtonBorder: "border-amber-400/50 hover:bg-amber-500/10 text-amber-300",
    },
    {
        id: "boho-botanical",
        demoSlug: "demo-boho-botanical",
        coupleAmharic: "አልማዝ እና ዮናስ",
        coupleEnglish: "Almaz & Yonas",
        styleName: "Bright Ivory & Lakefront Garden",
        tagline: "Outdoor romantic portrait with bright ivory card, flowing calligraphy & Ethiopian flag",
        description: "Crisp textured ivory paper styling with outdoor country portrait, warm welcome message, date, and national emblem flag.",
        venue: "Haile Grand Lakefront Botanical Gardens",
        date: "Oct 10, 2026",
        music: "Acoustic Ethiopian Melodies",
        badge: "🌿 Bright Ivory Garden",
        badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/50",
        themeColor: "#00A88F",
        cardBorder: "border-[#00A88F] ring-[#00A88F]/30",
        cardBg: "bg-gradient-to-br from-[#062417] via-slate-950 to-slate-900",
        glowColor: "shadow-teal-500/20",
        thumbnail: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=600",
        accentHighlight: "text-emerald-300",
        previewButtonBg: "bg-[#00A88F] hover:bg-[#008B76] text-white shadow-lg shadow-teal-500/30",
        inspectButtonBorder: "border-emerald-500/40 hover:bg-emerald-500/10 text-emerald-300",
    },
    {
        id: "modern-minimal",
        demoSlug: "demo-modern-minimal",
        coupleAmharic: "ሀና እና ዮሴፍ",
        coupleEnglish: "Hana & Yosef",
        styleName: "High-Fashion Monochrome Editorial",
        tagline: "Architectural clean lines, high editorial magazine typography & modern city chic",
        description: "Vogue-inspired high fashion editorial cover with sharp architectural typography, sleek contrast grids, and contemporary Swiss styling.",
        venue: "Skylight Hotel Sky Lounge & Ballroom",
        date: "Nov 20, 2026",
        music: "Modern Smooth Jazz & Strings",
        badge: "✦ High-Fashion Editorial",
        badgeColor: "bg-white/20 text-white border-white/40",
        themeColor: "#E4E4E7",
        cardBorder: "border-zinc-300 hover:border-white ring-white/20",
        cardBg: "bg-gradient-to-br from-zinc-900 via-black to-zinc-950",
        glowColor: "shadow-white/10",
        thumbnail: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=600",
        accentHighlight: "text-zinc-100",
        previewButtonBg: "bg-white hover:bg-zinc-200 text-zinc-950 shadow-lg shadow-white/20",
        inspectButtonBorder: "border-zinc-500 hover:bg-white/10 text-zinc-200",
    }
];

/* ----------------------------------------------------
   1. FULL-PHOTO ROMANTIC COVER (Inspired by Yoni & Edu)
------------------------------------------------------- */
function SalomeDawitMockupScreen({ work, seconds }: { work: FeaturedWork; seconds: number }) {
    return (
        <div className="w-full aspect-[9/16] rounded-[30px] overflow-hidden relative text-white flex flex-col justify-between border-2 border-amber-400/80 shadow-2xl bg-black">
            {/* Full-bleed background image with ambient overlay */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                src={work.thumbnail}
                alt={work.coupleEnglish}
                className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Gradient vignette for readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/90 pointer-events-none" />

            {/* Top Phone Status Bar */}
            <div className="relative z-10 px-4 pt-3 flex items-center justify-between text-[10px] font-semibold text-white/90">
                <span>3:00</span>
                <div className="flex items-center gap-1.5 text-[9px]">
                    <span>5G</span>
                    <span>100%</span>
                </div>
            </div>

            {/* Middle/Lower Overlaid Romantic Typography */}
            <div className="relative z-10 px-4 pb-3 space-y-2 text-center mt-auto">
                {/* Large Romantic Cursive Calligraphy */}
                <div className="space-y-0.5">
                    <h2 className="text-3xl sm:text-4xl font-serif font-black tracking-wide text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] italic">
                        Salome
                        <span className="block text-xl sm:text-2xl font-serif text-amber-300 font-normal">
                            &amp;
                        </span>
                        Dawit
                    </h2>
                    <span className="block text-xs font-serif text-amber-200/90 drop-shadow-md">
                        (ሰሎሜ እና ዳዊት)
                    </span>
                </div>

                {/* Save the Date */}
                <div className="pt-1">
                    <span className="text-xs uppercase tracking-widest font-extrabold text-amber-300 block drop-shadow-md font-sans">
                        SAVE THE DATE
                    </span>
                    <p className="text-[10px] text-white/90 font-medium">
                        SEPTEMBER 18, 2026 | 05:00 PM
                    </p>
                    <p className="text-[9px] text-amber-100/80 italic">
                        At Sheraton Addis Grand Ballroom
                    </p>
                </div>

                {/* Live Countdown & Basic Package feature pill (No music in Basic) */}
                <div className="flex items-center justify-center gap-2 pt-1">
                    <span className="px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-[9px] font-mono text-amber-300 shadow">
                        ⏳ 142D : 08H : 35M : {seconds.toString().padStart(2, "0")}S
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/40 text-[9px] font-bold shadow">
                        1 Event • 5 Photos
                    </span>
                </div>

                {/* Domain Link Pill */}
                <div className="text-[8px] font-mono text-slate-300 bg-black/60 backdrop-blur-md rounded-full px-2.5 py-0.5 w-max mx-auto border border-white/10">
                    salome-and-dawit.tiri-events.com
                </div>

                {/* RSVP Button */}
                <div className="pt-1">
                    <div className="w-full py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-black font-black text-xs shadow-xl shadow-amber-500/40 btn-shimmer flex items-center justify-center gap-1.5">
                        <Heart className="w-3.5 h-3.5 fill-black" /> RSVP &amp; Get Entrance Pass
                    </div>
                </div>
            </div>
        </div>
    );
}

/* ----------------------------------------------------
   2. BLACK & GOLD LUXURY NIGHT (Inspired by Sisay & Rebika)
------------------------------------------------------- */
function MeronAbebeMockupScreen({ work, seconds }: { work: FeaturedWork; seconds: number }) {
    return (
        <div className="w-full aspect-[9/16] rounded-[30px] overflow-hidden relative text-white flex flex-col justify-between border-2 border-amber-400/80 shadow-2xl bg-black">
            {/* Top 42%: Cinematic Close-Up Couple Portrait */}
            <div className="relative w-full h-[40%] overflow-hidden bg-black shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={work.thumbnail}
                    alt={work.coupleEnglish}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />
                {/* Phone Status Bar Top */}
                <div className="absolute top-2.5 inset-x-3 flex items-center justify-between text-[10px] font-semibold text-white/90 z-10">
                    <span>2:32</span>
                    <div className="flex items-center gap-1.5 text-[9px]">
                        <span>5G</span>
                        <span>100%</span>
                    </div>
                </div>
            </div>

            {/* Bottom 60%: Solid Black Luxury Paper with Gold Foil Serif Typography */}
            <div className="p-3.5 text-center flex-1 flex flex-col justify-between space-y-1.5 bg-black">
                <div className="space-y-0.5">
                    <h3 className="text-base font-serif font-black tracking-wider text-amber-300 uppercase">
                        SISAY &amp; REBIKA
                    </h3>
                    <p className="text-[8px] text-amber-200/90 font-serif tracking-widest uppercase">
                        ARE GETTING MARRIED !
                    </p>
                    <p className="text-[9px] text-amber-400 font-bold font-mono">
                        DECEMBER 25TH 2026
                    </p>
                </div>

                {/* Thin Gold Divider */}
                <div className="flex items-center justify-center gap-2">
                    <div className="w-8 h-[1px] bg-amber-400/50" />
                    <span className="text-amber-400 text-[8px]">✦</span>
                    <div className="w-8 h-[1px] bg-amber-400/50" />
                </div>

                {/* Heartfelt Message */}
                <div className="space-y-0.5 px-1">
                    <span className="text-[8px] font-extrabold uppercase tracking-wider text-amber-200 block">
                        DEAR FAMILIES AND FRIENDS
                    </span>
                    <p className="text-[8px] text-slate-300 leading-tight">
                        Together with their families, Sisay &amp; Rebika joyfully invite you to celebrate their wedding day!
                    </p>
                    <p className="text-[8px] text-slate-400 leading-tight">
                        Join us as we say &quot;I do&quot; at the Hilton International.
                    </p>
                </div>

                {/* Live Countdown & Venue Link */}
                <div className="space-y-1 pt-1">
                    <div className="text-[8px] font-mono text-amber-300 bg-amber-950/40 border border-amber-500/40 rounded-full py-0.5 px-2 w-max mx-auto">
                        ⏳ 240D : 19H : 50M : {seconds.toString().padStart(2, "0")}S
                    </div>

                    <div className="flex items-center justify-center gap-1 text-[8px] text-amber-400">
                        <MapPin className="w-2.5 h-2.5 text-amber-400" />
                        <span>Hilton International Hotel, Ethiopia</span>
                    </div>

                    <div className="text-[7px] font-mono text-slate-500">
                        sisay-and-rebika.tiri-events.com
                    </div>
                </div>

                {/* RSVP Button */}
                <div className="w-full py-2 rounded-full bg-gradient-to-r from-amber-500 to-amber-400 text-black font-black text-xs shadow-md">
                    Explore Invitation &amp; RSVP
                </div>
            </div>
        </div>
    );
}

/* ----------------------------------------------------
   3. BRIGHT IVORY & LAKEFRONT GARDEN (Inspired by Jossy & Betsi)
------------------------------------------------------- */
function AlmazYonasMockupScreen({ work, seconds }: { work: FeaturedWork; seconds: number }) {
    return (
        <div className="w-full aspect-[9/16] rounded-[30px] overflow-hidden relative text-slate-900 flex flex-col justify-between border-2 border-purple-400/80 shadow-2xl bg-[#FCFAF7]">
            {/* Top 42%: Outdoor Country Couple Portrait */}
            <div className="relative w-full h-[40%] overflow-hidden bg-stone-100 shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={work.thumbnail}
                    alt={work.coupleEnglish}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#FCFAF7] via-transparent to-black/40" />
                {/* Phone Status Bar Top */}
                <div className="absolute top-2.5 inset-x-3 flex items-center justify-between text-[10px] font-semibold text-white z-10">
                    <span>2:32</span>
                    <div className="flex items-center gap-1.5 text-[9px]">
                        <span>5G</span>
                        <span>100%</span>
                    </div>
                </div>
            </div>

            {/* Bottom 60%: Clean Ivory Paper Card with Flowing Calligraphy */}
            <div className="p-3.5 text-center flex-1 flex flex-col justify-between space-y-1 bg-[#FCFAF7]">
                <div className="space-y-0.5">
                    <h3 className="text-2xl font-serif italic font-black text-slate-900">
                        Jossy &amp; Betsi
                    </h3>
                    <p className="text-[8px] text-amber-700 font-extrabold tracking-widest uppercase">
                        SAVE THE DATE
                    </p>
                    <p className="text-[9px] text-slate-800 font-extrabold font-sans">
                        APRIL 25, 2026
                    </p>
                </div>

                {/* Message */}
                <div className="space-y-0.5 px-2">
                    <p className="text-[8px] font-bold text-slate-700">
                        Dear families and friends,
                    </p>
                    <p className="text-[7.5px] text-slate-600 leading-tight">
                        Welcome to our destination wedding celebration. We are so excited to celebrate with you in Addis Ababa at 6:00 PM.
                    </p>
                    <p className="text-[8px] font-extrabold text-slate-800 pt-0.5">
                        East West Wedding Hall
                    </p>
                </div>

                {/* Live Countdown & Flag */}
                <div className="space-y-1">
                    <div className="text-[8px] font-mono text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-full py-0.5 px-2 w-max mx-auto font-bold">
                        ⏳ 164D : 14H : 22M : {seconds.toString().padStart(2, "0")}S
                    </div>

                    <div className="flex items-center justify-center gap-1 text-[8px] text-slate-600">
                        <span>🇪🇹 Addis Ababa, Ethiopia</span>
                    </div>

                    <div className="text-[7px] font-mono text-slate-400">
                        jossyandbetsi.tiri-events.com
                    </div>
                </div>

                {/* RSVP Button */}
                <div className="w-full py-2 rounded-full bg-[#4A1D2F] hover:bg-[#3D1726] text-white font-extrabold text-xs shadow-md">
                    Explore Invitation &amp; RSVP
                </div>
            </div>
        </div>
    );
}

/* ----------------------------------------------------
   4. HIGH-FASHION MONOCHROME EDITORIAL COVER (Hana & Yosef)
------------------------------------------------------- */
function HanaYosefMockupScreen({ work, seconds }: { work: FeaturedWork; seconds: number }) {
    return (
        <div className="w-full aspect-[9/16] rounded-[30px] overflow-hidden relative text-white flex flex-col justify-between border-2 border-zinc-300 shadow-2xl bg-zinc-950 font-sans">
            {/* Top 42%: Architectural High-Fashion Couple Portrait */}
            <div className="relative w-full h-[40%] overflow-hidden bg-black shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={work.thumbnail}
                    alt={work.coupleEnglish}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-black/60" />
                <div className="absolute top-2.5 inset-x-3 flex items-center justify-between text-[8px] font-mono uppercase text-zinc-300 z-10">
                    <span>ISSUE N° 07</span>
                    <span className="font-bold text-white">THE WEDDING ISSUE</span>
                    <span>2026</span>
                </div>
            </div>

            {/* Bottom 60%: High Fashion Editorial Layout */}
            <div className="p-3.5 text-center flex-1 flex flex-col justify-between space-y-1.5 bg-zinc-950">
                <div className="space-y-0.5">
                    <h3 className="text-xl font-black tracking-widest text-white uppercase font-sans">
                        HANA &amp; YOSEF
                    </h3>
                    <p className="text-[8px] font-mono tracking-widest text-zinc-400 uppercase">
                        NOVEMBER 20, 2026 • 05:30 PM
                    </p>
                    <p className="text-[8px] font-bold text-zinc-300 uppercase">
                        (ሀና እና ዮሴፍ)
                    </p>
                </div>

                {/* Architectural Divider */}
                <div className="w-12 h-[1px] bg-white/40 mx-auto" />

                <div className="space-y-0.5 px-2 text-[8px] text-zinc-300 leading-tight">
                    <p>Request the honor of your presence at their modern wedding celebration.</p>
                    <p className="font-bold text-white">Skylight Hotel Sky Lounge &amp; Ballroom</p>
                </div>

                {/* Live Monospace Countdown */}
                <div className="space-y-1">
                    <div className="text-[8px] font-mono text-white bg-black border border-zinc-800 rounded py-0.5 px-2 w-max mx-auto font-bold tracking-widest">
                        205D : 11H : 40M : <span className="text-[#00A88F]">{seconds.toString().padStart(2, "0")}S</span>
                    </div>

                    <div className="text-[7px] font-mono text-zinc-500">
                        hana-and-yosef.tiri-events.com
                    </div>
                </div>

                {/* Solid White Editorial Button */}
                <div className="w-full py-2 rounded-none bg-white hover:bg-zinc-200 text-black font-black text-xs tracking-wider uppercase shadow-xl">
                    GET ENTRANCE PASS →
                </div>
            </div>
        </div>
    );
}

/* ----------------------------------------------------
   MAIN COMPONENT: TEMPLATE COVERFLOW & PORTFOLIO
------------------------------------------------------- */
export default function TemplateCoverflow() {
    const [selectedId, setSelectedId] = useState(FEATURED_WORKS[0].id);
    const [seconds, setSeconds] = useState(48);

    // Live ticking countdown seconds
    useEffect(() => {
        const timer = setInterval(() => {
            setSeconds((prev) => (prev > 0 ? prev - 1 : 59));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const selectedWork = FEATURED_WORKS.find((w) => w.id === selectedId) || FEATURED_WORKS[0];

    return (
        <section id="templates" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-950 via-[#0B132B] to-slate-950 text-white relative overflow-hidden font-sans border-y border-slate-800">
            {/* Background ambient lighting orb */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[550px] bg-[#00A88F]/15 blur-[170px] rounded-full pointer-events-none animate-orb-glow" />

            <div className="max-w-7xl mx-auto space-y-12 relative z-10">

                {/* Section Header: Featured Wedding Portfolio */}
                <ScrollReveal direction="down" delay={100}>
                    <div className="text-center space-y-4 max-w-3xl mx-auto">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00A88F]/20 text-[#00A88F] text-xs font-extrabold uppercase tracking-wider border border-[#00A88F]/40 shadow-lg shadow-teal-500/10">
                            <Sparkles className="w-4 h-4 text-[#00A88F]" />
                            Our Real Client Portfolio • የሰራናቸው ምርጥ ጥሪዎች
                        </div>

                        <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-serif tracking-tight leading-tight">
                            Featured Wedding Invitations <span className="text-[#00A88F]">We Created</span>
                        </h2>

                        <p className="text-slate-400 text-sm max-w-2xl mx-auto leading-relaxed">
                            Explore real wedding invitations designed for our couples. Every celebration has its own unique visual theme and live countdown. Click <strong className="text-white">Live Preview</strong> on any card to see the full interactive website!
                        </p>
                    </div>
                </ScrollReveal>

                {/* Split Grid: Left Side 4 Distinct Wedding Cards & Right Side Live Mobile Mockup */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-2">

                    {/* Left Column: 4 Distinct Style Cards */}
                    <div className="lg:col-span-7">
                        <ScrollReveal direction="left" delay={200} duration={850}>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {FEATURED_WORKS.map((work) => {
                                    const isSelected = work.id === selectedId;
                                    return (
                                        <div
                                            key={work.id}
                                            onClick={() => setSelectedId(work.id)}
                                            className={`cursor-pointer rounded-3xl p-5 border-2 transition-all duration-300 flex flex-col justify-between space-y-4 relative ${isSelected
                                                ? "bg-gradient-to-br from-[#062417] via-slate-950 to-slate-900 border-[#00A88F] ring-4 ring-[#00A88F]/30 shadow-2xl shadow-teal-500/20 scale-[1.02]"
                                                : "bg-slate-950/70 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60 hover:-translate-y-1 shadow-lg"
                                                }`}
                                        >
                                            {/* Photo Thumbnail & Theme-Specific Badge */}
                                            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-slate-900 border border-white/10 group">
                                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                                <img
                                                    src={work.thumbnail}
                                                    alt={work.coupleEnglish}
                                                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                                                />
                                                <div className={`absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase shadow-md border backdrop-blur-md ${isSelected
                                                    ? "bg-[#00A88F] text-white border-[#00A88F]"
                                                    : "bg-black/60 text-slate-300 border-white/20"
                                                    }`}>
                                                    {work.badge}
                                                </div>
                                                {isSelected && (
                                                    <div className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-[#00A88F] text-white flex items-center justify-center shadow-lg animate-bounce">
                                                        <CheckCircle2 className="w-4 h-4 text-white" />
                                                    </div>
                                                )}
                                            </div>

                                            {/* Couple Names, Location & Details */}
                                            <div className="space-y-1.5">
                                                <div className="flex items-center justify-between">
                                                    <span className={`font-extrabold text-xs uppercase tracking-wider block font-sans ${isSelected ? "text-[#00A88F]" : "text-slate-400"
                                                        }`}>
                                                        {work.coupleAmharic}
                                                    </span>
                                                    <span className="text-[10px] text-slate-400 font-mono">
                                                        {work.date}
                                                    </span>
                                                </div>
                                                <h3 className="text-xl font-extrabold text-white font-serif">
                                                    {work.coupleEnglish}
                                                </h3>
                                                <p className={`text-xs font-bold font-serif ${isSelected ? "text-emerald-300" : "text-amber-300/80"
                                                    }`}>
                                                    {work.styleName}
                                                </p>
                                                <p className="text-[11px] text-slate-300 leading-relaxed line-clamp-2">
                                                    {work.tagline}
                                                </p>
                                                <div className="flex items-center gap-1.5 text-[10px] text-slate-400 pt-1">
                                                    <MapPin className="w-3 h-3 text-[#00A88F] shrink-0" />
                                                    <span className="truncate">{work.venue}</span>
                                                </div>
                                            </div>

                                            {/* Actions: Direct Live Preview Button + Inspect in Phone Button */}
                                            <div className="pt-3 flex items-center justify-between gap-2 border-t border-white/10">
                                                {/* Inspect in Phone State */}
                                                <button
                                                    type="button"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setSelectedId(work.id);
                                                    }}
                                                    className={`px-3 py-2 rounded-xl text-[11px] font-bold border transition-all flex items-center gap-1.5 cursor-pointer ${isSelected
                                                        ? "border-[#00A88F] text-[#00A88F] bg-[#00A88F]/10 font-extrabold"
                                                        : "border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700 bg-transparent"
                                                        }`}
                                                >
                                                    <Smartphone className="w-3.5 h-3.5" />
                                                    {isSelected ? (
                                                        <span className="flex items-center gap-1 text-[#00A88F]">
                                                            <span className="w-1.5 h-1.5 rounded-full bg-[#00A88F] animate-ping" /> Active in Preview
                                                        </span>
                                                    ) : (
                                                        "Preview in Phone"
                                                    )}
                                                </button>

                                                {/* LIVE PREVIEW BUTTON (Opens full live invitation) */}
                                                <Link
                                                    href={`/invitation/${work.demoSlug}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    onClick={(e) => e.stopPropagation()}
                                                    className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 cursor-pointer hover:scale-105 btn-shimmer ${isSelected
                                                        ? "bg-[#00A88F] hover:bg-[#008B76] text-white shadow-lg shadow-teal-500/30"
                                                        : "bg-slate-900 hover:bg-[#00A88F] text-slate-200 hover:text-white border border-slate-700"
                                                        }`}
                                                    title="Open Full Live Invitation Page"
                                                >
                                                    <Eye className="w-3.5 h-3.5" />
                                                    Explore
                                                    <ExternalLink className="w-3 h-3 opacity-80" />
                                                </Link>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </ScrollReveal>
                    </div>

                    {/* Right Column: Live Mobile Screen Mockup */}
                    <div className="lg:col-span-5">
                        <ScrollReveal direction="right" delay={350} duration={850}>
                            <div className="bg-slate-950/90 rounded-3xl p-6 border-2 border-slate-800 flex flex-col items-center justify-between shadow-2xl relative overflow-hidden backdrop-blur-xl h-full">

                                <div className="w-full text-left space-y-2 mb-4 border-b border-slate-800 pb-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-extrabold text-[#00A88F] uppercase tracking-wider flex items-center gap-1.5">
                                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse-dot" />
                                            Live Smartphone Mockup
                                        </span>
                                        <span className="text-[10px] text-slate-400 font-mono bg-slate-900 px-2 py-0.5 rounded-md border border-slate-800">
                                            Real Celebration
                                        </span>
                                    </div>
                                    <h3 className="text-2xl font-extrabold text-white font-serif">
                                        {selectedWork.coupleAmharic} ({selectedWork.coupleEnglish})
                                    </h3>
                                    <p className="text-xs text-slate-400 leading-relaxed">
                                        {selectedWork.description}
                                    </p>
                                </div>

                                {/* Mobile Phone Mockup Frame */}
                                <div className="w-full max-w-[320px] bg-slate-900 rounded-[44px] p-3 border-4 border-slate-700 shadow-2xl flex flex-col items-center relative group transition-transform duration-500 hover:scale-[1.02]">
                                    {/* Phone Speaker Notch */}
                                    <div className="w-24 h-4 bg-slate-800 rounded-full mb-2 flex items-center justify-center gap-2 shadow-inner">
                                        <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                                        <div className="w-8 h-1 rounded-full bg-slate-700" />
                                    </div>

                                    {/* 4 TOTALLY DIFFERENT PHONE SCREENS BASED ON THEME */}
                                    {selectedWork.id === "royal-gold" && (
                                        <SalomeDawitMockupScreen work={selectedWork} seconds={seconds} />
                                    )}
                                    {selectedWork.id === "midnight-starry" && (
                                        <MeronAbebeMockupScreen work={selectedWork} seconds={seconds} />
                                    )}
                                    {selectedWork.id === "boho-botanical" && (
                                        <AlmazYonasMockupScreen work={selectedWork} seconds={seconds} />
                                    )}
                                    {selectedWork.id === "modern-minimal" && (
                                        <HanaYosefMockupScreen work={selectedWork} seconds={seconds} />
                                    )}
                                </div>

                                {/* Bottom Mockup Action: Direct Link to Full Live Page */}
                                <div className="w-full pt-4 mt-4 border-t border-slate-800 flex items-center justify-between">
                                    <Link
                                        href={`/invitation/${selectedWork.demoSlug}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-xs text-amber-300 hover:text-amber-200 font-bold flex items-center gap-1.5 transition-colors"
                                    >
                                        <ExternalLink className="w-4 h-4 text-amber-400" />
                                        Open Full Live Page
                                    </Link>

                                    <Link
                                        href="/create"
                                        className="px-5 py-2.5 rounded-full bg-[#00A88F] hover:bg-[#008B76] text-white text-xs font-extrabold shadow-lg hover:shadow-teal-500/30 transition-all flex items-center gap-1.5 btn-shimmer hover:scale-105"
                                    >
                                        <Sparkles className="w-4 h-4 text-white" />
                                        Create Your Invitation
                                    </Link>
                                </div>

                            </div>
                        </ScrollReveal>
                    </div>

                </div>

            </div>
        </section>
    );
}
