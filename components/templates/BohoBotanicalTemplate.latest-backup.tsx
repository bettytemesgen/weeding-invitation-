"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { InvitationData } from "@/types/invitation";
import DigitalCardGenerator from "@/components/invitation/DigitalCardGenerator";
import CashBlessingModal from "@/components/invitation/CashBlessingModal";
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
  Navigation,
  Maximize2,
  X,
  Volume2,
  VolumeX,
  Eye,
  QrCode,
  Copy,
  Ticket,
  ShieldCheck,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Gift,
  FileSpreadsheet,
  Layers,
  Leaf,
  Utensils,
  Music
} from "lucide-react";
import { generateCouplePassCode, generateQrDataUrl } from "@/lib/qr";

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

interface TemplateProps {
  invitation: InvitationData;
}

export default function BohoBotanicalTemplate({ invitation }: TemplateProps) {
  // Gate / Envelope open state
  const [gateOpen, setGateOpen] = useState(false);
  const [cardLifting, setCardLifting] = useState(false);

  // Dynamic Couple Names
  const groom = parseCoupleName(invitation.groomName, "Sisay");
  const bride = parseCoupleName(invitation.brideName, "Rebika");
  const coupleTitleEnglish = `${groom.english} & ${bride.english}`;
  const coupleTitleAmharic = bride.amharic && groom.amharic ? `${groom.amharic} እና ${bride.amharic}` : "ሲሳይ እና ርብቃ";

  // Standard Package 2 Events State
  const [activeEventTab, setActiveEventTab] = useState<"wedding" | "melse">("wedding");
  const [activeVenueTab, setActiveVenueTab] = useState<"wedding" | "melse">("wedding");

  // Love Story Chapter State
  const [activeStoryChapter, setActiveStoryChapter] = useState(0);

  const loveStoryMilestones = [
    {
      year: "2021",
      chapterAmharic: "ምዕራፍ ፩",
      subtitle: "The First Meeting",
      title: "A shared coffee in Addis Ababa",
      titleAmharic: "የመጀመሪያው የቡና ግብዣ እና የማይረሳው ቀን",
      description:
        "An ordinary afternoon turned sacred over coffee outside an Addis café. Conversation turned into hours, eleven blocks walked the wrong direction on purpose.",
      image: "/engagment-two.jpg"
    },
    {
      year: "2023",
      chapterAmharic: "ምዕራፍ ፪",
      subtitle: "Family & Beloved Roots",
      title: "Standing Sunday family dinners",
      titleAmharic: "የእሑድ የቤተሰብ ፍቅር እና የተባረከ አንድነት",
      description:
        "Her family one week, his the next. We embraced beloved traditions, and watched two families unite into one golden heart.",
      image: "/weeding-four.jpg"
    },
    {
      year: "2025",
      chapterAmharic: "ምዕራፍ ፫",
      subtitle: "The Proposal",
      title: "The golden question by the lake",
      titleAmharic: "በውሃው ዳር የተሰጠ ዘላለማዊ ቃል",
      description:
        "Under Bishoftu golden skies, Sisay knelt by the water. With joyful tears, Rebika said yes before he could finish the sentence.",
      image: "/engagment.jpg"
    },
    {
      year: "2026",
      chapterAmharic: "ምዕራፍ ፬",
      subtitle: "Now It's Your Turn",
      title: "Now it's your turn",
      titleAmharic: "አሁን የእናንተ ተራ ነው — በሠርጋችን ላይ እንጠብቃችኋለን",
      description:
        "One sacred weekend, everyone we love in the grand ballroom for our Holy Matrimony & Traditional Melse.",
      image: "/weeding.jpg"
    }
  ];

  // Bilingual Language State
  const [langMode, setLangMode] = useState<"dual" | "am" | "en">("dual");

  // What to Wear Palette Swatches
  const colorSwatches = [
    { name: "Sage Green", nameAmharic: "የወይራ ቅጠል", hex: "#93AC83" },
    { name: "Terracotta", nameAmharic: "ቴራኮታ", hex: "#BC6B4B" },
    { name: "Forest Emerald", nameAmharic: "ኤመራልድ አረንጓዴ", hex: "#064E3B" },
    { name: "Dusty Blue", nameAmharic: "ደብዛዛ ሰማያዊ", hex: "#8AABCC" },
    { name: "Mauve Rose", nameAmharic: "ሮዝ", hex: "#C0A3AE" },
    { name: "Antique Gold / Sand", nameAmharic: "ወርቃማ አሸዋ", hex: "#C9B476" }
  ];
  const [selectedSwatch, setSelectedSwatch] = useState(colorSwatches[0]);

  // Modals
  const [showGiftModal, setShowGiftModal] = useState(false);
  const [showPassModal, setShowPassModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState<string | null>(null);

  // RSVP Form State
  const [rsvpStatus, setRsvpStatus] = useState<"ATTENDING" | "DECLINED" | null>("ATTENDING");
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [plusOnes, setPlusOnes] = useState("0");
  const [dietary, setDietary] = useState("Standard Feast");
  const [guestNote, setGuestNote] = useState("");
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);
  const [isSubmittingRsvp, setIsSubmittingRsvp] = useState(false);

  // QR Code State
  const [coupleQrUrl, setCoupleQrUrl] = useState<string>("");
  const [qrCopied, setQrCopied] = useState(false);
  const [addressCopied1, setAddressCopied1] = useState(false);
  const [addressCopied2, setAddressCopied2] = useState(false);

  // Music Player State & Web Audio Synthesizer
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const musicTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Countdown timer state
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  // Day Timeline ("How the day unfolds") Dynamic Scroll Rail Progress State
  const timelineRef = useRef<HTMLDivElement>(null);
  const [timelineProgress, setTimelineProgress] = useState(15);

  useEffect(() => {
    const handleTimelineScroll = () => {
      if (timelineRef.current) {
        const rect = timelineRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        // As user scrolls through the day timeline section
        const current = windowHeight * 0.7 - rect.top;
        const total = rect.height;
        const pct = Math.min(100, Math.max(10, (current / total) * 100));
        setTimelineProgress(pct);
      }
    };
    window.addEventListener("scroll", handleTimelineScroll, { passive: true });
    handleTimelineScroll();
    return () => window.removeEventListener("scroll", handleTimelineScroll);
  }, []);

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const rawDate = invitation.weddingDate || "2026-01-22";
      let target = new Date(`${rawDate}T11:00:00`);

      // If the target date has passed or is invalid relative to current time,
      // roll forward to the upcoming January 22nd wedding date so countdown actively ticks
      if (isNaN(target.getTime()) || target.getTime() <= now.getTime()) {
        const nextYear = now.getMonth() > 0 || (now.getMonth() === 0 && now.getDate() >= 22)
          ? now.getFullYear() + 1
          : now.getFullYear();
        target = new Date(`${nextYear}-01-22T11:00:00`);
      }

      const diff = Math.max(0, target.getTime() - now.getTime());
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000)
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [invitation.weddingDate]);

  // The 5 Authentic Local Photos of Sisay & Rebika
  const authenticPhotos = [
    {
      url: "/weeding.jpg",
      title: "Sacred Matrimony & Ecclesiastical Blessing",
      titleAmharic: "የጋብቻ ቃል ኪዳን እና ምርቃት",
      caption: "Uniting our hearts in holy devotion at the grand church altar."
    },
    {
      url: "/weeding-three.jpg",
      title: "Radiant Smiles & Everlasting Joy",
      titleAmharic: "የደስታ እና የፍቅር ፈገግታ",
      caption: "Surrounded by family and loved ones celebrating our beginning."
    },
    {
      url: "/weeding-four.jpg",
      title: "Golden Sunset Promise by the Lake",
      titleAmharic: "የፍቅር ቃል ኪዳን በፀሐይ መግቢያ",
      caption: "Hand in hand towards a lifetime of shared dreams and devotion."
    },
    {
      url: "/engagment.jpg",
      title: "Forever Rings of Devotion",
      titleAmharic: "የጋብቻ እና የቃል ኪዳን ቀለበት",
      caption: "A golden symbol of infinite love, unity, and sacred vows."
    },
    {
      url: "/engagment-two.jpg",
      title: "Traditional Engagement & Love Story",
      titleAmharic: "የባህል እጮኝነት እና ጉዞ",
      caption: "Honoring our timeless cultural roots and parents' sacred blessing."
    }
  ];

  // Generate Master Couple QR Pass
  const couplePassCode = generateCouplePassCode(bride.english, groom.english, invitation.weddingDate);
  useEffect(() => {
    const origin = typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
    const verificationUrl = `${origin}/invitation/${invitation.id || "demo-boho-botanical"}?pass=${couplePassCode}&package=standard`;
    generateQrDataUrl(verificationUrl, {
      width: 600,
      darkColor: "#2D2F28",
      lightColor: "#FAF8F5"
    }).then((dataUrl) => setCoupleQrUrl(dataUrl));
  }, [invitation.id, invitation.weddingDate, couplePassCode, bride.english, groom.english]);

  // Web Audio Romantic Ambient Melody Synthesizer (Narcissus Harp/Piano)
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

        // Serene Pentatonic Harp arpeggio: F#4, G#4, A#4, C#5, D#5, F#5
        const notes = [369.99, 415.30, 466.16, 554.37, 622.25, 739.99, 622.25, 554.37];
        let noteIndex = 0;

        const playHarpPluck = (freq: number) => {
          if (!audioCtxRef.current || audioCtxRef.current.state === "closed") return;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();

          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, ctx.currentTime);

          const now = ctx.currentTime;
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.exponentialRampToValueAtTime(0.09, now + 0.05);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.start(now);
          osc.stop(now + 2.0);
        };

        playHarpPluck(notes[0]);
        playHarpPluck(notes[3] / 2);

        musicTimerRef.current = setInterval(() => {
          noteIndex = (noteIndex + 1) % notes.length;
          playHarpPluck(notes[noteIndex]);
          if (noteIndex % 4 === 0) {
            playHarpPluck(notes[0] / 2);
          }
        }, 600);

        setIsPlayingMusic(true);
      } catch (err) {
        console.error("Audio init error:", err);
      }
    }
  };

  useEffect(() => {
    return () => {
      if (musicTimerRef.current) clearInterval(musicTimerRef.current);
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        audioCtxRef.current.close().catch(() => { });
      }
    };
  }, []);

  const handleOpenGate = () => {
    setCardLifting(true);
    if (!isPlayingMusic) toggleMusic();
    setTimeout(() => {
      setGateOpen(true);
    }, 1100);
  };

  const copyAddress = (address: string, isSecond = false) => {
    navigator.clipboard.writeText(address);
    if (isSecond) {
      setAddressCopied2(true);
      setTimeout(() => setAddressCopied2(false), 2500);
    } else {
      setAddressCopied1(true);
      setTimeout(() => setAddressCopied1(false), 2500);
    }
  };

  const copyCouplePass = () => {
    navigator.clipboard.writeText(couplePassCode);
    setQrCopied(true);
    setTimeout(() => setQrCopied(false), 2500);
  };

  const downloadPassPng = () => {
    if (!coupleQrUrl) return;
    const link = document.createElement("a");
    link.download = `Wedding-Pass-${groom.english}-${bride.english}.png`;
    link.href = coupleQrUrl;
    link.click();
  };

  const downloadCalendarFile = (eventNum = 1) => {
    const isEvent1 = eventNum === 1;
    const title = isEvent1
      ? `${groom.english} & ${bride.english} - Wedding Ceremony & Reception`
      : `${groom.english} & ${bride.english} - Traditional Melse Celebration`;
    const loc = isEvent1
      ? "Hilton International Hotel, Grand Ballroom, Addis Ababa"
      : "Skylight Grand Pavilion & Sanctuary, Addis Ababa";
    const dateStart = isEvent1 ? "20260122T080000Z" : "20260124T130000Z";
    const dateEnd = isEvent1 ? "20260122T140000Z" : "20260124T190000Z";

    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Tiri Events//Narcissus Letter//EN
BEGIN:VEVENT
UID:${invitation.id || "narcissus-wedding"}-event-${eventNum}@tiri-events.com
DTSTAMP:20260115T000000Z
DTSTART:${dateStart}
DTEND:${dateEnd}
SUMMARY:${title}
DESCRIPTION:${isEvent1 ? "Holy Matrimony & Grand Reception" : "Traditional Melse Celebration"}\\nSisay & Rebika Wedding Invitation.
LOCATION:${loc}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${groom.english}-${bride.english}-${isEvent1 ? "Wedding" : "Melse"}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    setIsSubmittingRsvp(true);
    setTimeout(() => {
      setIsSubmittingRsvp(false);
      setRsvpSubmitted(true);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#2D2F28] font-sans relative overflow-x-hidden selection:bg-[#B49A4E] selection:text-white">

      {/* =========================================================================
          FIXED ATMOSPHERIC COUPLE BACKGROUND IMAGE ACROSS ENTIRE PAGE
          (Cinematic slow pan & zoom with warm organic parchment/linen veil)
          ========================================================================= */}
      <div className="fixed inset-0 pointer-events-none -z-20 overflow-hidden">
        <Image
          src="/weeding-four.jpg"
          alt="Sisay & Rebika Ambient Background"
          fill
          priority
          className="object-cover object-center filter brightness-[0.95] contrast-[1.05] saturate-[0.88] opacity-[0.24] animate-ken-burns"
        />
        {/* Linen & Parchment Gradient Veil */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F5]/80 via-[#FAF8F5]/88 to-[#FAF8F5]/92 backdrop-blur-[0.5px]" />
      </div>

      {/* Floating Animated Pressed Botanical Leaves & Golden Sparkles */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden opacity-60">
        <div className="absolute top-16 left-8 text-[#B49A4E] animate-petal-1">
          <Leaf className="w-8 h-8 opacity-45 rotate-12" />
        </div>
        <div className="absolute top-1/4 right-8 text-[#5F6150] animate-petal-2">
          <Leaf className="w-9 h-9 opacity-40 -rotate-45" />
        </div>
        <div className="absolute top-1/2 left-6 text-[#BC6B4B] animate-petal-1">
          <Leaf className="w-7 h-7 opacity-35 rotate-90" />
        </div>
        <div className="absolute top-3/4 right-10 text-[#B49A4E] animate-petal-2">
          <Sparkles className="w-6 h-6 opacity-45 text-[#B49A4E]" />
        </div>
        <div className="absolute bottom-28 left-12 text-[#5F6150] animate-petal-1">
          <Leaf className="w-8 h-8 opacity-40 -rotate-12" />
        </div>
        <div className="absolute bottom-16 right-16 text-[#B49A4E] animate-petal-2">
          <Heart className="w-5 h-5 opacity-30 text-[#B49A4E] fill-[#B49A4E]" />
        </div>
      </div>

      {/* =========================================================================
          THE NARCISSUS LETTER ANIMATED GATE / ENVELOPE OPENER
          (Opens like a film: realistic envelope, background photo, card lift reveal)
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
              className="object-cover object-center filter brightness-[0.38] contrast-105 scale-105 animate-ken-burns"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/45 to-black/85" />
            {/* Subtle floating gold dust */}
            <div className="absolute top-1/4 left-10 text-[#B49A4E] animate-petal-1">
              <Leaf className="w-6 h-6 opacity-30" />
            </div>
            <div className="absolute bottom-1/3 right-10 text-[#B49A4E] animate-petal-2">
              <Leaf className="w-7 h-7 opacity-25 rotate-45" />
            </div>
          </div>

          <div className="relative z-10 max-w-sm sm:max-w-md w-full flex flex-col items-center text-center my-auto">
            {/* The Narcissus Gold Monogram Crest */}
            <div className="relative w-28 h-28 sm:w-32 sm:h-32 mb-4 flex items-center justify-center">
              <svg className="w-full h-full" viewBox="0 0 120 130" aria-hidden="true">
                <ellipse cx="60" cy="65" rx="44" ry="56" fill="none" stroke="#B49A4E" strokeWidth="1.4" />
                <path d="M60 9 q20 -6 30 8" fill="none" stroke="#B49A4E" strokeWidth="1.2" />
                <g stroke="#B49A4E" fill="none" strokeWidth="1.1">
                  <path d="M97 34 q14 4 12 20 M97 34 q10 12 12 20" />
                  <path d="M102 44 q8 0 9 8" />
                  <path d="M20 96 q-12 -6 -8 -20 M20 96 q-10 -10 -8 -20" />
                  <path d="M104 60 q9 3 7 13" />
                  <path d="M15 78 q-7 -6 -3 -14" />
                </g>
                <g fill="#B49A4E" opacity=".85">
                  <ellipse cx="108" cy="42" rx="3.4" ry="1.7" transform="rotate(40 108 42)" />
                  <ellipse cx="111" cy="52" rx="3.2" ry="1.6" transform="rotate(66 111 52)" />
                  <ellipse cx="13" cy="86" rx="3.4" ry="1.7" transform="rotate(42 13 86)" />
                  <ellipse cx="11" cy="76" rx="3" ry="1.5" transform="rotate(70 11 76)" />
                </g>
                <line x1="42" y1="88" x2="80" y2="40" stroke="#B49A4E" strokeWidth="1.2" />
                <text x="43" y="56" fontSize="36" fontFamily="Italiana, serif" fill="#FFF2C2" textAnchor="middle">
                  {groom.english.charAt(0) || "S"}
                </text>
                <text x="78" y="104" fontSize="36" fontFamily="Italiana, serif" fill="#FFF2C2" textAnchor="middle">
                  {bride.english.charAt(0) || "R"}
                </text>
              </svg>
            </div>

            {/* Couple Names in signature Italiana font with Gold Shimmer */}
            <h1 className="font-italiana text-3xl sm:text-5xl text-white tracking-wide mb-1">
              <span>{groom.english}</span>
              <span className="text-[0.75em] text-[#B49A4E] px-2 font-serif">&</span>
              <span>{bride.english}</span>
            </h1>
            <p className="font-cormorant-garamond italic text-sm sm:text-base text-stone-300 mb-6">
              have a day to share with you…
            </p>

            {/* The Narcissus Envelope Container */}
            <div
              onClick={handleOpenGate}
              className={`cursor-pointer group relative w-full aspect-[4/3] rounded-3xl border border-[#B49A4E]/60 bg-gradient-to-b from-[#FDFBF7] to-[#F4EFE6] p-4 shadow-[0_25px_60px_rgba(0,0,0,0.6)] flex flex-col items-center justify-between transition-all duration-700 hover:shadow-[0_30px_70px_rgba(180,154,78,0.4)] ${cardLifting ? "animate-card-lift pointer-events-none" : "scale-100 hover:scale-[1.02]"
                }`}
            >
              {/* Inner Arch Card Peeking Out */}
              <div className="relative w-44 sm:w-52 aspect-[3/4] rounded-t-full rounded-b-xl overflow-hidden border-2 border-[#B49A4E]/80 shadow-xl p-1 bg-white -mt-10 group-hover:-translate-y-2 transition-transform duration-500">
                <div className="relative w-full h-full rounded-t-full rounded-b-lg overflow-hidden">
                  <Image
                    src="/weeding.jpg"
                    alt={`${groom.english} & ${bride.english}`}
                    fill
                    priority
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end justify-center p-2">
                    <span className="text-[10px] font-italiana text-white tracking-widest uppercase font-bold">
                      January 22, 2026
                    </span>
                  </div>
                </div>
              </div>

              {/* Envelope Flap & Seal */}
              <div className="w-full flex items-center justify-center pt-2">
                <div className="w-10 h-10 rounded-full bg-[#B49A4E] text-white flex items-center justify-center shadow-md group-hover:scale-110 group-hover:rotate-12 transition-transform ring-4 ring-amber-500/30">
                  <Heart className="w-5 h-5 fill-white" />
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <button
              onClick={handleOpenGate}
              className="mt-6 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#B49A4E] to-[#9C823B] hover:from-[#9C823B] hover:to-[#B49A4E] text-white font-montserrat text-xs tracking-[0.2em] uppercase transition-all duration-300 shadow-xl cursor-pointer hover:scale-105"
            >
              Open when you&apos;re ready ♡
            </button>

            <button
              onClick={() => {
                setGateOpen(true);
                if (!isPlayingMusic) toggleMusic();
              }}
              className="mt-3 text-[11px] text-stone-300 hover:text-white underline transition-colors cursor-pointer"
            >
              Skip directly to wedding details →
            </button>
          </div>
        </div>
      )}

      {/* Floating Audio Equalizer Widget (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-40">
        <div className="flex items-center gap-3 p-2 rounded-full bg-[#FAF8F5]/90 border border-[#E5DEC9] shadow-xl backdrop-blur-md">
          <button
            onClick={toggleMusic}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-sm ${isPlayingMusic
                ? "bg-[#B49A4E] text-white shadow-amber-500/20"
                : "bg-white text-[#5F6150] border border-[#E5DEC9] hover:bg-[#F4EFE6]"
              }`}
            title={isPlayingMusic ? "Mute Background Music" : "Play Wedding Ambient Harp"}
          >
            {isPlayingMusic ? <Pause className="w-3.5 h-3.5 fill-white" /> : <Play className="w-3.5 h-3.5 fill-[#5F6150] ml-0.5" />}
          </button>
          <div className="pr-3 hidden sm:block">
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-serif font-bold text-[#2D2F28]">The Narcissus Melody</span>
              {isPlayingMusic && (
                <div className="flex items-end gap-0.5 h-3">
                  <span className="w-0.5 bg-[#B49A4E] rounded-full animate-eq-1" />
                  <span className="w-0.5 bg-[#5F6150] rounded-full animate-eq-3" />
                  <span className="w-0.5 bg-[#B49A4E] rounded-full animate-eq-2" />
                  <span className="w-0.5 bg-[#BC6B4B] rounded-full animate-eq-5" />
                </div>
              )}
            </div>
            <p className="text-[9px] text-[#5F6150] font-mono">Sisay & Rebika Special Edition</p>
          </div>
        </div>
      </div>

      {/* Top Floating Header with Portal Link & Language Switcher */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[#FAF8F5]/85 border-b border-[#E5DEC9] px-4 py-3 transition-all">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
          <Link
            href="/"
            className="text-xs font-serif text-[#5F6150] hover:text-[#2D2F28] transition-colors flex items-center gap-1.5"
          >
            <span>← ጥሪ</span>
            <span className="hidden sm:inline opacity-70">Digital Invitations</span>
          </Link>

          <div className="font-italiana text-sm text-[#2D2F28] font-bold tracking-wider">
            {coupleTitleEnglish}
          </div>

          <div className="flex items-center gap-2">
            {/* Language Switcher Pill */}
            <div className="flex items-center rounded-full bg-white border border-[#E5DEC9] p-0.5 text-[11px]">
              <button
                onClick={() => setLangMode("dual")}
                className={`px-2.5 py-0.5 rounded-full transition-all cursor-pointer ${langMode === "dual" ? "bg-[#B49A4E] text-white font-bold" : "text-[#5F6150] hover:text-[#2D2F28]"
                  }`}
              >
                Dual
              </button>
              <button
                onClick={() => setLangMode("am")}
                className={`px-2.5 py-0.5 rounded-full transition-all cursor-pointer ${langMode === "am" ? "bg-[#B49A4E] text-white font-bold" : "text-[#5F6150] hover:text-[#2D2F28]"
                  }`}
              >
                አም
              </button>
              <button
                onClick={() => setLangMode("en")}
                className={`px-2.5 py-0.5 rounded-full transition-all cursor-pointer ${langMode === "en" ? "bg-[#B49A4E] text-white font-bold" : "text-[#5F6150] hover:text-[#2D2F28]"
                  }`}
              >
                EN
              </button>
            </div>

            <a
              href="#rsvp"
              className="px-3.5 py-1 rounded-full bg-[#B49A4E] hover:bg-[#9C823B] text-white text-xs font-serif shadow-sm transition-all cursor-pointer"
            >
              RSVP
            </a>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="relative max-w-2xl mx-auto px-4 py-8 space-y-24">

        {/* =========================================================================
            SECTION 1: HERO — ARCHED CATHEDRAL PORTRAIT FIRST, NAMES & INVITATION AFTER
            ========================================================================= */}
        <section className="text-center space-y-6 pt-2">
          {/* Arched Cathedral Portrait — Placed FIRST at top of invitation */}
          <div
            className="relative w-full max-w-[280px] sm:max-w-[320px] mx-auto group cursor-pointer"
            onClick={() => setLightboxPhoto("/weeding.jpg")}
            title="Click to view full photo"
          >
            {/* The Narcissus Letter Botanical Arch Frame SVG */}
            <svg
              viewBox="0 0 332 506"
              preserveAspectRatio="none"
              className="absolute -inset-3 sm:-inset-4 w-[calc(100%+24px)] sm:w-[calc(100%+32px)] h-[calc(100%+24px)] sm:h-[calc(100%+32px)] pointer-events-none z-10"
              aria-hidden="true"
            >
              <path
                d="M7 500 V174 A159 159 0 0 1 325 174 V500"
                fill="none"
                stroke="#B49A4E"
                strokeWidth="1.6"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
              <g fill="none" stroke="#B49A4E" strokeWidth="1.2" vectorEffect="non-scaling-stroke">
                <path d="M325 140 q14 -11 14 -30" />
                <path d="M325 140 q16 -4 25 -18" />
                <path d="M330 174 q14 -2 19 -16" />
                <path d="M7 330 q-14 11 -14 30" />
                <path d="M7 330 q-16 4 -25 18" />
                <path d="M2 296 q-14 2 -19 16" />
              </g>
              <g fill="#B49A4E" opacity="0.85">
                <ellipse cx="341" cy="106" rx="6" ry="3" transform="rotate(-58 341 106)" />
                <ellipse cx="352" cy="120" rx="5.5" ry="2.8" transform="rotate(-28 352 120)" />
                <ellipse cx="-9" cy="364" rx="6" ry="3" transform="rotate(-58 -9 364)" />
                <ellipse cx="-20" cy="350" rx="5.5" ry="2.8" transform="rotate(-28 -20 350)" />
              </g>
            </svg>

            {/* Inner Arched Card with Gold Trim & Shadow */}
            <div className="relative rounded-t-[140px] sm:rounded-t-[160px] rounded-b-2xl p-1.5 sm:p-2 bg-white/90 border border-[#B49A4E]/60 shadow-[0_24px_50px_rgba(70,60,30,0.18)] group-hover:shadow-[0_30px_60px_rgba(180,154,78,0.28)] transition-all duration-500">
              <div className="relative aspect-[3/4] w-full rounded-t-[132px] sm:rounded-t-[152px] rounded-b-xl overflow-hidden bg-[#F4EFE6]">
                <Image
                  src="/weeding.jpg"
                  alt={`${groom.english} & ${bride.english} Wedding Portrait`}
                  fill
                  priority
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-3 text-white text-xs font-serif">
                  <span className="flex items-center gap-1.5 bg-black/40 backdrop-blur-xs px-3 py-1 rounded-full border border-white/20">
                    <Maximize2 className="w-3.5 h-3.5" /> Tap to view portrait
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Couple Names — Placed AFTER (BELOW) the Image */}
          <div className="space-y-2 pt-4">
            {(langMode === "dual" || langMode === "am") && (
              <h2 className="font-serif text-2xl sm:text-3xl text-[#5F6150] font-bold tracking-wide">
                {coupleTitleAmharic}
              </h2>
            )}
            {(langMode === "dual" || langMode === "en") && (
              <h1 className="font-italiana text-4xl sm:text-6xl text-[#2D2F28] tracking-wide leading-tight">
                <span>{groom.english}</span>
                <span className="text-[0.75em] text-[#B49A4E] px-2 sm:px-3 font-serif italic font-normal">&</span>
                <span>{bride.english}</span>
              </h1>
            )}
            <p className="font-cormorant-garamond italic text-base sm:text-xl text-[#6B6D5E] tracking-wide mt-1">
              are getting married — and you&apos;re invited.
            </p>
          </div>

          {/* Delicate Botanical Sprig SVG Divider */}
          <div className="w-24 mx-auto my-3 text-[#B49A4E]">
            <svg viewBox="0 0 96 30" aria-hidden="true" className="w-full">
              <path d="M8 15h80" stroke="currentColor" strokeWidth="1" fill="none" strokeLinecap="round" />
              <g fill="currentColor" opacity=".85">
                <ellipse cx="34" cy="10" rx="7" ry="2.8" transform="rotate(-22 34 10)" />
                <ellipse cx="48" cy="8" rx="7" ry="2.8" transform="rotate(-2 48 8)" />
                <ellipse cx="62" cy="10" rx="7" ry="2.8" transform="rotate(22 62 10)" />
                <ellipse cx="41" cy="20" rx="7" ry="2.8" transform="rotate(18 41 20)" />
                <ellipse cx="55" cy="20" rx="7" ry="2.8" transform="rotate(-18 55 20)" />
              </g>
            </svg>
          </div>

          {/* Date & Place */}
          <div className="space-y-1.5">
            <div className="font-montserrat text-sm sm:text-base font-bold tracking-[0.25em] text-[#B49A4E] uppercase">
              22.01.2026 & 24.01.2026
            </div>
            <div className="font-cormorant-garamond text-base sm:text-lg text-[#5F6150] font-medium">
              Hilton International Hotel Grand Ballroom · Addis Ababa
            </div>
          </div>

          {/* Sacred Ethiopian Holy Matrimony Scripture Card */}
          <div className="max-w-md mx-auto mt-4 p-4 rounded-2xl bg-white/70 border border-[#B49A4E]/30 shadow-xs backdrop-blur-xs">
            <p className="font-serif italic text-xs sm:text-sm text-[#5F6150] leading-relaxed">
              “ስለዚህ ሰው አባቱንና እናቱን ይተዋል፥ ከሚስቱም ጋር ይተባበራል፥ ሁለቱም አንድ ሥጋ ይሆናሉ።”
            </p>
            <span className="block text-[11px] font-mono tracking-widest text-[#B49A4E] mt-1.5 uppercase font-semibold">
              ማቴዎስ 19:5 · Matthew 19:5
            </span>
          </div>

          {/* Scroll Cue Arrow */}
          <div className="pt-3 flex justify-center text-[#B49A4E] animate-bounce">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 5v14M19 12l-7 7-7-7" />
            </svg>
          </div>
        </section>

        {/* =========================================================================
            SECTION 2: SAVE THE DATE CALENDAR & COUNTDOWN WITH ROMANTIC PHOTO BACKGROUND
            ========================================================================= */}
        <section className="relative rounded-3xl sm:rounded-[36px] overflow-hidden border border-[#E5DEC9] shadow-md my-8">
          {/* Couple background photo with soft romantic ivory overlay matching Screenshot 2 */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/weeding-three.jpg"
              alt="Sisay & Rebika"
              fill
              className="object-cover object-center"
              priority
            />
            {/* Soft dreamy warm ivory overlay so photo shines through gently while text is 100% legible */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F5]/92 via-[#FAF8F5]/82 to-[#FAF8F5]/94 backdrop-blur-[0.5px]" />
          </div>

          <div className="relative z-10 px-4 py-10 sm:py-12 max-w-lg mx-auto text-center space-y-6">
            {/* Top flourish */}
            <div className="flex justify-center text-[#B49A4E]">
              <span className="text-sm">↓</span>
            </div>

            {/* Save the Date Header (Inspired by Screenshot 2) */}
            <div className="space-y-1">
              <h3 className="font-pinyon text-4xl sm:text-5xl text-[#2D2F28] italic leading-tight">
                Save the Date
              </h3>
              <p className="font-montserrat text-xs tracking-[0.25em] uppercase font-bold text-[#B49A4E]">
                {groom.english || "Sisay"} and {bride.english || "Rebika"}
              </p>
            </div>

            {/* Month Calendar Grid (January 2026) with Heart around Day 22 */}
            <div className="max-w-xs mx-auto pt-1 pb-2">
              <div className="grid grid-cols-7 gap-y-2 text-center text-xs font-montserrat">
                <span className="text-[10px] font-bold text-[#5F6150] uppercase tracking-wider">Sun</span>
                <span className="text-[10px] font-bold text-[#5F6150] uppercase tracking-wider">Mon</span>
                <span className="text-[10px] font-bold text-[#5F6150] uppercase tracking-wider">Tue</span>
                <span className="text-[10px] font-bold text-[#5F6150] uppercase tracking-wider">Wed</span>
                <span className="text-[10px] font-bold text-[#5F6150] uppercase tracking-wider">Thu</span>
                <span className="text-[10px] font-bold text-[#5F6150] uppercase tracking-wider">Fri</span>
                <span className="text-[10px] font-bold text-[#5F6150] uppercase tracking-wider">Sat</span>

                {/* Empty days for Jan 1, 2026 (Thu) */}
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span className="text-[#2D2F28] py-1 font-medium">1</span>
                <span className="text-[#2D2F28] py-1 font-medium">2</span>
                <span className="text-[#2D2F28] py-1 font-medium">3</span>

                <span className="text-[#2D2F28] py-1 font-medium">4</span>
                <span className="text-[#2D2F28] py-1 font-medium">5</span>
                <span className="text-[#2D2F28] py-1 font-medium">6</span>
                <span className="text-[#2D2F28] py-1 font-medium">7</span>
                <span className="text-[#2D2F28] py-1 font-medium">8</span>
                <span className="text-[#2D2F28] py-1 font-medium">9</span>
                <span className="text-[#2D2F28] py-1 font-medium">10</span>

                <span className="text-[#2D2F28] py-1 font-medium">11</span>
                <span className="text-[#2D2F28] py-1 font-medium">12</span>
                <span className="text-[#2D2F28] py-1 font-medium">13</span>
                <span className="text-[#2D2F28] py-1 font-medium">14</span>
                <span className="text-[#2D2F28] py-1 font-medium">15</span>
                <span className="text-[#2D2F28] py-1 font-medium">16</span>
                <span className="text-[#2D2F28] py-1 font-medium">17</span>

                <span className="text-[#2D2F28] py-1 font-medium">18</span>
                <span className="text-[#2D2F28] py-1 font-medium">19</span>
                <span className="text-[#2D2F28] py-1 font-medium">20</span>
                <span className="text-[#2D2F28] py-1 font-medium">21</span>
                
                {/* Day 22 - Wedding Day with Gold Heart just like Screenshot 2! */}
                <div className="relative flex items-center justify-center py-1">
                  <span className="relative z-10 font-bold text-[#B49A4E]">22</span>
                  <svg className="absolute w-8 h-8 text-[#B49A4E] -top-0.5 pointer-events-none" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 26.5s-10-6.5-12.5-12.5C1.5 9 5 4.5 9.5 4.5c3 0 5 2 6.5 4 1.5-2 3.5-4 6.5-4 4.5 0 8 4.5 6 9.5-2.5 6-12.5 12.5-12.5 12.5z" />
                  </svg>
                </div>

                <span className="text-[#2D2F28] py-1 font-medium">23</span>

                {/* Day 24 - Melse Day */}
                <div className="relative flex items-center justify-center py-1">
                  <span className="relative z-10 font-bold text-[#B49A4E]">24</span>
                  <div className="absolute inset-0.5 rounded-full border border-dashed border-[#B49A4E]/60" />
                </div>

                <span className="text-[#2D2F28] py-1 font-medium">25</span>
                <span className="text-[#2D2F28] py-1 font-medium">26</span>
                <span className="text-[#2D2F28] py-1 font-medium">27</span>
                <span className="text-[#2D2F28] py-1 font-medium">28</span>
                <span className="text-[#2D2F28] py-1 font-medium">29</span>
                <span className="text-[#2D2F28] py-1 font-medium">30</span>
                <span className="text-[#2D2F28] py-1 font-medium">31</span>
              </div>

              {/* Formatted Date */}
              <div className="font-italiana text-lg sm:text-xl text-[#2D2F28] tracking-[0.25em] font-medium pt-3">
                22 · 01 · 2026
              </div>

              {/* Thin hairline gold divider */}
              <div className="w-24 h-px bg-[#B49A4E]/40 mx-auto mt-3" />
            </div>

            {/* Countdown Title */}
            <div className="space-y-1 pt-1">
              <h2 className="font-italiana text-2xl sm:text-3xl text-[#2D2F28]">
                Every second, a little closer
              </h2>
              <p className="text-xs font-cormorant-garamond italic text-[#5F6150]">
                የሰርጉ ቀን እስኪደርስ የሚቀሩ ቀናት
              </p>
            </div>

            {/* Live Countdown Timer Tiles (Ticking in Real Time) */}
            <div className="flex items-center justify-center gap-2.5 sm:gap-4 max-w-sm mx-auto">
              <div className="flex-1 py-3.5 px-2 rounded-2xl border border-[#E5DEC9] bg-white/90 backdrop-blur-md shadow-sm">
                <b className="font-italiana text-2xl sm:text-3xl text-[#2D2F28] block">
                  {timeLeft.days}
                </b>
                <span className="font-montserrat text-[10px] uppercase tracking-widest text-[#5F6150]">
                  Days
                </span>
              </div>
              <div className="flex-1 py-3.5 px-2 rounded-2xl border border-[#E5DEC9] bg-white/90 backdrop-blur-md shadow-sm">
                <b className="font-italiana text-2xl sm:text-3xl text-[#2D2F28] block">
                  {timeLeft.hours}
                </b>
                <span className="font-montserrat text-[10px] uppercase tracking-widest text-[#5F6150]">
                  Hours
                </span>
              </div>
              <div className="flex-1 py-3.5 px-2 rounded-2xl border border-[#E5DEC9] bg-white/90 backdrop-blur-md shadow-sm">
                <b className="font-italiana text-2xl sm:text-3xl text-[#2D2F28] block">
                  {timeLeft.minutes}
                </b>
                <span className="font-montserrat text-[10px] uppercase tracking-widest text-[#5F6150]">
                  Mins
                </span>
              </div>
              <div className="flex-1 py-3.5 px-2 rounded-2xl border border-[#E5DEC9] bg-white/90 backdrop-blur-md shadow-sm">
                <b className="font-italiana text-2xl sm:text-3xl text-[#B49A4E] block">
                  {timeLeft.seconds}
                </b>
                <span className="font-montserrat text-[10px] uppercase tracking-widest text-[#5F6150]">
                  Secs
                </span>
              </div>
            </div>

            <div className="pt-1">
              <button
                onClick={() => downloadCalendarFile(1)}
                className="px-6 py-2.5 rounded-full border border-[#B49A4E] text-[#B49A4E] hover:bg-[#B49A4E] hover:text-white font-montserrat text-xs tracking-wider uppercase transition-all cursor-pointer shadow-xs bg-white/80 backdrop-blur-xs hover:scale-105"
              >
                Keep the day for us (Add to Calendar)
              </button>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 3: EDITORIAL WELCOME KEEPSAKE — "A note before you scroll"
            ========================================================================= */}
        <section className="space-y-6">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#B49A4E]/15 border border-[#B49A4E]/30 text-[#B49A4E] text-[10px] font-montserrat uppercase tracking-[0.2em] font-bold shadow-xs">
              <Sparkles className="w-3 h-3 text-[#B49A4E]" />
              <span>A NOTE FROM THE COUPLE • የሙሽሮቹ መልዕክት</span>
            </div>
            <h2 className="font-italiana text-2xl sm:text-3xl text-[#2D2F28]">
              A note before you scroll
            </h2>
            <p className="font-cormorant-garamond text-sm text-[#5F6150] max-w-md mx-auto leading-relaxed italic">
              We put this keepsake page together so celebrating with us feels effortless.
            </p>
          </div>

          {/* Luxury Editorial Keepsake Card */}
          <div className="relative max-w-2xl mx-auto rounded-[32px] overflow-hidden border-2 border-[#B49A4E]/40 bg-gradient-to-br from-[#FAF6EE] via-white to-[#FAF6EE] p-6 sm:p-8 shadow-[0_15px_45px_rgba(180,154,78,0.12)] space-y-6 group">
            {/* Ambient Corner Glows */}
            <div className="absolute -top-16 -right-16 w-44 h-44 bg-[#B49A4E]/12 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-44 h-44 bg-[#BC6B4B]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
              {/* Luxury Polaroid Style Couple Portrait with Gold Pin Badge */}
              <div className="relative shrink-0 group/photo">
                {/* Decorative Gold Pin Badge */}
                <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-20 w-6 h-6 rounded-full bg-gradient-to-br from-[#E2C775] to-[#B49A4E] shadow-md flex items-center justify-center border border-white">
                  <Heart className="w-3 h-3 text-white fill-white" />
                </div>

                <div className="w-48 sm:w-52 aspect-[3/4] p-2.5 bg-white border border-[#E5DEC9] shadow-[0_10px_25px_rgba(45,47,40,0.08)] rounded-2xl -rotate-2 group-hover/photo:rotate-0 transition-all duration-500">
                  <div className="relative w-full h-[84%] rounded-xl overflow-hidden border border-[#E5DEC9]/60">
                    <Image
                      src="/weeding-three.jpg"
                      alt="Sisay & Rebika"
                      fill
                      className="object-cover object-top filter brightness-[1.02] contrast-[1.02] group-hover/photo:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="h-[16%] flex items-center justify-center font-pinyon text-lg text-[#2D2F28] font-semibold tracking-wide">
                    Sisay &amp; Rebika ♡
                  </div>
                </div>
              </div>

              {/* Romantic Note & Guide Content */}
              <div className="space-y-3.5 text-center sm:text-left flex-1">
                <div className="inline-flex items-center gap-1.5 text-[#B49A4E] text-xs font-montserrat font-bold uppercase tracking-wider">
                  <Heart className="w-3 h-3 fill-current text-[#BC6B4B]" />
                  <span>Honored Family &amp; Friends</span>
                </div>

                <h3 className="font-pinyon text-4xl sm:text-[2.75rem] text-[#BC6B4B] leading-tight font-normal">
                  All that&apos;s missing is you.
                </h3>

                <p className="font-serif text-xs sm:text-sm text-[#2D2F28] font-bold leading-relaxed">
                  የሠርጋችን ልዩ ድምቀት እና ደስታ የሚሆነው የእናንተ መገኘት ነው። በፍቅር ተጠርታችኋል!
                </p>

                <p className="font-cormorant-garamond text-xs sm:text-sm text-[#5F6150] leading-relaxed">
                  Scroll on for the Holy Matrimony, the Traditional Melse, where to find us, the dress code, and your verified entrance pass.
                </p>

                {/* Quick Feature Badges */}
                <div className="pt-1 flex flex-wrap items-center justify-center sm:justify-start gap-1.5 text-[10px] font-montserrat font-bold text-[#5F6150]">
                  <span className="px-2.5 py-1 rounded-full bg-white border border-[#E5DEC9] shadow-2xs">
                    ✦ Wedding Jan 22
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-white border border-[#E5DEC9] shadow-2xs">
                    ✦ Melse Jan 24
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#FAF6EE] border border-[#B49A4E]/40 text-[#B49A4E] shadow-2xs">
                    ✦ Online RSVP Pass
                  </span>
                </div>

                {/* Stamp / Seal Footer */}
                <div className="pt-1 border-t border-[#E5DEC9]/80 flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-[#B49A4E]">
                  <span>Addis Ababa, Ethiopia</span>
                  <span className="text-[#2D2F28] font-bold">Jan 2026</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 4: INFINITE FILMSTRIP CAROUSEL — "Our memories"
            (The exact moving 35mm filmstrip track from The Narcissus Letter)
            ========================================================================= */}
        <section className="relative space-y-6 overflow-hidden py-4">
          {/* Watermark Couple Background Art Prints behind filmstrip */}
          <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden opacity-[0.09] flex items-center justify-around">
            <div className="relative w-48 h-64 -rotate-12 translate-y-4">
              <Image src="/weeding.jpg" alt="" fill className="object-cover rounded-3xl filter grayscale contrast-125" />
            </div>
            <div className="relative w-52 h-72 rotate-6 -translate-y-2">
              <Image src="/weeding-three.jpg" alt="" fill className="object-cover rounded-3xl filter grayscale contrast-125" />
            </div>
            <div className="relative w-48 h-64 -rotate-6 translate-y-6">
              <Image src="/engagment-two.jpg" alt="" fill className="object-cover rounded-3xl filter grayscale contrast-125" />
            </div>
          </div>

          <div className="text-center space-y-1">
            <h2 className="font-italiana text-2xl sm:text-3xl text-[#2D2F28]">
              Our memories
            </h2>
            <p className="font-cormorant-garamond italic text-xs text-[#5F6150]">
              Snapshots along our journey • የፍቅር ትዝታዎቻችን
            </p>
          </div>

          {/* Continuous Moving Filmstrip Track */}
          <div className="relative w-full overflow-hidden py-4">
            <div className="animate-filmstrip flex gap-4">
              {/* Duplicate array twice for seamless infinite roll */}
              {[...authenticPhotos, ...authenticPhotos].map((photo, idx) => (
                <div
                  key={idx}
                  onClick={() => setLightboxPhoto(photo.url)}
                  className="cursor-pointer group relative w-48 sm:w-56 aspect-[3/4] rounded-2xl overflow-hidden border border-[#E5DEC9] bg-white p-2 shadow-sm shrink-0 transition-transform hover:scale-105"
                >
                  <div className="relative w-full h-full rounded-xl overflow-hidden">
                    <Image src={photo.url} alt={photo.title} fill className="object-cover object-top" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                      <Maximize2 className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 5: ROMANTIC STORYBOOK SHOWCASE — "How we got here"
            (Interactive horizontal chapter stepper & editorial couple keepsake card)
            ========================================================================= */}
        <section className="space-y-6">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#B49A4E]/15 border border-[#B49A4E]/30 text-[#B49A4E] text-[10px] font-montserrat uppercase tracking-[0.2em] font-bold shadow-xs">
              <Heart className="w-3 h-3 text-[#BC6B4B] fill-current" />
              <span>OUR LOVE STORY • የፍቅር ታሪካችን</span>
            </div>
            <h2 className="font-italiana text-2xl sm:text-3xl text-[#2D2F28] tracking-wide">
              How we got here
            </h2>
            <p className="font-cormorant-garamond italic text-xs sm:text-sm text-[#5F6150]">
              Four milestones, one destiny • ከአንድ ቅጽበት እስከ ዘላለማዊ ቃል
            </p>
          </div>

          {/* 4-Year Story Stepper Bar — 100% Fully Visible, Centered & Perfectly Responsive */}
          <div className="max-w-md mx-auto grid grid-cols-4 gap-1.5 sm:gap-2 p-1.5 rounded-2xl bg-white/95 border border-[#E5DEC9] shadow-xs">
            {loveStoryMilestones.map((milestone, idx) => {
              const isSelected = activeStoryChapter === idx;
              return (
                <button
                  key={milestone.year}
                  type="button"
                  onClick={() => setActiveStoryChapter(idx)}
                  className={`py-2 px-1 rounded-xl text-center transition-all cursor-pointer flex flex-col items-center justify-center relative ${
                    isSelected
                      ? "bg-gradient-to-r from-[#B49A4E] to-[#C9AC5D] text-white shadow-sm scale-[1.02]"
                      : "bg-[#FAF8F5]/90 hover:bg-[#FAF6EE] text-[#5F6150] hover:text-[#2D2F28] border border-transparent hover:border-[#E5DEC9]"
                  }`}
                >
                  <span className={`text-xs sm:text-sm font-montserrat font-bold tracking-wider leading-none ${isSelected ? "text-white" : "text-[#2D2F28]"}`}>
                    {milestone.year}
                  </span>
                  <span className={`text-[9px] sm:text-[10px] font-cormorant-garamond italic mt-0.5 truncate max-w-full ${isSelected ? "text-amber-100 font-semibold" : "text-[#5F6150]"}`}>
                    {idx === 0 ? "First Meet" : idx === 1 ? "Family" : idx === 2 ? "Proposal" : "Wedding"}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Interactive Storybook Keepsake Card */}
          {(() => {
            const current = loveStoryMilestones[activeStoryChapter];
            return (
              <div className="relative max-w-2xl mx-auto rounded-[32px] overflow-hidden border-2 border-[#B49A4E]/40 bg-gradient-to-br from-[#FAF6EE] via-white to-[#FAF6EE] p-5 sm:p-7 shadow-[0_15px_45px_rgba(180,154,78,0.14)]">
                {/* Ambient Corner Glows */}
                <div className="absolute -top-20 -right-20 w-44 h-44 bg-[#B49A4E]/12 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-20 -left-20 w-44 h-44 bg-[#BC6B4B]/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-7 items-center">
                  {/* Left: Arched Luxury Photo Frame */}
                  <div className="sm:col-span-5 relative group/img">
                    <div
                      onClick={() => setLightboxPhoto(current.image)}
                      className="relative w-full aspect-[4/5] sm:aspect-[3/4] rounded-2xl overflow-hidden border-2 border-[#B49A4E]/50 shadow-md bg-[#FAF8F5] cursor-pointer group-hover/img:scale-[1.02] transition-all duration-500"
                      title="Click to view full photo"
                    >
                      <Image
                        src={current.image}
                        alt={current.title}
                        fill
                        className="object-cover object-top group-hover/img:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                      <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white font-mono text-[10px] font-bold">
                        {current.year}
                      </div>
                      <div className="absolute bottom-2.5 right-2.5 p-1.5 rounded-lg bg-black/40 backdrop-blur-md text-white text-[10px] flex items-center gap-1 font-montserrat">
                        <Maximize2 className="w-3 h-3" />
                        <span className="text-[9px]">Zoom</span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Chapter Narrative */}
                  <div className="sm:col-span-7 space-y-3 text-center sm:text-left">
                    <div className="flex items-center justify-center sm:justify-between gap-2">
                      <span className="font-montserrat text-[10px] font-bold uppercase tracking-widest text-[#B49A4E] px-2.5 py-0.5 rounded-full bg-[#FAF6EE] border border-[#E5DEC9]">
                        {current.chapterAmharic} · Chapter {activeStoryChapter + 1} of 4
                      </span>
                      <span className="font-cormorant-garamond italic text-xs text-[#5F6150] hidden sm:inline">
                        {current.subtitle}
                      </span>
                    </div>

                    <div>
                      <div className="flex items-center justify-center sm:justify-start gap-2.5">
                        <span className="font-italiana text-3xl sm:text-4xl text-[#B49A4E] font-bold block leading-none">
                          {current.year}
                        </span>
                        <span className="text-[11px] font-montserrat font-bold text-[#5F6150] uppercase tracking-wider bg-[#FAF6EE] px-2 py-0.5 rounded-md border border-[#E5DEC9]">
                          {current.subtitle}
                        </span>
                      </div>
                      <h3 className="font-italiana text-xl sm:text-2xl text-[#2D2F28] font-bold mt-1.5 leading-snug">
                        {current.title}
                      </h3>
                      <p className="font-serif text-xs text-[#BC6B4B] font-bold mt-0.5">
                        {current.titleAmharic}
                      </p>
                    </div>

                    <p className="font-cormorant-garamond text-xs sm:text-sm text-[#5F6150] leading-relaxed">
                      &ldquo;{current.description}&rdquo;
                    </p>

                    {/* Chapter Stepper Arrows & Dots */}
                    <div className="pt-2 border-t border-[#E5DEC9]/80 flex items-center justify-between">
                      <button
                        type="button"
                        disabled={activeStoryChapter === 0}
                        onClick={() => setActiveStoryChapter((prev) => Math.max(0, prev - 1))}
                        className="px-3 py-1.5 rounded-xl border border-[#E5DEC9] bg-white text-[#2D2F28] hover:border-[#B49A4E] text-xs font-montserrat font-bold flex items-center gap-1 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-2xs"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" /> Prev
                      </button>

                      {/* Dot Indicators */}
                      <div className="flex items-center gap-1.5">
                        {loveStoryMilestones.map((_, dotIdx) => (
                          <button
                            key={dotIdx}
                            type="button"
                            onClick={() => setActiveStoryChapter(dotIdx)}
                            className={`h-2 rounded-full transition-all cursor-pointer ${
                              activeStoryChapter === dotIdx ? "w-6 bg-[#B49A4E]" : "w-2 bg-[#E5DEC9] hover:bg-[#B49A4E]/50"
                            }`}
                            title={`Chapter ${dotIdx + 1}`}
                          />
                        ))}
                      </div>

                      <button
                        type="button"
                        disabled={activeStoryChapter === loveStoryMilestones.length - 1}
                        onClick={() => setActiveStoryChapter((prev) => Math.min(loveStoryMilestones.length - 1, prev + 1))}
                        className="px-3 py-1.5 rounded-xl border border-[#E5DEC9] bg-white text-[#2D2F28] hover:border-[#B49A4E] text-xs font-montserrat font-bold flex items-center gap-1 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-2xs"
                      >
                        Next <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}
        </section>

        {/* =========================================================================
            SECTION 6: "How the day unfolds" — LUXURY ANIMATED VERTICAL TIMELINE
            (Dynamic scroll-tracked gold ink line & blooming celebration nodes)
            ========================================================================= */}
        <section ref={timelineRef} className="space-y-6">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FAF6EE] border border-[#E5DEC9] text-[#B49A4E] text-[10px] font-mono uppercase tracking-[0.2em] font-bold shadow-xs">
              <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
              <span>Sacred Timeline &amp; Schedule</span>
            </div>
            <h2 className="font-italiana text-2xl sm:text-4xl text-[#2D2F28] tracking-wide">
              How the day unfolds
            </h2>
            <p className="font-cormorant-garamond italic text-xs sm:text-sm text-[#5F6150]">
              Standard Package: 2 Events (Wedding Ceremony &amp; Traditional Melse)
            </p>

            {/* Event Switcher Tabs with Animated Glow & Indicator */}
            <div className="inline-flex p-1.5 rounded-full bg-[#F5EFE6]/90 backdrop-blur-md border border-[#E5DEC9] shadow-inner mt-1">
              <button
                onClick={() => setActiveEventTab("wedding")}
                className={`relative px-4 sm:px-6 py-2 rounded-full font-montserrat text-xs font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                  activeEventTab === "wedding"
                    ? "bg-gradient-to-r from-[#B49A4E] to-[#C9AC5D] text-white shadow-[0_4px_16px_rgba(180,154,78,0.35)] scale-[1.02]"
                    : "text-[#5F6150] hover:text-[#2D2F28] hover:bg-white/60"
                }`}
              >
                <Heart className={`w-3.5 h-3.5 transition-transform duration-300 ${activeEventTab === "wedding" ? "fill-white scale-110" : ""}`} />
                <span>Event 1: Wedding (ሰርግ)</span>
              </button>
              <button
                onClick={() => setActiveEventTab("melse")}
                className={`relative px-4 sm:px-6 py-2 rounded-full font-montserrat text-xs font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                  activeEventTab === "melse"
                    ? "bg-gradient-to-r from-[#BC6B4B] to-[#D48262] text-white shadow-[0_4px_16px_rgba(188,107,75,0.35)] scale-[1.02]"
                    : "text-[#5F6150] hover:text-[#2D2F28] hover:bg-white/60"
                }`}
              >
                <Sparkles className={`w-3.5 h-3.5 transition-transform duration-300 ${activeEventTab === "melse" ? "scale-110" : ""}`} />
                <span>Event 2: Melse (መልስ)</span>
              </button>
            </div>
          </div>

          {/* Program Card with Ambient Glows */}
          <div className="relative rounded-[32px] border border-[#E5DEC9] bg-gradient-to-b from-white via-[#FAF8F5]/90 to-white p-5 sm:p-9 shadow-[0_15px_45px_-15px_rgba(180,154,78,0.15)] overflow-hidden">
            {/* Ambient Corner Radial Glows */}
            <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#B49A4E]/10 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-[#BC6B4B]/10 blur-3xl pointer-events-none" />

            {activeEventTab === "wedding" ? (
              <div className="relative z-10 space-y-6">
                {/* Event 1 Header Banner */}
                <div className="rounded-2xl bg-[#FAF6EE]/80 border border-[#E5DEC9] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 shadow-xs">
                  <div className="space-y-1 text-left">
                    <div className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-[#B49A4E] font-bold">
                      <Calendar className="w-3.5 h-3.5 text-[#B49A4E]" />
                      <span>THURSDAY, JANUARY 22, 2026 · ጥር 14 ቀን 2018</span>
                    </div>
                    <h3 className="font-italiana text-xl sm:text-2xl text-[#2D2F28]">
                      Holy Matrimony &amp; Banquet Reception
                    </h3>
                    <div className="inline-flex items-center gap-1.5 text-xs font-cormorant-garamond text-[#5F6150]">
                      <MapPin className="w-3.5 h-3.5 text-[#B49A4E] shrink-0" />
                      <span>Hilton International Hotel Grand Ballroom · Addis Ababa</span>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E5DEC9] text-[#B49A4E] text-xs font-montserrat font-bold shadow-xs self-start sm:self-center shrink-0">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B49A4E] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#B49A4E]"></span>
                    </span>
                    <span>Main Celebration</span>
                  </div>
                </div>

                {/* Vertical Timeline Track with Dynamic Scroll-Animated Ink Line */}
                <div className="relative pl-12 sm:pl-16 space-y-6 sm:space-y-7 pt-2 text-left">
                  {/* Base Track Line */}
                  <div className="absolute left-[19px] sm:left-[23px] top-4 bottom-6 w-[2px] bg-[#E8E2D5]" />

                  {/* Dynamic Gold Ink Rail that Fills as User Scrolls Down */}
                  <div
                    className="absolute left-[19px] sm:left-[23px] top-4 w-[2px] bg-gradient-to-b from-[#B49A4E] via-[#D4AF37] to-[#BC6B4B] transition-all duration-300 ease-out shadow-[0_0_10px_rgba(180,154,78,0.55)]"
                    style={{ height: `${timelineProgress}%` }}
                  />

                  {/* Traveling Blooming Gold Sparkle Marker following Scroll */}
                  <div
                    className="absolute left-[9px] sm:left-[13px] -translate-y-1/2 transition-all duration-300 ease-out pointer-events-none z-20"
                    style={{ top: `${Math.min(96, Math.max(4, timelineProgress))}%` }}
                  >
                    <div className="w-5 h-5 rounded-full bg-white border-2 border-[#B49A4E] shadow-md flex items-center justify-center animate-pulse">
                      <Sparkles className="w-2.5 h-2.5 text-[#B49A4E]" />
                    </div>
                  </div>

                  {/* Milestone 1: Gates open (11:00 AM) */}
                  <div className="relative group">
                    <div className="absolute -left-12 sm:-left-16 top-1.5 flex items-center justify-center">
                      <div
                        className={`relative w-10 h-10 sm:w-12 sm:h-12 rounded-2xl border-2 transition-all duration-500 flex items-center justify-center ${
                          timelineProgress >= 15
                            ? "bg-[#B49A4E] text-white border-[#B49A4E] shadow-[0_4px_16px_rgba(180,154,78,0.4)] scale-105"
                            : "bg-gradient-to-br from-[#FAF6EE] to-white border-[#B49A4E]/60 text-[#B49A4E]"
                        }`}
                      >
                        <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:rotate-12" />
                      </div>
                    </div>
                    <div
                      className={`p-4 sm:p-5 rounded-2xl bg-white border transition-all duration-300 group-hover:-translate-y-1 ${
                        timelineProgress >= 15
                          ? "border-[#B49A4E] shadow-md ring-2 ring-[#B49A4E]/10"
                          : "border-[#E5DEC9] shadow-xs hover:border-[#B49A4E]"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6EE] border border-[#E5DEC9] text-[#B49A4E] font-montserrat text-xs font-bold tracking-wider group-hover:bg-[#B49A4E] group-hover:text-white transition-colors">
                          <Clock className="w-3.5 h-3.5" />
                          11:00 AM
                        </span>
                        <span className="font-montserrat text-[10px] uppercase tracking-widest text-[#5F6150] font-semibold bg-[#FAF8F5] px-2.5 py-0.5 rounded-full border border-[#E5DEC9]/80">
                          መግቢያ &amp; አቀባበል
                        </span>
                      </div>
                      <h4 className="font-italiana text-base sm:text-lg text-[#2D2F28] group-hover:text-[#B49A4E] transition-colors mt-2 font-bold">
                        Gates open &amp; Welcoming
                      </h4>
                      <p className="font-cormorant-garamond text-xs sm:text-sm text-[#5F6150] leading-relaxed mt-0.5">
                        Arrive unhurried — family welcoming, traditional blessing, and seating in the Grand Ballroom.
                      </p>
                    </div>
                  </div>

                  {/* Milestone 2: Ceremony (1:10 PM) */}
                  <div className="relative group">
                    <div className="absolute -left-12 sm:-left-16 top-1.5 flex items-center justify-center">
                      <div
                        className={`relative w-10 h-10 sm:w-12 sm:h-12 rounded-2xl border-2 transition-all duration-500 flex items-center justify-center ${
                          timelineProgress >= 35
                            ? "bg-[#B49A4E] text-white border-[#B49A4E] shadow-[0_4px_16px_rgba(180,154,78,0.4)] scale-105"
                            : "bg-gradient-to-br from-[#FAF6EE] to-white border-[#B49A4E]/60 text-[#B49A4E]"
                        }`}
                      >
                        <Heart className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:scale-110 fill-current" />
                      </div>
                    </div>
                    <div
                      className={`p-4 sm:p-5 rounded-2xl bg-white border transition-all duration-300 group-hover:-translate-y-1 ${
                        timelineProgress >= 35
                          ? "border-[#B49A4E] shadow-md ring-2 ring-[#B49A4E]/10"
                          : "border-[#E5DEC9] shadow-xs hover:border-[#B49A4E]"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6EE] border border-[#E5DEC9] text-[#B49A4E] font-montserrat text-xs font-bold tracking-wider group-hover:bg-[#B49A4E] group-hover:text-white transition-colors">
                          <Clock className="w-3.5 h-3.5" />
                          1:10 PM
                        </span>
                        <span className="font-montserrat text-[10px] uppercase tracking-widest text-[#B49A4E] font-semibold bg-[#FAF6EE] px-2.5 py-0.5 rounded-full border border-[#E5DEC9]/80">
                          የቅዱስ ጋብቻ ሥርዓት
                        </span>
                      </div>
                      <h4 className="font-italiana text-base sm:text-lg text-[#2D2F28] group-hover:text-[#B49A4E] transition-colors mt-2 font-bold">
                        The Holy Matrimony Ceremony
                      </h4>
                      <p className="font-cormorant-garamond text-xs sm:text-sm text-[#5F6150] leading-relaxed mt-0.5">
                        Sacred marriage vows, ecclesiastical blessing, and exchange of forever golden rings.
                      </p>
                    </div>
                  </div>

                  {/* Milestone 3: Photographs (2:10 PM) */}
                  <div className="relative group">
                    <div className="absolute -left-12 sm:-left-16 top-1.5 flex items-center justify-center">
                      <div
                        className={`relative w-10 h-10 sm:w-12 sm:h-12 rounded-2xl border-2 transition-all duration-500 flex items-center justify-center ${
                          timelineProgress >= 55
                            ? "bg-[#B49A4E] text-white border-[#B49A4E] shadow-[0_4px_16px_rgba(180,154,78,0.4)] scale-105"
                            : "bg-gradient-to-br from-[#FAF6EE] to-white border-[#B49A4E]/60 text-[#B49A4E]"
                        }`}
                      >
                        <Camera className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:scale-110" />
                      </div>
                    </div>
                    <div
                      className={`p-4 sm:p-5 rounded-2xl bg-white border transition-all duration-300 group-hover:-translate-y-1 ${
                        timelineProgress >= 55
                          ? "border-[#B49A4E] shadow-md ring-2 ring-[#B49A4E]/10"
                          : "border-[#E5DEC9] shadow-xs hover:border-[#B49A4E]"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6EE] border border-[#E5DEC9] text-[#B49A4E] font-montserrat text-xs font-bold tracking-wider group-hover:bg-[#B49A4E] group-hover:text-white transition-colors">
                          <Clock className="w-3.5 h-3.5" />
                          2:10 PM
                        </span>
                        <span className="font-montserrat text-[10px] uppercase tracking-widest text-[#5F6150] font-semibold bg-[#FAF8F5] px-2.5 py-0.5 rounded-full border border-[#E5DEC9]/80">
                          የፎቶ መታሰቢያ ሰዓት
                        </span>
                      </div>
                      <h4 className="font-italiana text-base sm:text-lg text-[#2D2F28] group-hover:text-[#B49A4E] transition-colors mt-2 font-bold">
                        Golden hour &amp; photographs
                      </h4>
                      <p className="font-cormorant-garamond text-xs sm:text-sm text-[#5F6150] leading-relaxed mt-0.5">
                        Memories captured with honored family, bridal party, and cherished guests.
                      </p>
                    </div>
                  </div>

                  {/* Milestone 4: Luncheon Feast (3:10 PM) */}
                  <div className="relative group">
                    <div className="absolute -left-12 sm:-left-16 top-1.5 flex items-center justify-center">
                      <div
                        className={`relative w-10 h-10 sm:w-12 sm:h-12 rounded-2xl border-2 transition-all duration-500 flex items-center justify-center ${
                          timelineProgress >= 75
                            ? "bg-[#B49A4E] text-white border-[#B49A4E] shadow-[0_4px_16px_rgba(180,154,78,0.4)] scale-105"
                            : "bg-gradient-to-br from-[#FAF6EE] to-white border-[#B49A4E]/60 text-[#B49A4E]"
                        }`}
                      >
                        <Utensils className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:scale-110" />
                      </div>
                    </div>
                    <div
                      className={`p-4 sm:p-5 rounded-2xl bg-white border transition-all duration-300 group-hover:-translate-y-1 ${
                        timelineProgress >= 75
                          ? "border-[#B49A4E] shadow-md ring-2 ring-[#B49A4E]/10"
                          : "border-[#E5DEC9] shadow-xs hover:border-[#B49A4E]"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6EE] border border-[#E5DEC9] text-[#B49A4E] font-montserrat text-xs font-bold tracking-wider group-hover:bg-[#B49A4E] group-hover:text-white transition-colors">
                          <Clock className="w-3.5 h-3.5" />
                          3:10 PM
                        </span>
                        <span className="font-montserrat text-[10px] uppercase tracking-widest text-[#5F6150] font-semibold bg-[#FAF8F5] px-2.5 py-0.5 rounded-full border border-[#E5DEC9]/80">
                          የምሳ ግብዣ እና ኬክ
                        </span>
                      </div>
                      <h4 className="font-italiana text-base sm:text-lg text-[#2D2F28] group-hover:text-[#B49A4E] transition-colors mt-2 font-bold">
                        Grand luncheon feast &amp; toasts
                      </h4>
                      <p className="font-cormorant-garamond text-xs sm:text-sm text-[#5F6150] leading-relaxed mt-0.5">
                        Full traditional Ethiopian banquet feast, champagne toasts, and cutting of the wedding cake.
                      </p>
                    </div>
                  </div>

                  {/* Milestone 5: First Dance (4:30 PM) */}
                  <div className="relative group">
                    <div className="absolute -left-12 sm:-left-16 top-1.5 flex items-center justify-center">
                      <div
                        className={`relative w-10 h-10 sm:w-12 sm:h-12 rounded-2xl border-2 transition-all duration-500 flex items-center justify-center ${
                          timelineProgress >= 90
                            ? "bg-[#B49A4E] text-white border-[#B49A4E] shadow-[0_4px_16px_rgba(180,154,78,0.4)] scale-105"
                            : "bg-gradient-to-br from-[#FAF6EE] to-white border-[#B49A4E]/60 text-[#B49A4E]"
                        }`}
                      >
                        <Music className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:rotate-12" />
                      </div>
                    </div>
                    <div
                      className={`p-4 sm:p-5 rounded-2xl bg-white border transition-all duration-300 group-hover:-translate-y-1 ${
                        timelineProgress >= 90
                          ? "border-[#B49A4E] shadow-md ring-2 ring-[#B49A4E]/10"
                          : "border-[#E5DEC9] shadow-xs hover:border-[#B49A4E]"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6EE] border border-[#E5DEC9] text-[#B49A4E] font-montserrat text-xs font-bold tracking-wider group-hover:bg-[#B49A4E] group-hover:text-white transition-colors">
                          <Clock className="w-3.5 h-3.5" />
                          4:30 PM
                        </span>
                        <span className="font-montserrat text-[10px] uppercase tracking-widest text-[#5F6150] font-semibold bg-[#FAF8F5] px-2.5 py-0.5 rounded-full border border-[#E5DEC9]/80">
                          የጭፈራ መክፈቻ &amp; ደስታ
                        </span>
                      </div>
                      <h4 className="font-italiana text-base sm:text-lg text-[#2D2F28] group-hover:text-[#B49A4E] transition-colors mt-2 font-bold">
                        The first dance &amp; celebration
                      </h4>
                      <p className="font-cormorant-garamond text-xs sm:text-sm text-[#5F6150] leading-relaxed mt-0.5">
                        The floor opens for joyful dancing, live music, and evening celebration.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative z-10 space-y-6">
                {/* Event 2 Header Banner */}
                <div className="rounded-2xl bg-[#FCF8F5] border border-[#E5DEC9] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 shadow-xs">
                  <div className="space-y-1 text-left">
                    <div className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-[#BC6B4B] font-bold">
                      <Calendar className="w-3.5 h-3.5 text-[#BC6B4B]" />
                      <span>SATURDAY, JANUARY 24, 2026 · ጥር 16 ቀን 2018</span>
                    </div>
                    <h3 className="font-italiana text-xl sm:text-2xl text-[#2D2F28]">
                      Traditional Melse Celebration
                    </h3>
                    <div className="inline-flex items-center gap-1.5 text-xs font-cormorant-garamond text-[#5F6150]">
                      <MapPin className="w-3.5 h-3.5 text-[#BC6B4B] shrink-0" />
                      <span>Skylight Grand Pavilion · Addis Ababa</span>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E5DEC9] text-[#BC6B4B] text-xs font-montserrat font-bold shadow-xs self-start sm:self-center shrink-0">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#BC6B4B] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#BC6B4B]"></span>
                    </span>
                    <span>Cultural Melse</span>
                  </div>
                </div>

                {/* Vertical Timeline Track for Melse with Dynamic Scroll-Animated Ink Line */}
                <div className="relative pl-12 sm:pl-16 space-y-6 sm:space-y-7 pt-2 text-left">
                  {/* Base Track Line */}
                  <div className="absolute left-[19px] sm:left-[23px] top-4 bottom-6 w-[2px] bg-[#E8E2D5]" />

                  {/* Dynamic Terracotta Ink Rail that Fills as User Scrolls Down */}
                  <div
                    className="absolute left-[19px] sm:left-[23px] top-4 w-[2px] bg-gradient-to-b from-[#BC6B4B] via-[#D48262] to-[#B49A4E] transition-all duration-300 ease-out shadow-[0_0_10px_rgba(188,107,75,0.55)]"
                    style={{ height: `${timelineProgress}%` }}
                  />

                  {/* Traveling Blooming Terracotta Sparkle Marker following Scroll */}
                  <div
                    className="absolute left-[9px] sm:left-[13px] -translate-y-1/2 transition-all duration-300 ease-out pointer-events-none z-20"
                    style={{ top: `${Math.min(96, Math.max(4, timelineProgress))}%` }}
                  >
                    <div className="w-5 h-5 rounded-full bg-white border-2 border-[#BC6B4B] shadow-md flex items-center justify-center animate-pulse">
                      <Sparkles className="w-2.5 h-2.5 text-[#BC6B4B]" />
                    </div>
                  </div>

                  {/* Milestone 1: Habesha Gathering (4:00 PM) */}
                  <div className="relative group">
                    <div className="absolute -left-12 sm:-left-16 top-1.5 flex items-center justify-center">
                      <div
                        className={`relative w-10 h-10 sm:w-12 sm:h-12 rounded-2xl border-2 transition-all duration-500 flex items-center justify-center ${
                          timelineProgress >= 25
                            ? "bg-[#BC6B4B] text-white border-[#BC6B4B] shadow-[0_4px_16px_rgba(188,107,75,0.4)] scale-105"
                            : "bg-gradient-to-br from-[#FCF8F5] to-white border-[#BC6B4B]/60 text-[#BC6B4B]"
                        }`}
                      >
                        <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:rotate-12" />
                      </div>
                    </div>
                    <div
                      className={`p-4 sm:p-5 rounded-2xl bg-white border transition-all duration-300 group-hover:-translate-y-1 ${
                        timelineProgress >= 25
                          ? "border-[#BC6B4B] shadow-md ring-2 ring-[#BC6B4B]/10"
                          : "border-[#E5DEC9] shadow-xs hover:border-[#BC6B4B]"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCF8F5] border border-[#E5DEC9] text-[#BC6B4B] font-montserrat text-xs font-bold tracking-wider group-hover:bg-[#BC6B4B] group-hover:text-white transition-colors">
                          <Clock className="w-3.5 h-3.5" />
                          4:00 PM
                        </span>
                        <span className="font-montserrat text-[10px] uppercase tracking-widest text-[#5F6150] font-semibold bg-[#FAF8F5] px-2.5 py-0.5 rounded-full border border-[#E5DEC9]/80">
                          የባህል ልብስ አቀባበል
                        </span>
                      </div>
                      <h4 className="font-italiana text-base sm:text-lg text-[#2D2F28] group-hover:text-[#BC6B4B] transition-colors mt-2 font-bold">
                        Traditional Habesha Gathering
                      </h4>
                      <p className="font-cormorant-garamond text-xs sm:text-sm text-[#5F6150] leading-relaxed mt-0.5">
                        Welcoming in traditional cultural Habesha Tibeb with Kaba &amp; Gabi.
                      </p>
                    </div>
                  </div>

                  {/* Milestone 2: Gursha & Blessing (5:30 PM) */}
                  <div className="relative group">
                    <div className="absolute -left-12 sm:-left-16 top-1.5 flex items-center justify-center">
                      <div
                        className={`relative w-10 h-10 sm:w-12 sm:h-12 rounded-2xl border-2 transition-all duration-500 flex items-center justify-center ${
                          timelineProgress >= 55
                            ? "bg-[#BC6B4B] text-white border-[#BC6B4B] shadow-[0_4px_16px_rgba(188,107,75,0.4)] scale-105"
                            : "bg-gradient-to-br from-[#FCF8F5] to-white border-[#BC6B4B]/60 text-[#BC6B4B]"
                        }`}
                      >
                        <Heart className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:scale-110 fill-current" />
                      </div>
                    </div>
                    <div
                      className={`p-4 sm:p-5 rounded-2xl bg-white border transition-all duration-300 group-hover:-translate-y-1 ${
                        timelineProgress >= 55
                          ? "border-[#BC6B4B] shadow-md ring-2 ring-[#BC6B4B]/10"
                          : "border-[#E5DEC9] shadow-xs hover:border-[#BC6B4B]"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCF8F5] border border-[#E5DEC9] text-[#BC6B4B] font-montserrat text-xs font-bold tracking-wider group-hover:bg-[#BC6B4B] group-hover:text-white transition-colors">
                          <Clock className="w-3.5 h-3.5" />
                          5:30 PM
                        </span>
                        <span className="font-montserrat text-[10px] uppercase tracking-widest text-[#BC6B4B] font-semibold bg-[#FCF8F5] px-2.5 py-0.5 rounded-full border border-[#E5DEC9]/80">
                          የወላጆች ምርቃት እና ጉርሻ
                        </span>
                      </div>
                      <h4 className="font-italiana text-base sm:text-lg text-[#2D2F28] group-hover:text-[#BC6B4B] transition-colors mt-2 font-bold">
                        Parental Gursha &amp; Blessing
                      </h4>
                      <p className="font-cormorant-garamond text-xs sm:text-sm text-[#5F6150] leading-relaxed mt-0.5">
                        Sacred cultural blessing, parental feast feeding, and traditional wedding songs.
                      </p>
                    </div>
                  </div>

                  {/* Milestone 3: Eskesta & Dancing (7:00 PM) */}
                  <div className="relative group">
                    <div className="absolute -left-12 sm:-left-16 top-1.5 flex items-center justify-center">
                      <div
                        className={`relative w-10 h-10 sm:w-12 sm:h-12 rounded-2xl border-2 transition-all duration-500 flex items-center justify-center ${
                          timelineProgress >= 85
                            ? "bg-[#BC6B4B] text-white border-[#BC6B4B] shadow-[0_4px_16px_rgba(188,107,75,0.4)] scale-105"
                            : "bg-gradient-to-br from-[#FCF8F5] to-white border-[#BC6B4B]/60 text-[#BC6B4B]"
                        }`}
                      >
                        <Music className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:rotate-12" />
                      </div>
                    </div>
                    <div
                      className={`p-4 sm:p-5 rounded-2xl bg-white border transition-all duration-300 group-hover:-translate-y-1 ${
                        timelineProgress >= 85
                          ? "border-[#BC6B4B] shadow-md ring-2 ring-[#BC6B4B]/10"
                          : "border-[#E5DEC9] shadow-xs hover:border-[#BC6B4B]"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCF8F5] border border-[#E5DEC9] text-[#BC6B4B] font-montserrat text-xs font-bold tracking-wider group-hover:bg-[#BC6B4B] group-hover:text-white transition-colors">
                          <Clock className="w-3.5 h-3.5" />
                          7:00 PM
                        </span>
                        <span className="font-montserrat text-[10px] uppercase tracking-widest text-[#5F6150] font-semibold bg-[#FAF8F5] px-2.5 py-0.5 rounded-full border border-[#E5DEC9]/80">
                          እስክስታ &amp; ባህላዊ ጭፈራ
                        </span>
                      </div>
                      <h4 className="font-italiana text-base sm:text-lg text-[#2D2F28] group-hover:text-[#BC6B4B] transition-colors mt-2 font-bold">
                        Eskesta &amp; Cultural Dancing
                      </h4>
                      <p className="font-cormorant-garamond text-xs sm:text-sm text-[#5F6150] leading-relaxed mt-0.5">
                        Joyful Eskesta, cultural rhythms, and celebratory festivities into the night.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Bottom Luxury Notes & Guest Pass CTA */}
            <div className="mt-8 pt-5 border-t border-[#E5DEC9] flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
              <div className="flex items-center gap-2 text-xs font-cormorant-garamond text-[#5F6150]">
                <span className="text-[#B49A4E] text-base">✦</span>
                <span>
                  Dress code: <strong>Habesha Traditional Elegance</strong> or <strong>Black Tie</strong> · Entrance by RSVP pass
                </span>
              </div>
              <button
                onClick={() => setShowPassModal(true)}
                className="px-4 py-1.5 rounded-full bg-[#FAF6EE] hover:bg-[#B49A4E] text-[#B49A4E] hover:text-white border border-[#E5DEC9] font-montserrat text-[11px] font-bold transition-all duration-300 flex items-center gap-1.5 cursor-pointer shadow-xs shrink-0"
              >
                <Ticket className="w-3.5 h-3.5" />
                <span>View Guest Pass</span>
              </button>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 7: VENUE & GOOGLE MAPS — ARCHED ARCHITECTURAL SANCTUARY
            (Unique Shape: Cathedral Arch Panorama with Concierge Concave Bar)
            ========================================================================= */}
        <section className="text-center space-y-5">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#B49A4E]/15 border border-[#B49A4E]/30 text-[#B49A4E] text-[10px] font-montserrat uppercase tracking-[0.2em] font-bold">
              <MapPin className="w-3 h-3 text-[#B49A4E]" />
              <span>VENUE LOCATIONS • የስነ-ስርዓቱ ቦታ</span>
            </div>
            <h2 className="font-italiana text-2xl sm:text-3xl text-[#2D2F28]">
              Where to find us
            </h2>
          </div>

          {/* Standard Package 2-Event Toggle Pill (Wedding vs Melse) */}
          <div className="inline-flex p-1.5 rounded-full bg-white border border-[#E5DEC9] shadow-xs">
            <button
              type="button"
              onClick={() => setActiveVenueTab("wedding")}
              className={`px-4 sm:px-5 py-1.5 rounded-full text-xs font-montserrat font-bold transition-all cursor-pointer ${
                activeVenueTab === "wedding"
                  ? "bg-gradient-to-r from-[#B49A4E] to-[#C9AC5D] text-white shadow-xs"
                  : "text-[#5F6150] hover:text-[#2D2F28]"
              }`}
            >
              Wedding Reception (Hilton)
            </button>
            <button
              type="button"
              onClick={() => setActiveVenueTab("melse")}
              className={`px-4 sm:px-5 py-1.5 rounded-full text-xs font-montserrat font-bold transition-all cursor-pointer ${
                activeVenueTab === "melse"
                  ? "bg-gradient-to-r from-[#BC6B4B] to-[#D48262] text-white shadow-xs"
                  : "text-[#5F6150] hover:text-[#2D2F28]"
              }`}
            >
              Melse Celebration (Skylight)
            </button>
          </div>

          {/* Cathedral Arch Architectural Panorama Showcase */}
          <div className="relative max-w-lg mx-auto rounded-t-[84px] rounded-b-[28px] overflow-hidden border-2 border-[#B49A4E]/60 shadow-[0_20px_50px_rgba(45,47,40,0.18)] h-[440px] sm:h-[470px] flex flex-col justify-between p-5 sm:p-6 text-white group">
            {/* Background Venue Image */}
            <Image
              src={activeVenueTab === "melse" ? "/venue-skylight.jpg" : "/venue-hilton.jpg"}
              alt={activeVenueTab === "melse" ? "Skylight Grand Pavilion" : "Hilton International Hotel"}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90"
              sizes="(max-width: 768px) 100vw, 550px"
              priority
            />

            {/* Cinematic Gradient Vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#161713] via-[#161713]/55 to-black/35 pointer-events-none" />

            {/* Top Cathedral Arch Crest */}
            <div className="relative z-10 text-center pt-2">
              <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-[10px] font-montserrat uppercase tracking-[0.2em] font-bold text-amber-200 shadow-sm">
                <Sparkles className="w-3 h-3 text-[#B49A4E]" />
                {activeVenueTab === "melse" ? "EVENT 2 · TRADITIONAL MELSE" : "EVENT 1 · WEDDING CEREMONY"}
              </span>
            </div>

            {/* Bottom Concierge Location Panel */}
            <div className="relative z-10 rounded-2xl bg-[#1C1E17]/85 backdrop-blur-md p-4 sm:p-5 border border-white/15 space-y-3 shadow-2xl text-left">
              <div>
                <span className="font-montserrat text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold block mb-0.5">
                  {activeVenueTab === "melse" ? "SATURDAY, JAN 24 · 4:00 PM" : "THURSDAY, JAN 22 · 11:00 AM"}
                </span>
                <h3 className="font-italiana text-2xl sm:text-[1.7rem] text-white font-bold tracking-wide leading-tight">
                  {activeVenueTab === "melse" ? "Skylight Grand Pavilion" : "Hilton International Hotel"}
                </h3>
                <p className="font-cormorant-garamond text-xs sm:text-sm text-stone-200 mt-1 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span>
                    {activeVenueTab === "melse"
                      ? "Grand Pavilion & Sanctuary · Bole Airport Road, Addis Ababa"
                      : "Grand Ballroom · Menelik II Avenue, Kirkos, Addis Ababa"}
                  </span>
                </p>
              </div>

              {/* Action Buttons: Google Maps & Copy Address */}
              <div className="flex items-center gap-2 pt-1">
                <a
                  href={
                    activeVenueTab === "melse"
                      ? "https://maps.google.com/?q=Ethiopian+Skylight+Hotel+Addis+Ababa"
                      : "https://maps.google.com/?q=Hilton+Addis+Ababa"
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#B49A4E] to-[#C9AC5D] hover:from-[#9E843D] hover:to-[#B49A4E] text-white font-montserrat text-xs uppercase tracking-wider font-bold transition-all cursor-pointer shadow-md flex items-center justify-center gap-2 btn-shimmer"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Open in Google Maps</span>
                </a>
                <button
                  type="button"
                  onClick={() =>
                    copyAddress(
                      activeVenueTab === "melse"
                        ? "Skylight Grand Pavilion & Sanctuary, Bole Airport Road, Addis Ababa"
                        : "Hilton International Hotel Grand Ballroom, Menelik II Avenue, Kirkos, Addis Ababa",
                      activeVenueTab === "melse"
                    )
                  }
                  className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-stone-200 hover:text-white transition-all cursor-pointer"
                  title="Copy Address"
                >
                  {(activeVenueTab === "melse" ? addressCopied2 : addressCopied1) ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 8: DRESS CODE — OPEN CULTURAL LOOKBOOK & FABRIC SWATCHES (NO BOX!)
            ========================================================================= */}
        <section className="max-w-lg mx-auto text-center space-y-4 py-4">
          {/* Traditional Ethiopian Tibeb Ribbon Divider */}
          <div className="flex items-center justify-center gap-3 text-[#B49A4E]">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#B49A4E]" />
            <span className="text-xs tracking-widest font-mono">❖ ❖ ❖</span>
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#B49A4E]" />
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-montserrat uppercase tracking-[0.25em] text-[#B49A4E] font-bold block">
              ETHIOPIAN CULTURAL ATTIRE • የአለባበስ መመሪያ
            </span>
            <h2 className="font-italiana text-3xl sm:text-4xl text-[#2D2F28] tracking-wide font-bold">
              Habesha Kemis
            </h2>
          </div>

          <p className="font-serif text-base sm:text-lg text-[#BC6B4B] font-bold leading-relaxed max-w-md mx-auto">
            የሠርጋችን የአለባበስ ሥነ-ስርዓት የሀበሻ ቀሚስ ነው። ካላችሁ የሀበሻ ቀሚስ ለብሳችሁ እንድትገኙልን በፍቅር እንጋብዛለን።
          </p>

          <p className="font-cormorant-garamond italic text-sm text-[#5F6150] max-w-md mx-auto leading-relaxed">
            Our wedding honors our cultural heritage in traditional Habesha Kemis. If you have Habesha Kemis, we would love for you to wear it to celebrate our special day!
          </p>

          {/* Two Large Tactile Circular Fabric Swatch Discs */}
          <div className="pt-2 flex items-center justify-center gap-6 sm:gap-10">
            {/* Swatch 1: Shemma White */}
            <div className="flex flex-col items-center space-y-1.5 group cursor-default">
              <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full p-1 bg-white border-2 border-[#B49A4E] shadow-md group-hover:scale-105 transition-transform duration-300">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-[#FFFDF9] via-[#FAF7F0] to-[#EAE4D5] border border-amber-300 shadow-inner flex items-center justify-center">
                  <span className="text-[9px] font-mono text-[#B49A4E] font-bold tracking-tighter">SHEMMA</span>
                </div>
              </div>
              <span className="font-montserrat text-xs font-bold text-[#2D2F28]">Shemma White</span>
              <span className="font-serif text-[11px] text-[#5F6150]">የሸማ ነጭ</span>
            </div>

            {/* Swatch 2: Golden Tibeb */}
            <div className="flex flex-col items-center space-y-1.5 group cursor-default">
              <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full p-1 bg-white border-2 border-[#D4AF37] shadow-md group-hover:scale-105 transition-transform duration-300">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-[#F5DE93] via-[#D4AF37] to-[#9E822E] border border-white shadow-inner flex items-center justify-center">
                  <span className="text-[9px] font-mono text-white font-bold tracking-tighter">TIBEB</span>
                </div>
              </div>
              <span className="font-montserrat text-xs font-bold text-[#2D2F28]">Golden Tibeb</span>
              <span className="font-serif text-[11px] text-[#5F6150]">ወርቃማ ጥበብ</span>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 9: VIP ENTRANCE PASS — REAL BOARDING PASS TICKET WITH CUTOUT NOTCHES
            (Unique Shape: Perforated Concert/Airline Ticket with Side Cutouts)
            ========================================================================= */}
        <section id="qr-pass-section" className="scroll-mt-24 text-center space-y-3 max-w-sm mx-auto">
          {/* Authentic Physical Golden Ticket with Notch Cutouts */}
          <div className="relative bg-gradient-to-b from-[#FFFDF9] via-[#FAF5E8] to-[#FFF9EE] border-2 border-[#B49A4E] shadow-[0_15px_35px_rgba(180,154,78,0.18)] p-6 rounded-3xl overflow-hidden space-y-4">
            {/* Left and Right Ticket Punch Notches (Holes) */}
            <div className="absolute -left-3.5 top-[62%] -translate-y-1/2 w-7 h-7 rounded-full bg-[#FAF8F5] border-r-2 border-[#B49A4E] shadow-inner" />
            <div className="absolute -right-3.5 top-[62%] -translate-y-1/2 w-7 h-7 rounded-full bg-[#FAF8F5] border-l-2 border-[#B49A4E] shadow-inner" />

            {/* Boarding Pass Header Barcode Style Header */}
            <div className="space-y-1">
              <div className="flex items-center justify-between border-b border-[#E5DEC9] pb-2 text-[9px] font-mono uppercase tracking-widest text-[#B49A4E] font-bold">
                <span>VIP ADMIT ONE</span>
                <span>BOARDING PASS</span>
                <span>JAN 22, 2026</span>
              </div>
              <h2 className="font-italiana text-2xl sm:text-3xl text-[#2D2F28] font-bold pt-1">
                Sisay &amp; Rebika Wedding
              </h2>
              <p className="font-cormorant-garamond text-xs text-[#5F6150]">
                Present this verified boarding pass at the entrance for smooth check-in.
              </p>
            </div>

            {/* Verified QR Code Card */}
            <div className="relative aspect-square w-36 sm:w-40 mx-auto rounded-2xl overflow-hidden bg-white p-2.5 border-2 border-[#B49A4E]/60 shadow-md flex items-center justify-center">
              {coupleQrUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={coupleQrUrl}
                  alt="Sisay & Rebika Wedding QR Entrance Pass"
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-stone-400 font-mono text-xs">
                  Generating pass...
                </div>
              )}
            </div>

            {/* Dotted Perforation Tear-Off Line Across Cutouts */}
            <div className="pt-2 border-t-2 border-dashed border-[#B49A4E]/40 space-y-2">
              <span className="font-montserrat text-[9px] tracking-widest uppercase text-[#5F6150] block font-bold">
                PASS CODE / የፈቃድ ኮድ
              </span>
              <div className="flex items-center justify-center gap-2">
                <span className="font-mono text-base font-extrabold text-[#2D2F28] tracking-widest bg-white px-3 py-1 rounded-lg border border-[#E5DEC9] shadow-xs">
                  {couplePassCode}
                </span>
                <button
                  type="button"
                  onClick={copyCouplePass}
                  className="p-1.5 rounded-lg border border-[#E5DEC9] hover:border-[#B49A4E] text-[#B49A4E] bg-white transition-all cursor-pointer shadow-xs"
                  title="Copy Code"
                >
                  {qrCopied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
              <p className="text-[10px] font-mono text-[#5F6150]">
                GATE: GRAND BALLROOM · HILTON ADDIS ABABA
              </p>
            </div>
          </div>

          {/* Action Buttons: 1-Click Download & Copy */}
          <div className="flex items-center justify-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={downloadPassPng}
              className="px-5 py-2.5 rounded-full bg-[#B49A4E] hover:bg-[#9C823B] text-white font-montserrat text-[11px] tracking-wider uppercase font-bold flex items-center gap-1.5 shadow-md shadow-amber-500/15 transition-all cursor-pointer hover:scale-102"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Pass</span>
            </button>
            <button
              type="button"
              onClick={copyCouplePass}
              className="px-5 py-2.5 rounded-full border border-[#B49A4E] text-[#B49A4E] hover:bg-[#FAF8F5] font-montserrat text-[11px] tracking-wider uppercase font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{qrCopied ? "Copied!" : "Copy Code"}</span>
            </button>
          </div>
        </section>

        {/* =========================================================================
            SECTION 10: SAY YOU'LL BE THERE — VINTAGE ROYAL WEDDING POSTCARD
            (Unique Shape: Engraved RSVP Postcard with Postage Stamp & Dotted Lines)
            ========================================================================= */}
        <section id="rsvp" className="scroll-mt-24 max-w-md mx-auto rounded-3xl border-2 border-[#B49A4E]/50 ring-4 ring-[#FAF7F0] ring-offset-2 ring-offset-[#B49A4E]/20 bg-[#FAF7F0] p-6 sm:p-7 shadow-xl space-y-4 relative overflow-hidden">
          {/* Vintage Postage Stamp in Top Right Corner */}
          <div className="absolute top-4 right-4 w-14 h-16 rounded-md bg-white border border-[#B49A4E] p-1 shadow-xs text-center flex flex-col justify-between pointer-events-none rotate-3">
            <span className="text-[7px] font-mono text-[#B49A4E] font-bold block">ጥሪ 2026</span>
            <Heart className="w-4 h-4 text-[#B49A4E] fill-[#B49A4E]/20 mx-auto" />
            <span className="text-[6px] font-mono text-[#5F6150] block">POSTAGE</span>
          </div>

          <div className="text-left space-y-0.5 pr-14">
            <span className="font-mono text-[9px] uppercase tracking-widest text-[#B49A4E] font-bold block">
              RÉPONDEZ S&apos;IL VOUS PLAÎT
            </span>
            <h2 className="font-italiana text-2xl sm:text-3xl text-[#2D2F28] font-bold">
              Say you&apos;ll be there
            </h2>
            <p className="font-cormorant-garamond italic text-xs text-[#5F6150]">
              Kindly reply by January 15, 2026 to reserve your banquet seat.
            </p>
          </div>

          {!rsvpSubmitted ? (
            <form onSubmit={handleRsvpSubmit} className="space-y-3.5 text-left pt-1">
              {/* Joyfully Accepts / Regretfully Declines */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setRsvpStatus("ATTENDING")}
                  className={`py-2 px-3 rounded-xl border text-xs font-montserrat font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                    rsvpStatus === "ATTENDING"
                      ? "border-[#B49A4E] bg-white text-[#2D2F28] ring-2 ring-[#B49A4E]/30 shadow-xs"
                      : "border-[#E5DEC9] bg-[#FAF8F5]/60 text-[#5F6150] hover:border-[#B49A4E]"
                  }`}
                >
                  <Check className="w-3.5 h-3.5 text-[#B49A4E]" />
                  <span>Joyfully accepts</span>
                </button>

                <button
                  type="button"
                  onClick={() => setRsvpStatus("DECLINED")}
                  className={`py-2 px-3 rounded-xl border text-xs font-montserrat font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                    rsvpStatus === "DECLINED"
                      ? "border-[#BC6B4B] bg-white text-[#2D2F28] ring-2 ring-[#BC6B4B]/30 shadow-xs"
                      : "border-[#E5DEC9] bg-[#FAF8F5]/60 text-[#5F6150] hover:border-[#BC6B4B]"
                  }`}
                >
                  <X className="w-3.5 h-3.5 text-[#BC6B4B]" />
                  <span>Regretfully declines</span>
                </button>
              </div>

              {/* Name - Styled as Handwriting Baseline Fill */}
              <div>
                <label className="block text-[11px] font-montserrat text-[#2D2F28] mb-0.5 font-bold">
                  Your Full Name (ሙሉ ስም) *
                </label>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g. Dr. Yohannes Tadesse"
                  className="w-full px-3 py-2 rounded-xl border-b-2 border-dotted border-[#B49A4E] bg-white/90 text-xs text-[#2D2F28] focus:outline-none focus:border-[#B49A4E] focus:bg-white shadow-2xs"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-[11px] font-montserrat text-[#2D2F28] mb-0.5 font-bold">
                  Phone Number (ስልክ ቁጥር) *
                </label>
                <input
                  type="tel"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  placeholder="+251 9..."
                  className="w-full px-3 py-2 rounded-xl border-b-2 border-dotted border-[#B49A4E] bg-white/90 text-xs text-[#2D2F28] focus:outline-none focus:border-[#B49A4E] focus:bg-white shadow-2xs"
                />
              </div>

              {/* Plus Ones & Meal Preference */}
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-montserrat text-[#2D2F28] mb-0.5 font-bold">
                    Plus-Ones
                  </label>
                  <select
                    value={plusOnes}
                    onChange={(e) => setPlusOnes(e.target.value)}
                    className="w-full px-2.5 py-2 rounded-xl border border-[#E5DEC9] bg-white text-xs text-[#2D2F28] focus:outline-none focus:border-[#B49A4E] shadow-2xs"
                  >
                    <option value="0">Just Me</option>
                    <option value="1">+1 Guest</option>
                    <option value="2">+2 Guests</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-montserrat text-[#2D2F28] mb-0.5 font-bold">
                    Meal Preference
                  </label>
                  <select
                    value={dietary}
                    onChange={(e) => setDietary(e.target.value)}
                    className="w-full px-2.5 py-2 rounded-xl border border-[#E5DEC9] bg-white text-xs text-[#2D2F28] focus:outline-none focus:border-[#B49A4E] shadow-2xs"
                  >
                    <option value="Traditional Feast">Traditional Feast</option>
                    <option value="Fasting / Vegetarian">Fasting / Vegetarian</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmittingRsvp}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#B49A4E] via-[#C9AC5D] to-[#B49A4E] hover:from-[#9E843D] hover:to-[#B49A4E] text-white font-montserrat text-xs uppercase tracking-widest font-bold transition-all cursor-pointer shadow-md shadow-[#B49A4E]/25 mt-2 btn-shimmer"
              >
                {isSubmittingRsvp ? "Sending..." : "Confirm My Attendance ♡"}
              </button>
            </form>
          ) : (
            <div className="text-center space-y-4 py-3 animate-fade-in-up">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto shadow-xs">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="font-italiana text-2xl text-[#2D2F28] font-bold">
                Thank you, {guestName}!
              </h3>
              <p className="font-cormorant-garamond text-sm text-[#5F6150]">
                Your RSVP attendance has been confirmed for Sisay &amp; Rebika&apos;s wedding.
              </p>

              {/* Entrance Pass Ticket Card */}
              <div className="p-4 rounded-2xl border border-[#E5DEC9] bg-white space-y-1.5 shadow-xs">
                <span className="font-montserrat text-[10px] uppercase tracking-widest text-[#B49A4E] font-bold block">
                  ENTRANCE PASS CODE
                </span>
                <span className="font-mono text-base font-bold text-[#2D2F28]">
                  {couplePassCode}
                </span>
                <p className="text-[11px] text-[#5F6150]">
                  Please present this pass or your name at the entrance.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowPassModal(true)}
                className="px-6 py-2.5 rounded-full border border-[#B49A4E] text-[#B49A4E] hover:bg-[#B49A4E] hover:text-white font-montserrat text-xs uppercase tracking-wider font-bold transition-all cursor-pointer shadow-xs"
              >
                View Full QR Entrance Pass
              </button>
            </div>
          )}
        </section>

        {/* =========================================================================
            SECTION 11: CASH BLESSINGS — TWO 3D SILK GIFT ENVELOPES (OUTSIDE IMAGE BACKGROUND)
            ========================================================================= */}
        <section className="max-w-lg mx-auto text-center space-y-3 pt-2">
          <div className="space-y-1">
            <span className="text-[10px] font-montserrat uppercase tracking-[0.2em] text-[#B49A4E] font-bold block">
              GIFT ENVELOPES • የስጦታ ደብዳቤዎች
            </span>
            <h2 className="font-italiana text-2xl sm:text-3xl text-[#2D2F28] font-bold">
              Cash Blessings &amp; Keepsake Card
            </h2>
            <p className="font-cormorant-garamond italic text-xs text-[#5F6150]">
              Send digital gift envelopes via Telebirr or CBE, or download your personalized story card.
            </p>
          </div>

          {/* Two 3D Silk Gift Envelopes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {/* Envelope 1: Telebirr Gift Envelope */}
            <button
              type="button"
              onClick={() => setShowGiftModal(true)}
              className="p-4 rounded-2xl bg-gradient-to-br from-[#FAF8F5] via-white to-[#F5F1E6] border-2 border-[#B49A4E]/60 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left flex items-center justify-between group cursor-pointer"
            >
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#B49A4E]/15 text-[#B49A4E] text-[9px] font-mono font-bold uppercase tracking-wider">
                  <Gift className="w-3 h-3" />
                  <span>Telebirr</span>
                </div>
                <h4 className="font-montserrat text-sm font-bold text-[#2D2F28] group-hover:text-[#B49A4E] transition-colors">
                  Telebirr Envelope
                </h4>
                <p className="font-serif text-[11px] text-[#5F6150]">
                  የቴሌብር ስጦታ ደብዳቤ
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-[#FAF6EE] border border-[#B49A4E] flex items-center justify-center text-[#B49A4E] font-serif font-bold text-sm shadow-xs group-hover:scale-110 transition-transform">
                ብር
              </div>
            </button>

            {/* Envelope 2: CBE Bank Gift Envelope */}
            <button
              type="button"
              onClick={() => setShowGiftModal(true)}
              className="p-4 rounded-2xl bg-gradient-to-br from-[#FAF8F5] via-white to-[#F5F1E6] border-2 border-[#BC6B4B]/60 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left flex items-center justify-between group cursor-pointer"
            >
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#BC6B4B]/15 text-[#BC6B4B] text-[9px] font-mono font-bold uppercase tracking-wider">
                  <Gift className="w-3 h-3" />
                  <span>CBE Bank</span>
                </div>
                <h4 className="font-montserrat text-sm font-bold text-[#2D2F28] group-hover:text-[#BC6B4B] transition-colors">
                  CBE Transfer
                </h4>
                <p className="font-serif text-[11px] text-[#5F6150]">
                  የኢትዮጵያ ንግድ ባንክ
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-[#FCF8F5] border border-[#BC6B4B] flex items-center justify-center text-[#BC6B4B] font-mono font-bold text-xs shadow-xs group-hover:scale-110 transition-transform">
                CBE
              </div>
            </button>
          </div>
        </section>

        {/* =========================================================================
            SECTION 12: FINALE — "SEE YOU THERE!" EXCLUSIVE WEDDING PHOTO BACKGROUND
            (Featuring wedding photograph of both Sisay & Rebika, luxury overlay,
            gold laurel signature, and floating RSVP action)
            ========================================================================= */}
        <section className="relative rounded-[36px] sm:rounded-[48px] overflow-hidden border-2 border-[#B49A4E]/60 shadow-[0_25px_60px_rgba(0,0,0,0.25)] min-h-[580px] sm:min-h-[640px] flex flex-col justify-between p-5 sm:p-7 text-white text-center group">
          {/* Background Wedding Image of Both Sisay & Rebika pinned to top so heads/faces are 100% visible */}
          <Image
            src="/weeding-three.jpg"
            alt="Sisay & Rebika Wedding"
            fill
            priority
            className="object-cover object-top filter brightness-[0.88] contrast-[1.05] group-hover:scale-102 transition-transform duration-1000"
            sizes="(max-width: 768px) 100vw, 750px"
          />

          {/* Seamless Edge-to-Edge Dark Vignette Overlay Covering 100% of the Image */}
          <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-black/50 via-black/25 to-[#12130F]/90 pointer-events-none z-0" />

          {/* Ambient Warm Gold Shimmer */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-80 h-80 bg-[#B49A4E]/15 rounded-full blur-3xl pointer-events-none z-0" />

          {/* Top Pill - Couples Names & Year */}
          <div className="relative z-10 pt-2">
            <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-[10px] font-montserrat uppercase tracking-[0.25em] font-bold text-[#F5DE93] shadow-md">
              <Sparkles className="w-3 h-3 text-[#D4AF37]" />
              <span>SISAY &amp; REBIKA · JANUARY 2026</span>
            </span>
          </div>

          {/* Bottom Frosted Glass Luxury Finale Panel */}
          <div className="relative z-10 rounded-3xl bg-[#161713]/85 backdrop-blur-md border border-white/20 p-5 sm:p-6 space-y-3 shadow-2xl text-center">
            {/* Gold Botanical Laurel Sprig Vector Arch */}
            <div className="w-24 mx-auto text-[#D4AF37]">
              <svg viewBox="0 0 96 30" aria-hidden="true" className="w-full drop-shadow-md">
                <path d="M8 15h80" stroke="currentColor" strokeWidth="1" fill="none" strokeLinecap="round" />
                <g fill="currentColor" opacity=".95">
                  <ellipse cx="34" cy="10" rx="7" ry="2.8" transform="rotate(-22 34 10)" />
                  <ellipse cx="48" cy="8" rx="7" ry="2.8" transform="rotate(-2 48 8)" />
                  <ellipse cx="62" cy="10" rx="7" ry="2.8" transform="rotate(22 62 10)" />
                  <ellipse cx="41" cy="20" rx="7" ry="2.8" transform="rotate(18 41 20)" />
                  <ellipse cx="55" cy="20" rx="7" ry="2.8" transform="rotate(-18 55 20)" />
                </g>
              </svg>
            </div>

            <div className="space-y-1">
              <h2 className="font-italiana text-3xl sm:text-4xl text-white tracking-wide font-bold drop-shadow-md">
                See You There!
              </h2>

              <p className="font-serif text-lg sm:text-xl text-[#F5DE93] font-bold drop-shadow-sm">
                በሠርጋችን ላይ በደስታ እንጠብቃችኋለን!
              </p>

              <p className="font-cormorant-garamond italic text-xs sm:text-sm text-stone-200">
                We wait for you with open hearts and joy.
              </p>
            </div>

            {/* Couple Signature & Details */}
            <div className="space-y-0.5 pt-0.5">
              <p className="font-italiana text-2xl sm:text-3xl text-white font-bold drop-shadow-md">
                <span>{groom.english}</span>
                <span className="text-[0.75em] text-[#D4AF37] px-2 font-serif italic">&amp;</span>
                <span>{bride.english}</span>
              </p>
              <p className="font-serif text-xs text-stone-300">
                {coupleTitleAmharic}
              </p>
              <p className="font-montserrat text-[10px] sm:text-[11px] tracking-widest uppercase text-[#F5DE93] font-semibold pt-0.5">
                January 22 &amp; 24, 2026 · Hilton International Grand Ballroom
              </p>
            </div>

            {/* Floating Actions */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5">
              <a
                href="#rsvp"
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#B49A4E] to-[#C9AC5D] hover:from-[#9E843D] hover:to-[#B49A4E] text-white font-montserrat text-xs tracking-wider uppercase font-bold transition-all shadow-xl cursor-pointer hover:scale-105 btn-shimmer"
              >
                Say You&apos;ll Be There (RSVP) ↑
              </a>
              <button
                type="button"
                onClick={() => {
                  setGateOpen(false);
                  if (typeof window !== "undefined") {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }
                }}
                className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white font-montserrat text-xs tracking-wider uppercase font-semibold transition-all duration-300 cursor-pointer shadow-sm hover:scale-105"
              >
                Replay Envelope ↻
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* =========================================================================
          MODALS: LIGHTBOX, GIFT, PASS
          ========================================================================= */}

      {/* 1. Fullscreen Lightbox Modal */}
      {lightboxPhoto && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4">
          <button
            onClick={() => setLightboxPhoto(null)}
            className="absolute top-6 right-6 p-3 rounded-full bg-stone-900/80 hover:bg-stone-800 text-white transition-all cursor-pointer"
            title="Close"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="relative max-w-xl max-h-[90vh] w-full aspect-[3/4] rounded-2xl overflow-hidden border border-white/20 bg-black">
            <Image src={lightboxPhoto} alt="Wedding Photo Preview" fill className="object-contain" />
          </div>
        </div>
      )}

      {/* 2. Cash Blessings Modal */}
      <CashBlessingModal
        brideName={bride.english}
        groomName={groom.english}
        isOpen={showGiftModal}
        onClose={() => setShowGiftModal(false)}
      />

      {/* 3. Pass Modal */}
      {showPassModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in-up">
          <div className="relative max-w-md w-full rounded-3xl bg-white border border-[#E5DEC9] p-6 sm:p-8 shadow-2xl text-center space-y-5">
            <button
              onClick={() => setShowPassModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-[#FAF8F5] text-stone-400 hover:text-stone-700"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="font-italiana text-2xl text-[#2D2F28]">
              Official Entrance Pass
            </div>
            <p className="font-mono text-xs text-[#B49A4E]">
              {couplePassCode}
            </p>

            <div className="p-4 bg-white rounded-2xl inline-block shadow-sm border border-[#E5DEC9] mx-auto">
              {coupleQrUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={coupleQrUrl} alt="Wedding Entrance Pass" className="w-48 h-48 mx-auto" />
              )}
            </div>

            <div className="text-xs text-[#5F6150] space-y-1.5 bg-[#FAF8F5] p-4 rounded-xl text-left border border-[#E5DEC9]">
              <div className="flex justify-between">
                <span>Couple:</span>
                <span className="font-bold text-[#2D2F28]">Sisay & Rebika</span>
              </div>
              <div className="flex justify-between">
                <span>Events:</span>
                <span className="font-bold text-[#2D2F28]">2 (Wedding + Melse)</span>
              </div>
              <div className="flex justify-between">
                <span>Venue:</span>
                <span className="font-bold text-[#2D2F28]">Hilton International</span>
              </div>
            </div>

            <button
              onClick={() => setShowPassModal(false)}
              className="w-full py-3 rounded-full bg-[#B49A4E] text-white font-montserrat text-xs uppercase tracking-wider cursor-pointer hover:bg-[#9C823B] transition-colors"
            >
              Done & Return
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
