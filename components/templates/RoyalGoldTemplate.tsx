"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { InvitationData } from "@/types/invitation";
import {
  Calendar,
  Clock,
  MapPin,
  Heart,
  Share2,
  Sparkles,
  Download,
  ExternalLink,
  Camera,
  Check,
  Send,
  MessageCircle,
  Utensils,
  Music,
  Navigation,
  ChevronUp,
  Maximize2,
  X,
  Volume2,
  VolumeX,
  Eye,
  BookOpen,
  QrCode,
  Copy,
  CheckCircle2,
  Ticket,
  ShieldCheck,
  Play,
  Pause,
  Leaf
} from "lucide-react";
import { generateCouplePassCode, generateGuestCode, generateQrDataUrl } from "@/lib/qr";

function parseCoupleName(raw?: string, defaultEnglish = "Sisay"): { english: string; amharic: string } {
  if (!raw) return { english: defaultEnglish, amharic: "" };
  const trimmed = raw.trim();
  const match = trimmed.match(/^(.*?)\s*[\(\[]\s*(.*?)\s*[\)\]]$/);
  if (match) {
    const p1 = match[1].trim();
    const p2 = match[2].trim();
    const p1IsLatin = /[a-zA-Z]/.test(p1);
    const p2IsLatin = /[a-zA-Z]/.test(p2);
    const english = p1IsLatin ? p1 : (p2IsLatin ? p2 : defaultEnglish);
    const amharic = !p1IsLatin ? p1 : (!p2IsLatin ? p2 : "");
    return { english: english || defaultEnglish, amharic };
  }
  const hasLatin = /[a-zA-Z]/.test(trimmed);
  return {
    english: hasLatin ? trimmed : defaultEnglish,
    amharic: !hasLatin ? trimmed : ""
  };
}

/* =============================================================================
   CURATED PHOTOS + POLAROID COMPONENT
   ============================================================================= */

const CURATED_PHOTOS: {
  src: string;
  label: string;
  caption: string;
  tilt: string;
  wide?: boolean;
  position: string;
}[] = [
    { src: "/weeding.jpg", label: "Holy Matrimony", caption: "Photo #1: Holy Matrimony — Sisay & Rebika", tilt: "rotate-[-2.5deg]", position: "object-top" },
    { src: "/engagment-two.jpg", label: "The Beginning", caption: "Photo #2: The Beginning — First Coffee in Addis Ababa", tilt: "rotate-[1.8deg]", position: "object-top" },
    { src: "/weeding-three.jpg", label: "Holy Vows", caption: "Photo #3: Holy Vows — Forever Devotion", tilt: "rotate-[-1.2deg]", position: "object-top" },
    { src: "/weeding-four.jpg", label: "Sunset Love", caption: "Photo #4: Sunset Romance — Hand in Hand", tilt: "rotate-[2.2deg]", position: "object-top" },
    { src: "/engagment.jpg", label: "The Golden Promise", caption: "Photo #5: The Golden Promise — Sacred Engagement Ring", tilt: "rotate-[-0.8deg]", wide: true, position: "object-center" },
  ];

function PolaroidPhoto({
  photo,
  index,
  onOpen,
}: {
  photo: (typeof CURATED_PHOTOS)[number];
  index: number;
  onOpen: (photo: (typeof CURATED_PHOTOS)[number]) => void;
}) {
  return (
    <figure
      onClick={() => onOpen(photo)}
      className={`group relative cursor-pointer transition-all duration-500 ease-out hover:-translate-y-2 hover:rotate-0 hover:z-20 ${photo.tilt} ${photo.wide ? "w-[92%] sm:w-[62%]" : "w-[46%] sm:w-[30%]"
        }`}
    >
      {/* Gold washi tape */}
      <span
        aria-hidden="true"
        className="absolute -top-2.5 left-1/2 z-10 h-5 w-16 -translate-x-1/2 rotate-[-4deg] bg-gradient-to-r from-amber-300/70 via-amber-200/80 to-amber-400/70 shadow-sm backdrop-blur-[1px]"
      />

      {/* Polaroid frame */}
      <div className="rounded-[4px] bg-[#F7F2E6] p-2 pb-3 shadow-[0_18px_40px_rgba(0,0,0,0.6)] ring-1 ring-amber-400/25 transition-shadow duration-500 group-hover:shadow-[0_26px_60px_rgba(212,175,55,0.25)]">
        <div className="relative aspect-[4/5] overflow-hidden bg-neutral-900">
          <Image
            src={photo.src}
            alt={photo.caption}
            fill
            className={`object-cover ${photo.position} transition-transform duration-700 group-hover:scale-105`}
          />
          {/* Soft warm film overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-amber-950/40 via-transparent to-transparent" />
          <span className="absolute right-2 top-2 rounded-full bg-black/60 p-1 text-white opacity-0 transition-opacity group-hover:opacity-100">
            <Maximize2 className="h-3 w-3" />
          </span>
        </div>

        <figcaption className="pt-2.5 text-center">
          <span className="block font-serif text-sm italic text-neutral-900">{photo.label}</span>
          <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-widest text-neutral-500">
            Photo {index + 1} of 5
          </span>
        </figcaption>
      </div>
    </figure>
  );
}

interface TemplateProps {
  invitation: InvitationData;
}

export default function RoyalGoldTemplate({ invitation }: TemplateProps) {
  const isBasic = invitation.packageId === "basic";
  const isDemo = invitation.id?.startsWith("demo-") || invitation.id === "demo-basic";

  // Dynamic Unified Couple Names & Monogram
  const groom = parseCoupleName(invitation.groomName, "Sisay");
  const bride = parseCoupleName(invitation.brideName, "Rebika");
  const coupleMonogram = `${(groom.english.charAt(0) || "S").toUpperCase()} & ${(bride.english.charAt(0) || "R").toUpperCase()}`;
  const coupleTitleEnglish = `${groom.english.toUpperCase()} & ${bride.english.toUpperCase()}`;
  const coupleTitle = coupleTitleEnglish;
  const coupleTitleAmharic = (groom.amharic && bride.amharic) ? `${groom.amharic} & ${bride.amharic}` : "";
  const coupleDisplayName = `${groom.english} & ${bride.english}`;
  const couplePassCode = generateCouplePassCode(bride.english, groom.english, invitation.weddingDate);

  // RSVP & Unique QR Pass State
  const [rsvpName, setRsvpName] = useState("");
  const [rsvpAttendance, setRsvpAttendance] = useState<"Yes" | "No">("Yes");
  const [rsvpRelation, setRsvpRelation] = useState<"Groom's Side" | "Bride's Side" | "Both">("Both");
  const [rsvpMessage, setRsvpMessage] = useState("");
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);
  const [guestTicketCode, setGuestTicketCode] = useState<string>("");
  const [activePassView, setActivePassView] = useState<"couple" | "guest">("couple");
  const [qrCodeUrl, setQrCodeUrl] = useState<string>("");
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [invitationUrl, setInvitationUrl] = useState<string>("");

  const [copiedLink, setCopiedLink] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Gate / Envelope Opening Screen State
  const [gateOpen, setGateOpen] = useState(false);
  const [cardLifting, setCardLifting] = useState(false);

  // Background Music Synthesizer & Floating Equalizer State
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const musicTimerRef = useRef<NodeJS.Timeout | null>(null);

  const toggleMusic = () => {
    if (isPlayingMusic) {
      if (musicTimerRef.current) clearInterval(musicTimerRef.current);
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        audioCtxRef.current.close().catch(() => { });
        audioCtxRef.current = null;
      }
      setIsPlayingMusic(false);
    } else {
      try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        if (!AudioContextClass) return;
        const ctx = new AudioContextClass();
        audioCtxRef.current = ctx;

        // Royal Wedding Golden Chimes (F#4, A#4, C#5, D#5, F#5)
        const notes = [369.99, 466.16, 554.37, 622.25, 739.99, 622.25, 554.37, 466.16];
        let noteIdx = 0;

        const playPluck = (freq: number) => {
          if (!audioCtxRef.current || audioCtxRef.current.state === "closed") return;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, ctx.currentTime);
          const now = ctx.currentTime;
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.exponentialRampToValueAtTime(0.08, now + 0.04);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 2.0);
        };

        playPluck(notes[0]);
        playPluck(notes[2] / 2);

        musicTimerRef.current = setInterval(() => {
          noteIdx = (noteIdx + 1) % notes.length;
          playPluck(notes[noteIdx]);
          if (noteIdx % 4 === 0) playPluck(notes[0] / 2);
        }, 650);

        setIsPlayingMusic(true);
      } catch (err) {
        console.error("Music error:", err);
      }
    }
  };

  const [lang, setLang] = useState<"en" | "am">("en");

  const handleOpenGate = () => {
    setCardLifting(true);
    // Music is only available in Standard & Ultimate packages (NOT Basic)
    if (!isBasic && !isPlayingMusic) {
      setTimeout(() => toggleMusic(), 350);
    }
    setTimeout(() => {
      setGateOpen(true);
      setCardLifting(false);
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, 950);
  };

  // Fullscreen Photo Lightbox State
  const [lightboxPhoto, setLightboxPhoto] = useState<{ src: string; caption: string } | null>(null);

  // Countdown timer state
  const targetDate = invitation.weddingDate || "2026-01-22";
  const [timeLeft, setTimeLeft] = useState({
    days: 278,
    hours: 22,
    minutes: 22,
    seconds: 17
  });

  // Dynamically generate high-res QR code for this specific couple or guest
  useEffect(() => {
    const origin = typeof window !== "undefined" ? window.location.origin : "https://tiri-events.com";
    const link = `${origin}/invitation/${invitation.id || "demo-basic"}`;
    setInvitationUrl(link);

    const payload = (rsvpSubmitted && guestTicketCode && activePassView === "guest")
      ? `${link}?ticket=${guestTicketCode}&guest=${encodeURIComponent(rsvpName.trim())}`
      : link;

    generateQrDataUrl(payload, { width: 500 }).then((dataUrl) => {
      setQrCodeUrl(dataUrl);
    });
  }, [invitation.id, rsvpSubmitted, guestTicketCode, rsvpName, activePassView]);

  useEffect(() => {
    const calculateTime = () => {
      const destination = new Date(targetDate).getTime();
      const now = new Date().getTime();
      const difference = destination - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);

    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      clearInterval(interval);
      window.removeEventListener("scroll", handleScroll);
      if (musicTimerRef.current) clearInterval(musicTimerRef.current);
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        audioCtxRef.current.close().catch(() => { });
      }
    };
  }, [targetDate]);

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleShare = () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(invitationUrl || window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 3000);
    }
  };

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpName.trim()) return;
    const ticket = generateGuestCode(invitation.brideName, invitation.groomName);
    setGuestTicketCode(ticket);
    setRsvpSubmitted(true);
    setActivePassView("guest");

    // Scroll smoothly to the personalized pass section
    setTimeout(() => {
      const passElem = document.getElementById("wedding-pass-section");
      if (passElem) {
        passElem.scrollIntoView({ behavior: "smooth" });
      }
    }, 300);
  };

  const handleDownloadPass = () => {
    if (!qrCodeUrl) return;
    const link = document.createElement("a");
    const nameSlug = (activePassView === "guest" && rsvpName)
      ? rsvpName.trim().replace(/\s+/g, "-")
      : `${groom.english}-and-${bride.english}`;
    link.download = `Wedding-Pass-${nameSlug}.png`;
    link.href = qrCodeUrl;
    link.click();
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  // January 2026 Calendar Grid (matches reference screenshot exactly)
  const januaryDays = [
    null, null, null, null, 1, 2, 3,
    4, 5, 6, 7, 8, 9, 10,
    11, 12, 13, 14, 15, 16, 17,
    18, 19, 20, 21, 22, 23, 24,
    25, 26, 27, 28, 29, 30, 31
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-amber-500 selection:text-black relative overflow-x-hidden">

      {/* =========================================================================
          FIXED ATMOSPHERIC COUPLE BACKGROUND IMAGE ACROSS ENTIRE INVITATION
          (Cinematic slow pan & zoom with deep luxury gold & obsidian vignette)
          ========================================================================= */}
      <div className="fixed inset-0 pointer-events-none -z-20 overflow-hidden">
        <Image
          src="/weeding-four.jpg"
          alt="Sisay & Rebika Ambient Background"
          fill
          priority
          className="object-cover object-center filter brightness-[0.72] contrast-110 saturate-[0.88] opacity-25 animate-ken-burns"
        />
        {/* Obsidian & Gold Radial Gradient Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/80 to-black/92 backdrop-blur-[0.5px]" />
      </div>

      {/* Floating Animated Golden Light Particles & Sparkles */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden opacity-60">
        <div className="absolute top-16 left-8 text-amber-400 animate-petal-1">
          <Sparkles className="w-6 h-6 opacity-40 text-amber-300" />
        </div>
        <div className="absolute top-1/4 right-8 text-amber-300 animate-petal-2">
          <Sparkles className="w-7 h-7 opacity-50 text-amber-400" />
        </div>
        <div className="absolute top-1/2 left-6 text-amber-500 animate-petal-1">
          <Heart className="w-5 h-5 opacity-30 text-amber-400 fill-amber-400" />
        </div>
        <div className="absolute top-3/4 right-10 text-amber-400 animate-petal-2">
          <Sparkles className="w-5 h-5 opacity-40 text-amber-300" />
        </div>
        <div className="absolute bottom-24 left-10 text-amber-300 animate-petal-1">
          <Leaf className="w-7 h-7 opacity-35 -rotate-12 text-amber-400" />
        </div>
        <div className="absolute bottom-16 right-16 text-amber-400 animate-petal-2">
          <Sparkles className="w-6 h-6 opacity-40 text-amber-300" />
        </div>
      </div>

      {/* =========================================================================
          ROYAL GOLD ANIMATED GATE / ENVELOPE OPENER
          (Opens like a royal invitation: wax seal unseals, card lift, ambient music)
          ========================================================================= */}
      {!gateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black px-4 py-8 overflow-y-auto transition-all duration-700">
          {/* Cinematic Background Photo of Sisay & Rebika with Slow Ken Burns Pan */}
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
            <Image
              src="/weeding-four.jpg"
              alt="Sisay & Rebika Wedding"
              fill
              priority
              className="object-cover object-center filter brightness-[0.45] contrast-110 scale-105 animate-ken-burns"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/55 to-black/90" />

            {/* Floating Gold Sparkles in Gate */}
            <div className="absolute top-1/4 left-10 text-amber-400 animate-petal-1">
              <Sparkles className="w-6 h-6 opacity-40 text-amber-300" />
            </div>
            <div className="absolute bottom-1/3 right-10 text-amber-400 animate-petal-2">
              <Sparkles className="w-7 h-7 opacity-50 text-amber-400" />
            </div>
          </div>

          <div className="relative z-10 max-w-sm sm:max-w-md w-full flex flex-col items-center text-center my-auto">
            {/* Golden Monogram Crest */}
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-amber-400 bg-gradient-to-b from-amber-400/25 to-black/80 flex items-center justify-center text-amber-300 font-serif font-extrabold text-2xl sm:text-3xl shadow-2xl shadow-amber-500/30 mb-4 ring-4 ring-amber-400/20 animate-pulse">
              {coupleMonogram}
            </div>

            {/* Couple Names with Gold Shimmer */}
            <h1 className="text-3xl sm:text-4xl font-serif font-extrabold text-white tracking-[0.18em] uppercase drop-shadow-xl mb-1">
              <span>{groom.english}</span>
              <span className="text-amber-400 px-2">&</span>
              <span>{bride.english}</span>
            </h1>
            {coupleTitleAmharic && (
              <p className="text-base sm:text-lg font-serif text-amber-300/90 tracking-widest mb-2">
                {coupleTitleAmharic}
              </p>
            )}
            <p className="font-serif italic text-sm text-neutral-300 mb-6">
              Joyfully invite you to celebrate their Holy Matrimony
            </p>

            {/* Royal Gold Envelope Card */}
            <div
              onClick={handleOpenGate}
              className={`cursor-pointer group relative w-full aspect-[4/3] rounded-3xl border border-amber-500/50 bg-gradient-to-b from-neutral-900/95 via-neutral-950 to-black p-4 shadow-[0_25px_60px_rgba(0,0,0,0.8)] flex flex-col items-center justify-between transition-all duration-700 hover:shadow-[0_30px_70px_rgba(212,175,55,0.3)] ring-1 ring-amber-400/20 ${cardLifting ? "animate-card-lift pointer-events-none" : "scale-100 hover:scale-[1.02]"
                }`}
            >
              {/* Inner Invitation Card Peeking Out */}
              <div className="relative w-44 sm:w-52 aspect-[3/4] rounded-t-2xl rounded-b-xl overflow-hidden border-2 border-amber-400/80 shadow-2xl p-1 bg-neutral-900 -mt-10 group-hover:-translate-y-2 transition-transform duration-500">
                <div className="relative w-full h-full rounded-t-xl rounded-b-lg overflow-hidden">
                  <Image
                    src="/weeding.jpg"
                    alt={`${groom.english} & ${bride.english}`}
                    fill
                    priority
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent flex items-end justify-center p-2">
                    <span className="text-[10px] font-mono tracking-widest uppercase text-amber-300 font-bold">
                      January 22, 2026
                    </span>
                  </div>
                </div>
              </div>

              {/* Royal Gold Wax Seal */}
              <div className="w-full flex items-center justify-center pt-2">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-300 via-amber-500 to-amber-700 text-black flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-12 transition-transform ring-4 ring-amber-400/40 font-serif font-black text-xs tracking-wider">
                  <Heart className="w-5 h-5 fill-black stroke-black" />
                </div>
              </div>
            </div>

            {/* CTA Open Button */}
            <button
              onClick={handleOpenGate}
              className="mt-6 px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-500 hover:to-amber-400 text-black font-serif font-bold text-xs tracking-[0.2em] uppercase transition-all duration-300 shadow-xl shadow-amber-500/20 cursor-pointer hover:scale-105 flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-black" />
              Open Wedding Invitation
            </button>

            <button
              onClick={() => {
                setGateOpen(true);
                if (!isBasic && !isPlayingMusic) toggleMusic();
              }}
              className="mt-3 text-neutral-400 hover:text-white text-xs underline font-sans transition-colors cursor-pointer"
            >
              Skip to invitation →
            </button>
          </div>
        </div>
      )}

      {/* FLOATING MUSIC CONTROLLER WITH LIVE EQUALIZER WAVES (Standard & Ultimate Packages only — Not in Basic) */}
      {!isBasic && (
        <div className="fixed bottom-6 left-6 z-40">
          <button
            onClick={toggleMusic}
            className="flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-neutral-900/90 hover:bg-neutral-800 text-amber-300 border border-amber-400/40 shadow-xl backdrop-blur-md transition-all cursor-pointer group"
            title={isPlayingMusic ? "Mute Royal Harp Music" : "Play Royal Harp Music"}
          >
            {isPlayingMusic ? (
              <>
                <div className="flex items-end gap-0.5 h-3.5 w-3.5">
                  <span className="w-0.5 bg-amber-400 rounded-full animate-eq-1" />
                  <span className="w-0.5 bg-amber-300 rounded-full animate-eq-2" />
                  <span className="w-0.5 bg-amber-400 rounded-full animate-eq-3" />
                  <span className="w-0.5 bg-amber-300 rounded-full animate-eq-4" />
                </div>
                <span className="text-[11px] font-serif font-medium hidden sm:inline">Royal Melody</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-neutral-400 group-hover:text-amber-300" />
                <span className="text-[11px] font-serif text-neutral-400 group-hover:text-amber-300 hidden sm:inline">Play Melody</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* EXPANDED CINEMATIC LUXURY CONTAINER (LARGE ROMANCE THEME) */}
      <div className="w-full max-w-4xl mx-auto min-h-screen bg-black/90 backdrop-blur-md text-white relative shadow-2xl flex flex-col border-x border-neutral-900/60 overflow-hidden">

        {/* Top Demo Package Header Banner (Only in demo mode) */}
        {isDemo && (
          <div className="bg-neutral-950/95 border-b border-amber-500/30 text-amber-200 px-4 py-2.5 text-xs font-sans flex flex-wrap items-center justify-between gap-3 sticky top-0 z-40 backdrop-blur-md">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold text-[10px] border border-amber-400/40 flex items-center gap-1 shadow-sm">
                <Sparkles className="w-3 h-3 text-amber-300" />
                {isBasic ? "Basic Package • 12,000 ETB" : "Live Package Preview"}
              </span>
              <span className="text-[11px] text-neutral-300 hidden md:inline">
                {isBasic ? "1 Wedding Event (ሰርግ ብቻ) • 5 Couple Photos • Love Story • Online RSVP • Live Countdown • GPS" : "Full Luxury Wedding Experience"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href="/#pricing"
                className="px-3 py-1 rounded-full bg-neutral-900 border border-neutral-700 text-neutral-300 text-[11px] hover:text-white transition-colors"
              >
                ← Back to Pricing
              </Link>
              <Link
                href={`/create?package=${invitation.packageId || "basic"}`}
                className="px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-extrabold text-[11px] shadow transition-all cursor-pointer"
              >
                Choose Basic Plan (12,000 ETB)
              </Link>
            </div>
          </div>
        )}

        {/* Language Switcher Pill (Basic Package Feature: English or Amharic Invitation) */}
        <div className="w-full flex items-center justify-center pt-3 pb-1">
          <div className="inline-flex items-center p-1 rounded-full bg-neutral-900/90 border border-amber-400/40 shadow-lg text-xs font-serif backdrop-blur-md">
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-3.5 py-1 rounded-full transition-all cursor-pointer ${lang === "en"
                ? "bg-gradient-to-r from-amber-400 to-amber-500 text-black font-bold shadow-md"
                : "text-neutral-400 hover:text-white"
                }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLang("am")}
              className={`px-3.5 py-1 rounded-full transition-all cursor-pointer ${lang === "am"
                ? "bg-gradient-to-r from-amber-400 to-amber-500 text-black font-bold shadow-md"
                : "text-neutral-400 hover:text-white"
                }`}
            >
              አማርኛ
            </button>
          </div>
        </div>

        {/* SECTION 1: GRAND CINEMATIC HERO & WELCOME (LARGE VIEWPORT WITH FULL VISIBLE COUPLE) */}
        <section className="relative w-full bg-black flex flex-col items-center">
          {/* Full-Height Cinematic Photo Frame - Couple is centered, faces and tiara fully visible! */}
          <div
            onClick={() => setLightboxPhoto({ src: "/weeding.jpg", caption: "Photo #1: Sisay & Rebika — Celebrating Holy Matrimony" })}
            className="relative w-full h-[65vh] sm:h-[80vh] min-h-[500px] overflow-hidden bg-black cursor-pointer group"
            title="Click to view full photo in high resolution"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/weeding.jpg"
              alt="Sisay & Rebika Wedding Portrait"
              className="w-full h-full object-cover object-[center_28%] filter brightness-95 contrast-105 group-hover:scale-105 transition-transform duration-1000"
            />
            {/* Smooth Romantic Gradient Transition into Black */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent" />

            {/* Fullscreen Zoom Pill in Corner */}
            <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white/90 text-xs flex items-center gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
              <Maximize2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Photo 1 of 5 • Zoom</span>
            </div>
          </div>

          {/* Majestic Typography Under Photo */}
          <div className="relative z-10 w-full px-6 pt-4 pb-8 text-center space-y-4 max-w-2xl mx-auto">
            {/* Golden Monogram Emblem */}
            <div className="w-16 h-16 rounded-full border-2 border-amber-400 bg-gradient-to-b from-amber-400/20 to-black/80 mx-auto flex items-center justify-center text-amber-300 font-serif font-extrabold text-xl shadow-xl shadow-amber-500/20">
              {coupleMonogram}
            </div>

            <div className="space-y-1">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-white tracking-[0.2em] leading-tight drop-shadow-xl uppercase">
                {coupleTitleEnglish}
              </h1>

              {coupleTitleAmharic && (
                <p className="text-base sm:text-xl font-serif text-amber-300/90 tracking-widest">
                  {coupleTitleAmharic}
                </p>
              )}
            </div>

            <p className="text-xs sm:text-sm font-sans tracking-[0.3em] text-neutral-300 font-medium uppercase">
              {lang === "am" ? "የቅዱስ ጋብቻ ጥሪ" : "ARE GETTING MARRIED !"}
            </p>

            <div className="pt-1">
              <span className="text-xs sm:text-sm font-mono tracking-widest text-amber-300 font-semibold uppercase">
                {targetDate ? new Date(targetDate).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }).toUpperCase() : "JANUARY 22TH 2026"}
              </span>
              <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mt-2" />
            </div>
          </div>

          {/* DEAR FAMILIES AND FRIENDS */}
          <div className="w-full px-6 py-8 text-center space-y-4 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-serif font-extrabold tracking-wider bg-gradient-to-r from-[#F7D070] via-[#E2A63B] to-[#C48820] bg-clip-text text-transparent">
              {lang === "am" ? "የተከበራችሁ ቤተሰቦቻችንና ወዳጆቻችን" : "DEAR FAMILIES AND FRIENDS"}
            </h2>

            <div className="space-y-3 text-sm sm:text-base text-neutral-200 leading-relaxed font-sans max-w-lg mx-auto">
              <p>
                {lang === "am"
                  ? `ከቤተሰቦቻቸው ጋር በመሆን፣ ${coupleDisplayName} በሠርጋቸው ቀን አብረዋቸው እንዲያከብሩ በታላቅ ደስታና ክብር ይጋብዛሉ!`
                  : `Together with their families, ${coupleDisplayName} joyfully invite you to celebrate their wedding day!`}
              </p>
              <p className="text-neutral-400 text-xs sm:text-sm">
                {lang === "am"
                  ? `በሒልተን ኢንተርናሽናል ሆቴል ግራንድ ቦልሩም (Hilton Grand Ballroom) በክብር እንጠብቃችኋለን።`
                  : `Join us as we say “I do” at the ${invitation.venueName || "Hilton International Hotel Grand Ballroom, Addis Ababa"}.`}
              </p>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION: OUR LOVE STORY & 5 CURATED COUPLE PHOTOS
            (Basic Package Feature: "5 Couple Photos & Love Story Section")
            ========================================================================= */}
        <section className="relative w-full bg-black py-10 px-4 flex flex-col items-center">
          <div className="w-full max-w-2xl rounded-3xl bg-neutral-950 border border-neutral-800 p-6 sm:p-10 shadow-2xl space-y-6 text-center relative overflow-hidden">
            {/* Top Amber Ambient Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-32 bg-amber-500/10 blur-[80px] rounded-full pointer-events-none" />

            {/* Badge & Title */}
            <div className="space-y-1.5 relative z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-[10px] font-mono font-bold uppercase tracking-widest text-amber-300">
                <Heart className="w-3 h-3 fill-amber-400 text-amber-400" />
                {lang === "am" ? "የፍቅር ታሪካችን • የጥንዶቹ 5 ፎቶዎች" : "OUR LOVE STORY • 5 COUPLE PHOTOS"}
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif font-extrabold tracking-widest bg-gradient-to-r from-[#F7D070] via-[#E2A63B] to-[#C48820] bg-clip-text text-transparent">
                {lang === "am" ? "የፍቅር ጉዟችን" : "HOW OUR LOVE BEGAN"}
              </h2>
            </div>

            {/* Scripture Quote */}
            <div className="relative z-10 max-w-lg mx-auto py-1">
              <p className="font-serif italic text-amber-200/90 text-sm sm:text-base leading-relaxed">
                {invitation.scripture || "“ስለዚህ ሰው አባቱንና እናቱን ይተዋል፥ ከሚስቱም ጋር ይተባበራል፥ ሁለቱም አንድ ሥጋ ይሆናሉ።” (ማቴዎስ 19:5)"}
              </p>
              <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-amber-400/60 to-transparent mx-auto mt-3" />
            </div>

            {/* Narrative text */}
            <div className="relative z-10 text-xs sm:text-sm text-neutral-300 leading-relaxed font-sans max-w-lg mx-auto space-y-2">
              <p>
                {invitation.loveStory ||
                  (lang === "am"
                    ? "በአዲስ አበባ ከተማ ከመጀመሪያው የቡና ስብሰባችን ጀምሮ እስከ ወርቃማው የጋብቻ ቃል ኪዳናችን ድረስ፣ ፍቅራችን በእምነት፣ በቤተሰብ እና በጋራ ፍቅር ተመርቷል። ዛሬ በሒልተን ሆቴል ቅዱስ ጋብቻችንን ስናከብር ከልብ የተሞላ ደስታ ይሰማናል።"
                    : "From our first coffee in Addis Ababa to our golden engagement, our love has been guided by faith, family, and shared devotion. We are blessed to unite our lives in holy matrimony at Hilton International.")}
              </p>
            </div>

            {/* Couple Signature */}
            <div className="relative z-10 pt-1 flex items-center justify-center gap-2 text-amber-300 font-serif italic text-sm sm:text-base">
              <span>{groom.english}</span>
              <Heart className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{bride.english}</span>
            </div>

            {/* Curated 5 Photos — polaroid film strip */}
            <div className="relative z-10 pt-6 border-t border-neutral-800">
              <div className="flex items-center justify-between mb-6 text-left">
                <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-bold flex items-center gap-1.5">
                  <Camera className="w-3.5 h-3.5" />
                  {lang === "am" ? "የጥንዶቹ 5 ፎቶዎች (መሰረታዊ ፓኬጅ)" : "5 Curated Photos (Basic Plan)"}
                </span>
                <span className="text-[10px] text-amber-300/80 font-mono bg-amber-950/40 px-2 py-0.5 rounded-full border border-amber-500/30 font-bold">
                  5 / 5 Photos Included
                </span>
              </div>

              <div className="flex flex-wrap justify-center gap-x-4 gap-y-8 sm:gap-x-6 px-1">
                {CURATED_PHOTOS.map((photo, i) => (
                  <PolaroidPhoto
                    key={photo.src}
                    photo={photo}
                    index={i}
                    onOpen={(p) => setLightboxPhoto({ src: p.src, caption: p.caption })}
                  />
                ))}
              </div>

              <p className="text-[11px] text-neutral-400 font-mono pt-6 text-center">
                ✦ {lang === "am" ? "ፎቶዎችን በትልቅ ለማየት ይጫኑ" : "Tap any photo to view in high-resolution fullscreen"}
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 2: SAVE THE DATE & CALENDAR CARD (EXPANDED & UNIQUE) */}
        <section className="relative w-full bg-black py-10 px-4 flex flex-col items-center space-y-8">
          <div className="text-center space-y-2">
            <span className="text-[11px] font-mono tracking-widest uppercase text-amber-400">
              Mark Your Calendar
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold tracking-[0.15em] text-white">
              SAVE THE DATE
            </h2>
          </div>

          {/* Calendar Card with Couple Photo Softly in Background */}
          <div className="relative w-full max-w-md rounded-3xl overflow-hidden border border-neutral-800 p-6 sm:p-8 bg-neutral-950/80 shadow-2xl">
            {/* Background Image of Couple with Overlay */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-25 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/weeding-three.jpg"
                alt="Calendar Backdrop"
                className="w-full h-full object-cover object-top filter blur-[1px]"
              />
              <div className="absolute inset-0 bg-black/60" />
            </div>

            {/* Calendar Grid */}
            <div className="relative z-10 space-y-5">
              {/* Days of Week Header */}
              <div className="grid grid-cols-7 gap-1 text-center text-[10px] sm:text-xs font-mono tracking-widest text-neutral-400 font-bold border-b border-neutral-800 pb-3">
                <span>SUN</span>
                <span>MON</span>
                <span>TUE</span>
                <span>WED</span>
                <span>THU</span>
                <span>FRI</span>
                <span>SAT</span>
              </div>

              {/* Days Grid */}
              <div className="grid grid-cols-7 gap-y-3 gap-x-1 text-center text-xs sm:text-sm">
                {januaryDays.map((day, idx) => {
                  if (day === null) {
                    return <div key={idx} className="h-9" />;
                  }

                  const isWeddingDay = day === 22;

                  return (
                    <div key={idx} className="h-9 flex items-center justify-center">
                      {isWeddingDay ? (
                        <div className="relative flex items-center justify-center w-9 h-9">
                          {/* Golden Heart Outline (exact match for reference screenshot) */}
                          <svg
                            className="absolute inset-0 w-9 h-9 text-amber-400 stroke-amber-400 fill-none animate-pulse"
                            viewBox="0 0 24 24"
                            strokeWidth="1.8"
                          >
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                          <span className="relative z-10 text-amber-200 font-bold text-xs sm:text-sm">
                            {day}
                          </span>
                        </div>
                      ) : (
                        <span className="text-neutral-300 font-medium">
                          {day}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Date text under calendar */}
              <div className="pt-3 text-center">
                <p className="text-xs sm:text-sm font-mono font-bold tracking-widest text-white">
                  JANUARY 22TH, 2026
                </p>
                <div className="w-36 h-0.5 bg-amber-400 mx-auto mt-2" />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: EVENT TIMELINE & HILTON VENUE (SPACIOUS 2-COLUMN LUXURY CARD) */}
        <section className="relative w-full bg-black py-10 px-4 flex flex-col items-center">
          <div className="w-full max-w-2xl rounded-3xl bg-neutral-950 border border-neutral-800 p-6 sm:p-10 shadow-2xl space-y-8">
            <div className="text-center space-y-1">
              <span className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-amber-400 font-bold">
                {lang === "am" ? "1 የሰርግ ስነ-ስርዓትና አዳራሽ (ሰርግ ብቻ)" : "1 WEDDING EVENT & VENUE (ሰርግ ብቻ)"}
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif font-extrabold tracking-widest bg-gradient-to-r from-[#F7D070] via-[#E2A63B] to-[#C48820] bg-clip-text text-transparent">
                {lang === "am" ? "የሰርግ ቀን መርሃ ግብር" : "EVENT TIMELINE"}
              </h2>
            </div>

            {/* 2-Column Schedule with Icons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs sm:text-sm">
              {/* Left Column */}
              <div className="space-y-6">
                {/* Item 1: Lunch */}
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-amber-400/40 transition-colors">
                  <span className="font-mono text-neutral-300 text-xs w-24 shrink-0">
                    11:00 – 1:00
                  </span>
                  <div className="w-9 h-9 rounded-full bg-amber-500/15 border border-amber-400/40 flex items-center justify-center text-amber-400 shrink-0">
                    <Utensils className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-white leading-none">Lunch Program</p>
                    <p className="text-[11px] text-amber-300/80 mt-1">የምሳ ግብዣ</p>
                  </div>
                </div>

                {/* Item 2: Photo */}
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-amber-400/40 transition-colors">
                  <span className="font-mono text-neutral-300 text-xs w-24 shrink-0">
                    2:10 – 3:00
                  </span>
                  <div className="w-9 h-9 rounded-full bg-amber-500/15 border border-amber-400/40 flex items-center justify-center text-amber-400 shrink-0">
                    <Camera className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-white leading-none">Photo Session</p>
                    <p className="text-[11px] text-amber-300/80 mt-1">የፎቶ ፕሮግራም</p>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                {/* Item 3: Ceremony */}
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-amber-400/40 transition-colors">
                  <span className="font-mono text-neutral-300 text-xs w-24 shrink-0">
                    1:10 – 2:00
                  </span>
                  <div className="w-9 h-9 rounded-full bg-amber-500/15 border border-amber-400/40 flex items-center justify-center text-amber-400 shrink-0">
                    <Heart className="w-4 h-4 fill-amber-400 text-amber-400" />
                  </div>
                  <div>
                    <p className="font-bold text-white leading-none">Wedding Ceremony</p>
                    <p className="text-[11px] text-amber-300/80 mt-1">የጋብቻ ስነ-ስርዓት</p>
                  </div>
                </div>

                {/* Item 4: Dancing */}
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-amber-400/40 transition-colors">
                  <span className="font-mono text-neutral-300 text-xs w-24 shrink-0">
                    3:10 – 5:00
                  </span>
                  <div className="w-9 h-9 rounded-full bg-amber-500/15 border border-amber-400/40 flex items-center justify-center text-amber-400 shrink-0">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                  </div>
                  <div>
                    <p className="font-bold text-white leading-none">Dancing &amp; Celebration</p>
                    <p className="text-[11px] text-amber-300/80 mt-1">ጭፈራ እና ደስታ</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Venue & Google Maps GPS Button */}
            <div className="pt-4 border-t border-neutral-900 text-center space-y-3">
              <div className="space-y-1">
                <p className="text-sm font-serif font-bold text-white flex items-center justify-center gap-2">
                  <MapPin className="w-4 h-4 text-amber-400" />
                  Hilton International Hotel, Grand Ballroom
                </p>
                <p className="text-xs text-neutral-400">
                  Menelik II Avenue, Kirkos Sub-City, Addis Ababa, Ethiopia
                </p>
              </div>

              <a
                href={invitation.googleMapsUrl || "https://maps.google.com/?q=Hilton+Addis+Ababa"}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-extrabold text-xs shadow-lg transition-all cursor-pointer"
              >
                <Navigation className="w-4 h-4 fill-black text-black" />
                Open Google Maps GPS Navigation
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* SECTION 4: MARRIED LIFE TOGETHER ❤️‍🔥 OVER REAL ENGAGEMENT RING (EXPANDED & POWERFUL) */}
        <section className="relative w-full h-[50vh] sm:h-[60vh] min-h-[420px] overflow-hidden flex flex-col items-center justify-center text-center p-6 bg-black">
          {/* Background Image: Couple's Actual Engagement Ring on Clasped Hands */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/engagment.jpg"
              alt="Engagement Ring"
              className="w-full h-full object-cover object-center filter brightness-[0.45] contrast-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
          </div>

          {/* Heading: MARRIED LIFE TOGETHER ❤️‍🔥 */}
          <div className="relative z-10 space-y-6 max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white tracking-wide drop-shadow-xl flex items-center justify-center gap-2">
              MARRIED LIFE TOGETHER <span className="text-red-500">❤️‍🔥</span>
            </h2>

            {/* Countdown Numbers directly on the photo */}
            <div className="grid grid-cols-4 gap-4 sm:gap-8 pt-2">
              <div className="text-center p-3 rounded-2xl bg-black/40 backdrop-blur-sm border border-white/10">
                <span className="block font-serif text-3xl sm:text-5xl font-extrabold text-white drop-shadow-md">
                  {timeLeft.days}
                </span>
                <span className="text-[10px] sm:text-xs uppercase tracking-widest text-neutral-300 font-mono mt-1 block">
                  DAYS
                </span>
              </div>

              <div className="text-center p-3 rounded-2xl bg-black/40 backdrop-blur-sm border border-white/10">
                <span className="block font-serif text-3xl sm:text-5xl font-extrabold text-white drop-shadow-md">
                  {timeLeft.hours}
                </span>
                <span className="text-[10px] sm:text-xs uppercase tracking-widest text-neutral-300 font-mono mt-1 block">
                  HOURS
                </span>
              </div>

              <div className="text-center p-3 rounded-2xl bg-black/40 backdrop-blur-sm border border-white/10">
                <span className="block font-serif text-3xl sm:text-5xl font-extrabold text-white drop-shadow-md">
                  {timeLeft.minutes}
                </span>
                <span className="text-[10px] sm:text-xs uppercase tracking-widest text-neutral-300 font-mono mt-1 block">
                  MINUTES
                </span>
              </div>

              <div className="text-center p-3 rounded-2xl bg-black/40 backdrop-blur-sm border border-white/10">
                <span className="block font-serif text-3xl sm:text-5xl font-extrabold text-white drop-shadow-md">
                  {timeLeft.seconds}
                </span>
                <span className="text-[10px] sm:text-xs uppercase tracking-widest text-neutral-300 font-mono mt-1 block">
                  SECONDS
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: JOIN US - RSVP FORM (SPACIOUS & ELEGANT) */}
        <section className="relative w-full bg-black py-12 px-6 flex flex-col items-center">
          <div className="w-full max-w-lg space-y-6 p-6 sm:p-10 rounded-3xl bg-neutral-950 border border-neutral-800 shadow-2xl">
            <div className="text-center space-y-1">
              <span className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-amber-400">
                Attendance Confirmation
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif font-extrabold tracking-widest bg-gradient-to-r from-[#F7D070] via-[#E2A63B] to-[#C48820] bg-clip-text text-transparent">
                JOIN US
              </h2>
            </div>

            {rsvpSubmitted ? (
              <div className="p-8 rounded-2xl bg-neutral-900 border border-amber-400 text-center space-y-3">
                <div className="w-14 h-14 rounded-full bg-amber-400/20 border border-amber-400 mx-auto flex items-center justify-center text-amber-300">
                  <Check className="w-7 h-7" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-amber-200">
                  Thank You, {rsvpName}!
                </h3>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  Your RSVP response has been confirmed. We look forward to celebrating together on January 22th, 2026 at Hilton Addis Ababa!
                </p>
                <button
                  type="button"
                  onClick={() => setRsvpSubmitted(false)}
                  className="text-xs text-amber-400 underline pt-2 cursor-pointer"
                >
                  Edit your response
                </button>
              </div>
            ) : (
              <form onSubmit={handleRsvpSubmit} className="space-y-5 text-left">
                {/* NAME * */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-white uppercase tracking-wider">
                    NAME *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={rsvpName}
                    onChange={(e) => setRsvpName(e.target.value)}
                    className="w-full bg-white text-black px-4 py-3.5 rounded-xl text-sm font-sans placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-sm"
                  />
                </div>

                {/* WILL YOU ATTEND THE WEDDING? * */}
                <div className="space-y-2 pt-1">
                  <label className="block text-xs font-bold text-white uppercase tracking-wider">
                    Will you attend the wedding? *
                  </label>
                  <div className="flex items-center gap-8">
                    <label className="flex items-center gap-2 text-sm text-neutral-200 cursor-pointer">
                      <input
                        type="radio"
                        name="attendance"
                        value="Yes"
                        checked={rsvpAttendance === "Yes"}
                        onChange={() => setRsvpAttendance("Yes")}
                        className="w-4 h-4 accent-amber-500"
                      />
                      <span>Yes, with pleasure</span>
                    </label>
                    <label className="flex items-center gap-2 text-sm text-neutral-200 cursor-pointer">
                      <input
                        type="radio"
                        name="attendance"
                        value="No"
                        checked={rsvpAttendance === "No"}
                        onChange={() => setRsvpAttendance("No")}
                        className="w-4 h-4 accent-amber-500"
                      />
                      <span>Regretfully decline</span>
                    </label>
                  </div>
                </div>

                {/* HOW ARE YOU RELATED TO THE BRIDE OR GROOM? */}
                <div className="space-y-2 pt-1">
                  <label className="block text-xs font-bold text-white uppercase tracking-wider">
                    HOW ARE YOU RELATED TO THE BRIDE OR GROOM?
                  </label>
                  <div className="flex flex-wrap items-center gap-6">
                    <label className="flex items-center gap-2 text-sm text-neutral-200 cursor-pointer">
                      <input
                        type="radio"
                        name="relation"
                        value="Groom's Side"
                        checked={rsvpRelation === "Groom's Side"}
                        onChange={() => setRsvpRelation("Groom's Side")}
                        className="w-4 h-4 accent-amber-500"
                      />
                      <span>Groom&apos;s Side</span>
                    </label>
                    <label className="flex items-center gap-2 text-sm text-neutral-200 cursor-pointer">
                      <input
                        type="radio"
                        name="relation"
                        value="Bride's Side"
                        checked={rsvpRelation === "Bride's Side"}
                        onChange={() => setRsvpRelation("Bride's Side")}
                        className="w-4 h-4 accent-amber-500"
                      />
                      <span>Bride&apos;s Side</span>
                    </label>
                    <label className="flex items-center gap-2 text-sm text-neutral-200 cursor-pointer">
                      <input
                        type="radio"
                        name="relation"
                        value="Both"
                        checked={rsvpRelation === "Both"}
                        onChange={() => setRsvpRelation("Both")}
                        className="w-4 h-4 accent-amber-500"
                      />
                      <span>Both Sides</span>
                    </label>
                  </div>
                </div>

                {/* MESSAGE FOR COUPLE */}
                <div className="space-y-1.5 pt-1">
                  <label className="block text-xs font-bold text-white uppercase tracking-wider">
                    MESSAGE FOR {coupleTitleEnglish}
                  </label>
                  <textarea
                    rows={3}
                    placeholder={`Send your warm blessings & congratulations to ${coupleDisplayName}...`}
                    value={rsvpMessage}
                    onChange={(e) => setRsvpMessage(e.target.value)}
                    className="w-full bg-white text-black px-4 py-3.5 rounded-xl text-sm font-sans placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-sm"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-black font-extrabold text-sm uppercase tracking-wider shadow-xl hover:brightness-110 active:scale-98 transition-all cursor-pointer mt-2"
                >
                  Submit RSVP Attendance
                </button>
              </form>
            )}
          </div>
        </section>

        {/* SECTION 6: UNIQUE WEDDING INVITATION PASS WITH QR CODE */}
        <section id="wedding-pass-section" className="relative w-full bg-black py-12 px-4 sm:px-6 flex flex-col items-center">
          <div className="w-full max-w-md rounded-3xl border-2 border-amber-400/90 p-6 sm:p-8 bg-gradient-to-b from-neutral-950 via-black to-neutral-950 text-center space-y-5 shadow-2xl relative overflow-hidden">

            {/* Corner Decorative Star Flares */}
            <div className="absolute top-3 left-3 text-amber-400/50 text-xs font-mono">✦</div>
            <div className="absolute top-3 right-3 text-amber-400/50 text-xs font-mono">✦</div>
            <div className="absolute bottom-3 left-3 text-amber-400/50 text-xs font-mono">✦</div>
            <div className="absolute bottom-3 right-3 text-amber-400/50 text-xs font-mono">✦</div>

            {/* Interactive Toggle if RSVP Submitted */}
            {rsvpSubmitted && (
              <div className="flex items-center justify-center gap-1.5 p-1 bg-neutral-900/90 border border-amber-500/30 rounded-full w-max mx-auto text-[11px] shadow-inner">
                <button
                  type="button"
                  onClick={() => setActivePassView("guest")}
                  className={`px-3.5 py-1 rounded-full font-bold transition-all cursor-pointer ${activePassView === "guest"
                    ? "bg-amber-400 text-black shadow-md"
                    : "text-neutral-400 hover:text-white"
                    }`}
                >
                  My Guest Pass
                </button>
                <button
                  type="button"
                  onClick={() => setActivePassView("couple")}
                  className={`px-3.5 py-1 rounded-full font-bold transition-all cursor-pointer ${activePassView === "couple"
                    ? "bg-amber-400 text-black shadow-md"
                    : "text-neutral-400 hover:text-white"
                    }`}
                >
                  Couple Master Pass
                </button>
              </div>
            )}

            {/* Pass Header */}
            <div className="space-y-1.5">
              <span className="text-[10px] tracking-widest font-mono uppercase text-amber-400 font-extrabold flex items-center justify-center gap-1.5">
                <Sparkles className="w-3 h-3 text-amber-400" />
                {activePassView === "guest" && rsvpSubmitted ? "PERSONALIZED GUEST ENTRANCE PASS" : "OFFICIAL DIGITAL WEDDING PASS"}
              </span>

              <h2 className="text-xl sm:text-2xl font-serif font-extrabold tracking-widest text-amber-300 uppercase">
                {activePassView === "guest" && rsvpSubmitted ? rsvpName : coupleTitleEnglish}
              </h2>

              {activePassView !== "guest" && coupleTitleAmharic && (
                <p className="text-sm font-serif text-amber-200/90 tracking-wider">
                  {coupleTitleAmharic}
                </p>
              )}

              <p className="text-xs text-neutral-300">
                {activePassView === "guest" && rsvpSubmitted
                  ? `Admit: 1 Guest • ${rsvpRelation} • Status: Attending (${rsvpAttendance})`
                  : `${coupleDisplayName} Wedding • ${invitation.venueName || "Hilton International Hotel"}`}
              </p>
            </div>

            {/* Crisp High-Res QR Code Card with Luxury Gold Border & Monogram */}
            <div className="relative w-60 h-60 mx-auto bg-white p-3.5 rounded-2xl shadow-2xl border-2 border-amber-400 flex flex-col items-center justify-center group">
              {qrCodeUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={qrCodeUrl}
                  alt={`Unique Wedding QR Pass for ${activePassView === "guest" ? rsvpName : coupleTitleEnglish}`}
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-neutral-400 gap-2">
                  <QrCode className="w-8 h-8 text-amber-500 animate-spin" />
                  <span className="text-xs">Generating Unique QR...</span>
                </div>
              )}

              {/* Center Monogram Emblem Badge */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-11 h-11 rounded-full bg-black border-2 border-amber-400 text-amber-300 font-serif font-black text-xs flex items-center justify-center shadow-xl">
                  {coupleMonogram}
                </div>
              </div>
            </div>

            {/* Unique Verification Pass Code Badge */}
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-950/60 border border-amber-400/50 text-amber-300 font-mono font-bold text-xs shadow">
                <span>PASS ID:</span>
                <span className="text-white tracking-widest font-black">
                  {activePassView === "guest" && rsvpSubmitted ? guestTicketCode : couplePassCode}
                </span>
              </div>
              <p className="text-[11px] text-neutral-400 leading-relaxed max-w-xs mx-auto">
                {activePassView === "guest" && rsvpSubmitted
                  ? "Present this QR code to the entrance attendant at Hilton International Addis Ababa for instant ticket check-in."
                  : "Unique dynamic QR code generated specifically for this couple. Save or screenshot to present at venue entrance scanner."}
              </p>
            </div>

            {/* Pass Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleDownloadPass}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-black font-extrabold text-xs uppercase tracking-wider shadow-xl hover:brightness-110 active:scale-95 transition-all cursor-pointer"
              >
                <Download className="w-4 h-4" />
                {downloadSuccess ? "Pass Downloaded!" : "Download Digital Pass"}
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-neutral-900 border border-neutral-700 hover:border-amber-400 text-amber-300 font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                {copiedLink ? "Link Copied!" : "Share Link"}
              </button>
            </div>

          </div>
        </section>

        {/* SECTION 7: SEE U THERE !!! FOOTER */}
        <section className="relative w-full bg-black flex flex-col items-center">
          {/* Couple Photo with warm lighting & click to zoom */}
          <div
            onClick={() => setLightboxPhoto({ src: "/weeding-four.jpg", caption: `See You There! — ${coupleDisplayName}` })}
            className="relative w-full h-[50vh] sm:h-[60vh] min-h-[400px] overflow-hidden bg-black cursor-pointer group"
            title="Click to view full photo"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/weeding-four.jpg"
              alt={`See You There — ${coupleDisplayName}`}
              className="w-full h-full object-cover object-[center_35%] filter brightness-90 group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

            {/* SEE U THERE !!! text over photo */}
            <div className="absolute bottom-6 inset-x-0 text-center">
              <h2 className="text-3xl sm:text-5xl font-serif font-extrabold text-white tracking-widest drop-shadow-xl">
                SEE U THERE !!!
              </h2>
            </div>
          </div>

          {/* Share Links */}
          <div className="w-full px-6 py-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                `Wedding Invitation: ${coupleDisplayName} are getting married! Join us on ${invitation.weddingDate || "January 22th, 2026"} at ${invitation.venueName || "Hilton Addis Ababa"}.\n${invitationUrl}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shadow"
            >
              <MessageCircle className="w-4 h-4" /> Share on WhatsApp
            </a>
            <a
              href={`https://t.me/share/url?url=${encodeURIComponent(invitationUrl)}&text=${encodeURIComponent(`Wedding Invitation: ${coupleDisplayName}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs flex items-center gap-2 shadow"
            >
              <Send className="w-4 h-4" /> Share on Telegram
            </a>
            <button
              onClick={handleShare}
              className="px-5 py-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-amber-300 font-bold text-xs flex items-center gap-2 border border-neutral-700 cursor-pointer"
            >
              <Share2 className="w-4 h-4" /> {copiedLink ? "Link Copied!" : "Copy Link"}
            </button>
          </div>

          {/* Upgrade Banner for Standard Package (Music + Melse) */}
          {isBasic && isDemo && (
            <div className="w-full max-w-xl mx-auto px-4 py-5 my-4 rounded-2xl bg-gradient-to-r from-neutral-950 via-neutral-900 to-neutral-950 border border-amber-500/30 text-center space-y-2">
              <p className="text-xs text-neutral-300 font-sans">
                <strong className="text-amber-300">Need Background Wedding Music &amp; 2 Events (Wedding + Melse)?</strong>
              </p>
              <p className="text-[11px] text-neutral-400 max-w-md mx-auto leading-relaxed">
                The <strong>Standard Package (16,000 ETB)</strong> includes background wedding music (የሰርግ ሙዚቃ), 2 events with traditional Melse, 15 photos, custom couple monogram, and digital gift envelopes.
              </p>
              <div className="pt-1 flex items-center justify-center">
                <Link
                  href="/invitation/demo-boho-botanical?package=standard"
                  target="_blank"
                  className="px-4 py-2 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-extrabold text-xs shadow-md transition-all flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5 text-black" />
                  Explore Standard Plan (with Music &amp; Melse) →
                </Link>
              </div>
            </div>
          )}

          {/* Footer Branding */}
          <div className="w-full pb-10 text-center text-xs text-neutral-500 font-mono">
            Developed by <span className="text-neutral-400 font-semibold">ጥሪ (Tiri)</span>           </div>
        </section>

        {/* FLOATING SCROLL TO TOP BUTTON */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-white text-black shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-transform cursor-pointer border border-neutral-300"
            title="Scroll to Top"
          >
            <ChevronUp className="w-6 h-6 stroke-[2.5]" />
          </button>
        )}

        {/* FULLSCREEN PHOTO LIGHTBOX MODAL */}
        {lightboxPhoto && (
          <div
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-4"
            onClick={() => setLightboxPhoto(null)}
          >
            <button
              onClick={() => setLightboxPhoto(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            <div
              className="relative max-w-2xl w-full max-h-[85vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lightboxPhoto.src}
                alt={lightboxPhoto.caption}
                className="max-h-[75vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl border border-amber-400/40"
              />
              <p className="text-sm font-serif italic text-amber-200 mt-4 text-center">
                {lightboxPhoto.caption}
              </p>
              <button
                onClick={() => setLightboxPhoto(null)}
                className="mt-3 px-5 py-2 rounded-full bg-white/10 text-xs text-neutral-300 hover:text-white"
              >
                Close Fullscreen
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}