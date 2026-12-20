"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { InvitationData } from "@/types/invitation";
import EnvelopeOpener from "@/components/invitation/EnvelopeOpener";
import MusicPlayer from "@/components/invitation/MusicPlayer";
import RsvpModal from "@/components/invitation/RsvpModal";
import RsvpLockedModal from "@/components/invitation/RsvpLockedModal";
import CashBlessingModal from "@/components/invitation/CashBlessingModal";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { generateQrDataUrl, generateCouplePassCode } from "@/lib/qr";
import { Check, ChevronLeft, ChevronRight, Download, Gift, Heart, MapPin, Phone, QrCode } from "lucide-react";

type ScheduleItem = { time: string; title: string; description?: string };

type ExtendedInvitation = InvitationData & {
  storyImageUrl?: string;
  venueImageUrl?: string;
  closingImageUrl?: string;
  mapUrl?: string;
  storyTitle?: string;
  storyText?: string;
  organizerName?: string;
  organizerRole?: string;
  organizerPhone?: string;
  rsvpDeadline?: string;
};

/* ----------------------------- Sage & Ivory Palette ----------------------------- */
const SAGE_DARK = "#4A5A4B";
const SAGE_DEEP = "#3A483B";
const SAGE_TEXT = "#344236";
const SAGE_MUTED = "#6F7D6C";
const IVORY = "#F4F0E8";
const IVORY_CARD = "#FAF7F2";
const BORDER_STONE = "#DDD6C8";

const DEFAULT_TIMELINE: ScheduleItem[] = [
  {
    time: "09:00 AM – 10:30 AM",
    title: "Morning Blessing & Family Preparation",
    description: "Traditional coffee ceremony, elder blessings, and preparations with family",
  },
  {
    time: "10:30 AM – 11:30 AM",
    title: "Guest Arrival & Groom's Welcome",
    description: "Warm reception of guests and joyful arrival of the groom's procession",
  },
  {
    time: "11:30 AM – 01:00 PM",
    title: "Wedding Ceremony & Exchange of Vows",
    description: "Sacred marriage vows, ring exchange, and official blessing of the union",
  },
  {
    time: "01:00 PM – 03:00 PM",
    title: "Traditional Wedding Banquet & Lunch",
    description: "Festive Ethiopian & continental feast with family toasts and speeches",
  },
  {
    time: "03:00 PM – 04:30 PM",
    title: "Couple & Family Photo Session",
    description: "Group portraits with parents, bridal party, and honored guests",
  },
  {
    time: "04:30 PM – 06:00 PM",
    title: "Cake Cutting & First Dance",
    description: "Champagne toast, ceremonial cake cutting, and the couple's first dance",
  },
  {
    time: "06:00 PM – 09:30 PM",
    title: "Evening Celebration & Traditional Dance",
    description: "Live music, Eskista, and joyful dancing into the night",
  },
];

/* ------------------------------ Decorative SVGs ------------------------------ */

/** Organic torn-paper edge transitioning between sage and ivory sections. */
function TornEdge({
  above,
  below,
  flip = false,
}: {
  above: string;
  below: string;
  flip?: boolean;
}) {
  return (
    <div
      style={{ background: above }}
      className={`leading-[0] select-none pointer-events-none ${flip ? "scale-x-[-1]" : ""}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1200 44" preserveAspectRatio="none" className="block w-full h-7 sm:h-9">
        <path
          fill={below}
          d="M0,44 L0,22 L28,25 L62,15 L96,21 L134,12 L175,24 L212,14 L256,22 L298,10 L345,20 L390,14 L438,26 L482,11 L530,21 L575,13 L620,24 L668,12 L716,22 L762,10 L810,21 L858,15 L905,25 L952,12 L998,21 L1045,13 L1094,23 L1142,14 L1178,20 L1200,17 L1200,44 Z"
        />
      </svg>
    </div>
  );
}

/** Illustrated minimalist street map card matching the venue map in the design. */
function IllustratedVenueMap({
  venueName,
  venueAddress,
  mapHref,
}: {
  venueName: string;
  venueAddress: string;
  mapHref: string;
}) {
  return (
    <a
      href={mapHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${venueName} in Google Maps`}
      className="group relative block w-full aspect-[16/10] overflow-hidden border border-white/25 bg-[#EAEBE6]"
    >
      <svg viewBox="0 0 400 250" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        {/* Map base */}
        <rect width="400" height="250" fill="#EFEFE9" />
        {/* Soft park & water shapes */}
        <path d="M0,185 Q90,155 180,190 T400,175 L400,250 L0,250 Z" fill="#DDE6DB" />
        <path d="M250,0 L400,0 L400,95 Q330,80 280,45 Z" fill="#DDE6DB" />
        <path d="M0,30 Q120,65 215,35 T400,55" fill="none" stroke="#C7D7DF" strokeWidth="10" />
        {/* Urban grid blocks */}
        <rect x="28" y="65" width="70" height="44" rx="4" fill="#E4E4DC" />
        <rect x="118" y="68" width="84" height="52" rx="4" fill="#E4E4DC" />
        <rect x="225" y="72" width="66" height="48" rx="4" fill="#E4E4DC" />
        <rect x="308" y="84" width="68" height="46" rx="4" fill="#E4E4DC" />
        <rect x="42" y="128" width="80" height="42" rx="4" fill="#E4E4DC" />
        <rect x="148" y="135" width="90" height="42" rx="4" fill="#E4E4DC" />
        {/* Street lines */}
        <path d="M0,58 L400,72" stroke="#FFFFFF" strokeWidth="5" />
        <path d="M0,122 L400,134" stroke="#FFFFFF" strokeWidth="6" />
        <path d="M0,184 L400,170" stroke="#FFFFFF" strokeWidth="4" />
        <path d="M108,0 L94,250" stroke="#FFFFFF" strokeWidth="5" />
        <path d="M214,0 L204,250" stroke="#FFFFFF" strokeWidth="7" />
        <path d="M300,0 L314,250" stroke="#FFFFFF" strokeWidth="4.5" />
        {/* Tiny street labels */}
        <text x="218" y="116" fontSize="8" fill="#7D837B" fontFamily="sans-serif">
          {venueName.slice(0, 24)}
        </text>
        <text x="122" y="196" fontSize="7" fill="#8C928A" fontFamily="sans-serif">
          {venueAddress.slice(0, 32)}
        </text>
      </svg>

      {/* Center Red Location Pin with subtle pulse */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative flex flex-col items-center -mt-3 ms-pin-bounce transition-transform duration-300 group-hover:scale-110">
          <span className="absolute -bottom-1 h-2.5 w-5 rounded-full bg-black/25 blur-[2px]" />
          <svg viewBox="0 0 36 46" className="w-8 h-10 drop-shadow-md">
            <path
              d="M18 0C8.06 0 0 8.06 0 18c0 12.6 18 28 18 28s18-15.4 18-28C36 8.06 27.94 0 18 0z"
              fill="#D63B2F"
            />
            <circle cx="18" cy="18" r="7" fill="#FFFFFF" />
          </svg>
        </div>
      </div>

      {/* Hover hint */}
      <span className="absolute bottom-2 right-2 rounded-sm bg-[#4A5A4B]/90 px-2.5 py-1 font-sans text-[10px] tracking-wider uppercase text-[#F4F0E8] opacity-90 group-hover:opacity-100">
        Open Map
      </span>
    </a>
  );
}

/* ---------------------------------- Template ---------------------------------- */

export default function MidnightStarryTemplate({ invitation: base }: { invitation: InvitationData }) {
  const invitation = base as ExtendedInvitation;

  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [showRsvpModal, setShowRsvpModal] = useState(false);
  const [showGiftModal, setShowGiftModal] = useState(false);
  const [countdown, setCountdown] = useState<{ d: number; h: number; m: number; s: number } | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [slidePaused, setSlidePaused] = useState(false);
  const [dragStartX, setDragStartX] = useState<number | null>(null);
  const [qrDownloading, setQrDownloading] = useState(false);
  const [qrDownloaded, setQrDownloaded] = useState(false);

  useEffect(() => {
    const target = invitation.weddingDate
      ? new Date(invitation.weddingDate).getTime()
      : new Date("2026-12-25T16:00:00").getTime();
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      setCountdown({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff / 3600000) % 24),
        m: Math.floor((diff / 60000) % 60),
        s: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [invitation.weddingDate]);

  const dateObj = invitation.weddingDate ? new Date(invitation.weddingDate) : new Date("2026-12-25");
  const validDate = !isNaN(dateObj.getTime()) ? dateObj : new Date("2026-12-25");

  const dayStr = String(validDate.getDate()).padStart(2, "0");
  const monthStr = String(validDate.getMonth() + 1).padStart(2, "0");
  const yearFull = String(validDate.getFullYear());
  const yearShort = yearFull.slice(-2);
  const heroDateLine = `${dayStr} · ${monthStr} · ${yearFull}`;

  const cityLabel =
    invitation.venueAddress?.split(",").slice(-2, -1)[0]?.trim() ||
    invitation.venueAddress?.split(",")[0]?.trim() ||
    "Addis Ababa";

  const schedule: ScheduleItem[] =
    invitation.timeline && invitation.timeline.length > 0
      ? invitation.timeline.map((t) => ({
          time: t.time,
          title: t.title,
          description: t.description,
        }))
      : DEFAULT_TIMELINE;

  const mapHref =
    invitation.googleMapsUrl ||
    invitation.mapUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${invitation.venueName ?? ""} ${invitation.venueAddress ?? ""}`.trim()
    )}`;

  const organizerName =
    invitation.organizerName || `${invitation.brideName} & ${invitation.groomName}`;
  const organizerInitials = organizerName
    .replace(/\(.*?\)/g, "")
    .split(/\s+/)
    .filter((w) => w && w !== "&" && w !== "and")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase() || "MK";

  const heroSrc = invitation.heroImageUrl || "/weeding.jpg";
  const storySrc =
    invitation.storyImageUrl ||
    (invitation.galleryPhotos && invitation.galleryPhotos[1]) ||
    "/engagment.jpg";
  const venueSrc =
    invitation.venueImageUrl ||
    (invitation.galleryPhotos && invitation.galleryPhotos[2]) ||
    "/venue-skylight.jpg";

  const fallbackSlides = [
    heroSrc,
    "/engagment.jpg",
    "/weeding.jpg",
    "/engagment-two.jpg",
    "/weeding-three.jpg",
    "/weeding-four.jpg",
    "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=900",
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=900",
  ];
  const slideImages = Array.from(
    new Set([...(invitation.galleryPhotos || []), ...fallbackSlides].filter(Boolean))
  ).slice(0, 7);

  useEffect(() => {
    if (slidePaused || slideImages.length <= 1) return;
    const id = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slideImages.length);
    }, 4000);
    return () => clearInterval(id);
  }, [slidePaused, slideImages.length]);

  const handleDownloadQrPass = async () => {
    if (qrDownloading) return;
    setQrDownloading(true);
    try {
      const origin = typeof window !== "undefined" ? window.location.origin : "https://tiri-events.com";
      const targetUrl = invitation.id ? `${origin}/invitation/${invitation.id}` : origin;
      const passCode = generateCouplePassCode(invitation.brideName, invitation.groomName, invitation.weddingDate);
      const qrDataUrl = await generateQrDataUrl(`${targetUrl}?pass=${passCode}`, {
        width: 560,
        darkColor: "#344236",
        lightColor: "#FAF7F2",
      });

      const canvas = document.createElement("canvas");
      canvas.width = 720;
      canvas.height = 900;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#F4F0E8";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.strokeStyle = "#4A5A4B";
        ctx.lineWidth = 6;
        ctx.strokeRect(28, 28, canvas.width - 56, canvas.height - 56);

        ctx.textAlign = "center";
        ctx.fillStyle = "#6F7D6C";
        ctx.font = "600 18px sans-serif";
        ctx.fillText("WEDDING ENTRANCE QR PASS", canvas.width / 2, 92);

        ctx.fillStyle = "#344236";
        ctx.font = "40px Georgia, serif";
        ctx.fillText(`${invitation.brideName} & ${invitation.groomName}`, canvas.width / 2, 148);

        ctx.fillStyle = "#5F6C5E";
        ctx.font = "18px sans-serif";
        ctx.fillText(`${heroDateLine}  •  ${invitation.venueName}`, canvas.width / 2, 188);

        const qrImg = new Image();
        qrImg.crossOrigin = "anonymous";
        await new Promise<void>((resolve) => {
          qrImg.onload = () => resolve();
          qrImg.onerror = () => resolve();
          qrImg.src = qrDataUrl;
        });
        ctx.drawImage(qrImg, (canvas.width - 480) / 2, 230, 480, 480);

        ctx.fillStyle = "#344236";
        ctx.font = "bold 20px monospace";
        ctx.fillText(passCode, canvas.width / 2, 765);

        ctx.fillStyle = "#6F7D6C";
        ctx.font = "16px sans-serif";
        ctx.fillText("Present this QR pass at the venue entrance", canvas.width / 2, 808);

        const link = document.createElement("a");
        link.download = `${passCode.toLowerCase()}-qr.png`;
        link.href = canvas.toDataURL("image/png");
        link.click();
      } else {
        const link = document.createElement("a");
        link.download = `${passCode.toLowerCase()}-qr.png`;
        link.href = qrDataUrl;
        link.click();
      }
      setQrDownloaded(true);
      setTimeout(() => setQrDownloaded(false), 3000);
    } finally {
      setQrDownloading(false);
    }
  };

  const questionnaireItems = [
    "Your full name",
    "Will you be able to attend?",
    "Who will you be coming with?",
    "Special dietary preferences",
    "Favorite songs for the evening",
    "Any questions or wishes",
  ];

  return (
    <div
      className="min-h-screen font-serif relative overflow-x-hidden py-0"
      style={{
        background: `radial-gradient(circle at 20% 15%, #5A6B5A 0%, ${SAGE_DEEP} 55%, #2D392E 100%)`,
        color: SAGE_TEXT,
      }}
    >
      {!envelopeOpened && (
        <EnvelopeOpener
          brideName={invitation.brideName}
          groomName={invitation.groomName}
          heroImageUrl={heroSrc}
          theme="sage-embossed"
          onOpen={() => setEnvelopeOpened(true)}
        />
      )}

      <MusicPlayer />

      {showRsvpModal &&
        invitation.id &&
        (invitation.status === "APPROVED" ? (
          <RsvpModal
            invitationId={invitation.id}
            brideName={invitation.brideName}
            groomName={invitation.groomName}
            onClose={() => setShowRsvpModal(false)}
          />
        ) : (
          <RsvpLockedModal invitation={invitation} onClose={() => setShowRsvpModal(false)} />
        ))}

      <CashBlessingModal
        brideName={invitation.brideName}
        groomName={invitation.groomName}
        isOpen={showGiftModal}
        onClose={() => setShowGiftModal(false)}
      />

      {/* Centered Editorial Invitation Column */}
      <main
        className="relative mx-auto w-full max-w-2xl shadow-[0_30px_80px_rgba(0,0,0,0.45)] overflow-hidden"
        style={{ background: IVORY }}
      >
        <style>{`
          @keyframes msKenBurns { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.06); } }
          @keyframes msFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
          @keyframes msPinBounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
          @keyframes msFadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
          @keyframes msTwinkle { 0%, 100% { opacity: 0.15; transform: scale(0.75); } 50% { opacity: 0.75; transform: scale(1.15); } }
          .ms-kenburns { animation: msKenBurns 18s ease-in-out infinite; }
          .ms-float { animation: msFloat 4.5s ease-in-out infinite; }
          .ms-pin-bounce { animation: msPinBounce 2.6s ease-in-out infinite; }
          .ms-fade-up { animation: msFadeUp 1s cubic-bezier(0.22, 1, 0.36, 1) both; }
          .ms-twinkle { animation: msTwinkle 3.8s ease-in-out infinite; }
          @media (prefers-reduced-motion: reduce) {
            .ms-kenburns, .ms-float, .ms-pin-bounce, .ms-fade-up, .ms-twinkle { animation: none !important; }
          }
        `}</style>
        {/* Subtle floating top utility bar over Hero */}
        <div className="absolute top-0 inset-x-0 z-20 flex items-center justify-between px-4 py-3 text-[11px] font-sans text-[#F4F0E8]">
          <Link
            href="/"
            className="rounded-full bg-black/30 backdrop-blur-sm px-3 py-1 border border-white/20 hover:bg-black/45 transition-colors"
          >
            ← Back
          </Link>
          <button
            type="button"
            onClick={() => setShowGiftModal(true)}
            className="rounded-full bg-black/30 backdrop-blur-sm px-3 py-1 border border-white/20 inline-flex items-center gap-1.5 hover:bg-black/45 transition-colors cursor-pointer"
          >
            <Gift className="w-3 h-3" /> Cash Blessings
          </button>
        </div>

        {/* ============================ 1. HERO ============================ */}
        <section className="relative" style={{ background: SAGE_DARK }}>
          <div className="relative aspect-[3/4] sm:aspect-auto sm:h-[540px] w-full overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={heroSrc}
              alt={`${invitation.brideName} & ${invitation.groomName}`}
              className="ms-kenburns absolute inset-0 h-full w-full object-cover object-top"
            />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to top, ${SAGE_DARK} 3%, ${SAGE_DARK}CC 24%, ${SAGE_DARK}33 52%, rgba(0,0,0,0.22) 100%)`,
              }}
            />
            {/* Subtle twinkling golden starlight glints */}
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              {[
                { top: "18%", left: "14%", delay: "0s" },
                { top: "24%", left: "82%", delay: "1.1s" },
                { top: "42%", left: "22%", delay: "2.2s" },
                { top: "36%", left: "74%", delay: "0.7s" },
                { top: "56%", left: "88%", delay: "1.8s" },
              ].map((s, i) => (
                <span
                  key={i}
                  className="ms-twinkle absolute h-1.5 w-1.5 rounded-full bg-[#EFE0B8] shadow-[0_0_8px_rgba(239,224,184,0.8)]"
                  style={{ top: s.top, left: s.left, animationDelay: s.delay }}
                />
              ))}
            </div>
            <div className="ms-fade-up absolute inset-x-0 bottom-0 px-6 pb-8 text-center text-[#F4F0E8]">
              <p className="font-sans text-[10px] tracking-[0.34em] uppercase text-[#EAE4D8]/90">
                Our Wedding
              </p>
              <h1 className="mt-2.5 font-cormorant text-4xl sm:text-[42px] font-normal leading-[1.08] tracking-wide">
                {invitation.brideName}
                <span className="block text-2xl italic opacity-85 my-0.5 font-cormorant-garamond">
                  &amp;
                </span>
                {invitation.groomName}
              </h1>
              <p className="mt-4 font-sans text-[11px] tracking-[0.28em] uppercase text-[#EFEAE0]/90">
                {heroDateLine} <span className="mx-1.5 opacity-60">|</span> {cityLabel}
              </p>
            </div>
          </div>
          <TornEdge above={SAGE_DARK} below={IVORY} />
        </section>

        {/* ===================== 2. INVITATION & DATE ===================== */}
        <section className="px-7 pt-5 pb-10 text-center space-y-5" style={{ background: IVORY }}>
          <ScrollReveal direction="up" distance="24px" duration={700}>
            <div className="space-y-4">
              <p
                className="font-sans text-[10px] tracking-[0.26em] uppercase"
                style={{ color: SAGE_MUTED }}
              >
                With love we invite you
              </p>
              <h2 className="font-cormorant text-3xl sm:text-[34px] leading-[1.15]" style={{ color: SAGE_TEXT }}>
                One day.
                <br />
                Our eternity.
              </h2>
              <p className="mx-auto max-w-md font-sans text-[12px] sm:text-sm leading-relaxed text-[#576356]">
                {invitation.customMessage ||
                  "With tender excitement we invite you to become part of our special day — the day our family begins."}
              </p>
            </div>
          </ScrollReveal>

          {/* 3-Box Day / Month / Year Display matching image */}
          <div className="mx-auto grid max-w-sm grid-cols-3 gap-3 pt-1">
            {[
              { label: "Day", value: dayStr },
              { label: "Month", value: monthStr },
              { label: "Year", value: yearShort },
            ].map((box, i) => (
              <ScrollReveal key={box.label} direction="zoom" delay={i * 110} duration={650}>
                <div
                  className="rounded-md border px-2 py-3.5 text-center shadow-xs transition-transform duration-300 hover:-translate-y-1"
                  style={{ borderColor: BORDER_STONE, background: IVORY_CARD }}
                >
                  <span
                    className="block font-sans text-[9px] tracking-[0.22em] uppercase"
                    style={{ color: SAGE_MUTED }}
                  >
                    {box.label}
                  </span>
                  <span
                    className="mt-1 block font-cormorant text-3xl leading-none tabular-nums"
                    style={{ color: SAGE_TEXT }}
                  >
                    {box.value}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {countdown && (
            <ScrollReveal direction="up" delay={260} distance="14px">
              <p className="font-sans text-[10px] tracking-[0.22em] uppercase text-[#7A8778] tabular-nums">
                {countdown.d}d · {String(countdown.h).padStart(2, "0")}h ·{" "}
                {String(countdown.m).padStart(2, "0")}m · {String(countdown.s).padStart(2, "0")}s
              </p>
            </ScrollReveal>
          )}
        </section>

        {/* ============================ 3. STORY =========================== */}
        <section className="relative" style={{ background: SAGE_DARK }}>
          <TornEdge above={IVORY} below={SAGE_DARK} flip />
          <div className="relative aspect-[4/5] sm:aspect-auto sm:h-[460px] w-full overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={storySrc}
              alt="Our love story"
              className="ms-kenburns absolute inset-0 h-full w-full object-cover object-center"
            />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to top, ${SAGE_DARK} 4%, ${SAGE_DARK}BD 30%, transparent 65%)`,
              }}
            />
            <div className="absolute inset-x-0 bottom-0 px-7 pb-8 text-center text-[#F4F0E8]">
              <ScrollReveal direction="up" distance="24px">
                <h2 className="font-cormorant text-3xl leading-tight">
                  {invitation.storyTitle || "Our story becomes a family"}
                </h2>
                <p className="mt-3 mx-auto max-w-xs font-sans text-[11.5px] leading-relaxed text-[#EAE4D8]/85">
                  {invitation.storyText ||
                    invitation.loveStory ||
                    "We believe that true love makes every single day extraordinary, and we want to celebrate this milestone with you."}
                </p>
              </ScrollReveal>
            </div>
          </div>
          <TornEdge above={SAGE_DARK} below={IVORY} />
        </section>

        {/* ======================= 4. VENUE & MAP ========================== */}
        <section className="px-6 pt-5 pb-4" style={{ background: IVORY }}>
          <div className="mx-auto max-w-xl space-y-5">
            <ScrollReveal direction="left" distance="24px">
              <div className="space-y-1.5 px-1">
                <p
                  className="font-sans text-[10px] tracking-[0.26em] uppercase"
                  style={{ color: SAGE_MUTED }}
                >
                  Meeting Place
                </p>
                <h2 className="font-cormorant text-3xl sm:text-4xl leading-[1.12]" style={{ color: SAGE_TEXT }}>
                  Where hearts
                  <br />
                  beat as one
                </h2>
              </div>
            </ScrollReveal>

            {/* Dark Sage Framed Venue + Map Card */}
            <ScrollReveal direction="zoom" delay={100}>
              <div className="p-3.5 sm:p-4 space-y-4 shadow-md transition-shadow duration-300 hover:shadow-xl" style={{ background: SAGE_DARK, color: IVORY }}>
                <div className="border border-white/25 p-1 bg-white/10 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={venueSrc}
                    alt={invitation.venueName}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>

                <div className="px-1.5 space-y-1.5">
                  <h3 className="font-cormorant text-2xl leading-snug">{invitation.venueName}</h3>
                  <p className="font-sans text-[11px] leading-relaxed text-[#E5DFD2]/85">
                    {invitation.venueAddress}
                  </p>
                  <a
                    href={mapHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 font-sans text-[10px] font-semibold tracking-[0.22em] uppercase text-[#F4F0E8] border-b border-[#F4F0E8]/40 pb-0.5 hover:border-[#F4F0E8] transition-colors"
                  >
                    <MapPin className="w-3 h-3" /> How to get there →
                  </a>
                </div>

                <IllustratedVenueMap
                  venueName={invitation.venueName}
                  venueAddress={invitation.venueAddress}
                  mapHref={mapHref}
                />
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Torn Divider Transition into All-Day Schedule */}
        <TornEdge above={IVORY} below={SAGE_DARK} />

        {/* ========================= 5. ALL-DAY EVENT SCHEDULE =========================== */}
        <section
          className="relative px-7 pt-8 pb-10 overflow-hidden"
          style={{ background: SAGE_DARK, color: IVORY }}
        >
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {[
              { top: "12%", left: "10%", delay: "0.3s" },
              { top: "30%", left: "90%", delay: "1.4s" },
              { top: "68%", left: "8%", delay: "2.1s" },
              { top: "82%", left: "86%", delay: "0.9s" },
            ].map((s, i) => (
              <span
                key={i}
                className="ms-twinkle absolute h-1 w-1 rounded-full bg-[#EFE0B8]/80"
                style={{ top: s.top, left: s.left, animationDelay: s.delay }}
              />
            ))}
          </div>

          <ScrollReveal direction="up" distance="20px">
            <div className="text-center space-y-1.5">
              <p className="font-sans text-[10px] tracking-[0.28em] uppercase text-[#DCD6C8]/80">
                All-Day Event Schedule
              </p>
              <h2 className="font-cormorant text-4xl font-normal">Step-by-Step Program</h2>
              <p className="font-sans text-[11px] text-[#DCD6C8]/75">
                From morning blessing to evening celebration
              </p>
            </div>
          </ScrollReveal>

          <ol className="mx-auto mt-8 max-w-xl">
            {schedule.map((item, idx) => (
              <li key={idx} className="relative pb-6 last:pb-0">
                {/* Vertical step connector */}
                {idx < schedule.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[15px] top-8 bottom-0 w-px bg-white/25"
                  />
                )}

                <ScrollReveal direction="up" delay={idx * 90} distance="20px" duration={650}>
                  <div className="flex gap-4">
                    {/* Step number badge */}
                    <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/35 bg-[#3B493C] font-sans text-[10px] font-semibold tracking-wider text-[#F4F0E8] shadow-xs">
                      {String(idx + 1).padStart(2, "0")}
                    </span>

                    {/* Step time range & ceremony details */}
                    <div className="pt-0.5 space-y-1">
                      <span className="inline-block rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 font-sans text-[10px] font-medium tracking-wider tabular-nums text-[#EFEAE0]">
                        {item.time}
                      </span>
                      <p className="font-cormorant text-xl sm:text-2xl leading-tight text-[#F6F2EA] pt-0.5">
                        {item.title}
                      </p>
                      {item.description && (
                        <p className="font-sans text-[11.5px] leading-relaxed text-[#E3DDD1]/80">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>
                </ScrollReveal>
              </li>
            ))}
          </ol>
        </section>

        {/* Torn Divider Transition into Dress Code */}
        <TornEdge above={SAGE_DARK} below={IVORY} flip />

        {/* ========================= 6. DRESS CODE ========================= */}
        <section className="px-6 pt-10 pb-12 text-center" style={{ background: IVORY }}>
          <ScrollReveal direction="zoom" duration={750}>
            <div
              className="mx-auto max-w-md border px-6 py-8 space-y-4 shadow-xs transition-transform duration-300 hover:-translate-y-0.5"
              style={{ borderColor: BORDER_STONE, background: IVORY_CARD }}
            >
              <p
                className="font-sans text-[10px] tracking-[0.26em] uppercase"
                style={{ color: SAGE_MUTED }}
              >
                Dress Code Wishes
              </p>
              <h2
                className="font-cormorant text-3xl sm:text-4xl leading-[1.15]"
                style={{ color: SAGE_TEXT }}
              >
                Traditional Ethiopian
                <br />
                Habesha Kemis
              </h2>
              <p className="mx-auto max-w-sm font-sans text-xs sm:text-[13px] leading-relaxed text-[#576356]">
                {invitation.dressCode && !invitation.dressCode.includes("Sapphire")
                  ? invitation.dressCode
                  : "We would love for you to wear traditional Ethiopian Habesha Kemis (የሀበሻ ቀሚስ) to celebrate our culture and special day together."}
              </p>
              <p className="font-sans text-[11px] leading-relaxed text-[#6F7D6C] pt-1">
                Most importantly — your presence. Everything else is just pleasant details.
              </p>
            </div>
          </ScrollReveal>
        </section>

        {/* ===================== 7. GUEST QUESTIONNAIRE ==================== */}
        <section className="relative overflow-hidden" style={{ background: SAGE_DARK, color: IVORY }}>
          <TornEdge above={IVORY} below={SAGE_DARK} />

          <div className="mx-auto max-w-xl px-7 pt-7 pb-10 space-y-5">
            <ScrollReveal direction="up" distance="20px">
              <div className="space-y-2">
                <p className="font-sans text-[10px] tracking-[0.26em] uppercase text-[#DCD6C8]/80">
                  {invitation.rsvpDeadline
                    ? `Reply by ${invitation.rsvpDeadline}`
                    : "Please reply soon"}
                </p>
                <h2 className="font-cormorant text-4xl leading-[1.08]">
                  Guest
                  <br />
                  Questionnaire
                </h2>
                <p className="max-w-xs font-sans text-[11.5px] leading-relaxed text-[#E3DDD1]/80 pt-1">
                  Help us make this day even better — take a moment to fill out a short questionnaire.
                </p>
              </div>
            </ScrollReveal>

            <ul className="space-y-2.5 font-sans text-[12px] text-[#F4F0E8]/90">
              {questionnaireItems.map((item, idx) => (
                <li key={item}>
                  <ScrollReveal direction="left" delay={idx * 70} distance="18px" duration={550}>
                    <div className="flex items-center gap-3">
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-[#F4F0E8]/45">
                        <Check className="w-2.5 h-2.5" />
                      </span>
                      <span>{item}</span>
                    </div>
                  </ScrollReveal>
                </li>
              ))}
            </ul>

            <ScrollReveal direction="up" delay={250} distance="16px">
              <div className="pt-3 text-center">
                <button
                  type="button"
                  onClick={() => setShowRsvpModal(true)}
                  className="w-full max-w-[260px] rounded-[2px] px-6 py-3 font-sans text-[10.5px] font-semibold tracking-[0.22em] uppercase transition-all duration-300 hover:bg-white hover:-translate-y-0.5 hover:shadow-md cursor-pointer shadow-sm"
                  style={{ background: IVORY, color: SAGE_TEXT }}
                >
                  Send Response
                </button>
              </div>
            </ScrollReveal>
          </div>

          <TornEdge above={SAGE_DARK} below={IVORY} />
        </section>

        {/* ===================== 7B. MODERN 7-IMAGE SLIDER (BEFORE CLOSING) ===================== */}
        <section
          className="pt-8 pb-7 space-y-5 overflow-hidden"
          style={{ background: IVORY }}
          onMouseEnter={() => setSlidePaused(true)}
          onMouseLeave={() => setSlidePaused(false)}
        >
          <style>{`
            @keyframes slideProgress { from { transform: scaleX(0); } to { transform: scaleX(1); } }
          `}</style>

          <ScrollReveal direction="up" distance="20px">
            <div className="px-6 text-center space-y-1.5">
              <p
                className="font-sans text-[10px] tracking-[0.28em] uppercase"
                style={{ color: SAGE_MUTED }}
              >
                Our Moments · {slideImages.length} Memories
              </p>
              <h2 className="font-cormorant text-3xl leading-[1.12]" style={{ color: SAGE_TEXT }}>
                Gallery of Love
              </h2>
            </div>
          </ScrollReveal>

          {/* Modern Peek Coverflow Carousel with Touch Swipe */}
          <div
            className="relative mx-auto w-full max-w-2xl select-none touch-pan-y"
            onPointerDown={(e) => setDragStartX(e.clientX)}
            onPointerUp={(e) => {
              if (dragStartX === null) return;
              const delta = e.clientX - dragStartX;
              if (delta < -40) setActiveSlide((prev) => (prev + 1) % slideImages.length);
              else if (delta > 40)
                setActiveSlide((prev) => (prev - 1 + slideImages.length) % slideImages.length);
              setDragStartX(null);
            }}
            onPointerCancel={() => setDragStartX(null)}
          >
            <div className="relative flex items-center justify-center py-2">
              {(() => {
                const len = slideImages.length;
                const prevIdx = (activeSlide - 1 + len) % len;
                const nextIdx = (activeSlide + 1) % len;
                return (
                  <>
                    {/* Left Peek Slide */}
                    <button
                      type="button"
                      aria-label="Previous photo"
                      onClick={() => setActiveSlide(prevIdx)}
                      className="absolute -left-[12%] sm:left-[4%] w-[42%] sm:w-[34%] aspect-[4/5] rounded-2xl overflow-hidden opacity-55 scale-90 shadow-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-80 cursor-pointer"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={slideImages[prevIdx]}
                        alt=""
                        className="h-full w-full object-cover"
                        draggable={false}
                      />
                      <div className="absolute inset-0 bg-[#344236]/20" />
                    </button>

                    {/* Active Center Hero Slide */}
                    <div className="relative z-10 w-[72%] sm:w-[56%] max-w-[380px] aspect-[4/5] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(36,48,37,0.28)] ring-1 ring-black/5 bg-[#E5DFD2]">
                      {slideImages.map((src, idx) => (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          key={`${src}-${idx}`}
                          src={src}
                          alt={`Couple photo ${idx + 1} of ${len}`}
                          draggable={false}
                          className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            idx === activeSlide
                              ? "opacity-100 scale-100"
                              : "opacity-0 scale-105 pointer-events-none"
                          }`}
                        />
                      ))}

                      {/* Bottom editorial gradient & counter */}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
                      <div className="pointer-events-none absolute inset-x-4 bottom-3 flex items-center justify-between text-[#F4F0E8]">
                        <span className="font-cormorant text-lg italic tracking-wide">
                          {String(activeSlide + 1).padStart(2, "0")}{" "}
                          <span className="text-xs opacity-65 not-italic font-sans">
                            / {String(len).padStart(2, "0")}
                          </span>
                        </span>
                        <span className="rounded-full bg-white/15 backdrop-blur-md px-2.5 py-0.5 font-sans text-[9px] tracking-[0.2em] uppercase border border-white/25">
                          Swipe
                        </span>
                      </div>

                      {/* Thin Animated Auto-Slide Progress Bar */}
                      <div className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-white/25">
                        <div
                          key={`prog-${activeSlide}-${slidePaused}`}
                          className="h-full origin-left bg-[#F4F0E8]/90"
                          style={{
                            animation: slidePaused
                              ? "none"
                              : "slideProgress 4s linear forwards",
                          }}
                        />
                      </div>
                    </div>

                    {/* Right Peek Slide */}
                    <button
                      type="button"
                      aria-label="Next photo"
                      onClick={() => setActiveSlide(nextIdx)}
                      className="absolute -right-[12%] sm:right-[4%] w-[42%] sm:w-[34%] aspect-[4/5] rounded-2xl overflow-hidden opacity-55 scale-90 shadow-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-80 cursor-pointer"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={slideImages[nextIdx]}
                        alt=""
                        className="h-full w-full object-cover"
                        draggable={false}
                      />
                      <div className="absolute inset-0 bg-[#344236]/20" />
                    </button>
                  </>
                );
              })()}

              {/* Glassmorphic Prev / Next Floating Controls */}
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() =>
                  setActiveSlide((prev) => (prev - 1 + slideImages.length) % slideImages.length)
                }
                className="absolute left-3 top-1/2 z-20 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-[#F4F0E8]/85 text-[#344236] border border-white/60 shadow-lg backdrop-blur-md hover:bg-white hover:scale-105 transition-all cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => setActiveSlide((prev) => (prev + 1) % slideImages.length)}
                className="absolute right-3 top-1/2 z-20 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-[#F4F0E8]/85 text-[#344236] border border-white/60 shadow-lg backdrop-blur-md hover:bg-white hover:scale-105 transition-all cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Modern Pill Progress Dots */}
          <div className="flex items-center justify-center gap-1.5 pt-0.5">
            {slideImages.map((_, idx) => (
              <button
                key={`dot-${idx}`}
                type="button"
                aria-label={`Go to photo ${idx + 1}`}
                onClick={() => setActiveSlide(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeSlide
                    ? "w-6 bg-[#4A5A4B]"
                    : "w-1.5 bg-[#4A5A4B]/30 hover:bg-[#4A5A4B]/55"
                }`}
              />
            ))}
          </div>

          {/* Sleek 7-Photo Thumbnail Strip */}
          <div className="mx-auto max-w-md grid grid-cols-7 gap-2 px-2">
            {slideImages.map((src, idx) => (
              <button
                key={`thumb-${idx}`}
                type="button"
                aria-label={`View photo ${idx + 1}`}
                onClick={() => setActiveSlide(idx)}
                className={`relative aspect-square rounded-lg overflow-hidden transition-all duration-300 cursor-pointer ${
                  idx === activeSlide
                    ? "ring-2 ring-[#4A5A4B] ring-offset-2 ring-offset-[#F4F0E8] scale-105 opacity-100 shadow-sm"
                    : "opacity-50 hover:opacity-85 hover:scale-105"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </section>

        {/* ===================== 8. CLOSING & ORGANIZER + QR DOWNLOAD ===================== */}
        <section className="relative px-7 pt-6 pb-12 text-center space-y-5" style={{ background: IVORY }}>
          <ScrollReveal direction="up" distance="20px">
            <div className="space-y-3">
              <p
                className="font-sans text-[10px] tracking-[0.26em] uppercase"
                style={{ color: SAGE_MUTED }}
              >
                For this special day
              </p>
              <h2
                className="font-cormorant text-3xl leading-[1.15]"
                style={{ color: SAGE_TEXT }}
              >
                On our wedding day we will be happy with your love
              </h2>
            </div>
          </ScrollReveal>

          {/* Organizer / Contact Card */}
          <ScrollReveal direction="zoom" delay={100}>
            <div
              className="mx-auto max-w-[310px] border px-6 py-6 space-y-2.5 shadow-xs transition-transform duration-300 hover:-translate-y-0.5"
              style={{ borderColor: BORDER_STONE, background: IVORY_CARD }}
            >
              <div
                className="ms-float mx-auto flex h-11 w-11 items-center justify-center rounded-full font-cormorant text-base tracking-wider shadow-xs"
                style={{ background: SAGE_DARK, color: IVORY }}
              >
                {organizerInitials}
              </div>
              <p className="font-cormorant text-xl" style={{ color: SAGE_TEXT }}>
                {organizerName}
              </p>
              <p className="font-sans text-[11px] leading-relaxed text-[#5F6C5E]">
                {invitation.organizerRole ||
                  "If you have any questions on the wedding day, feel free to reach out:"}
              </p>
              {(invitation.organizerPhone || invitation.contactPhone) && (
                <a
                  href={`tel:${(invitation.organizerPhone || invitation.contactPhone).replace(/\s/g, "")}`}
                  className="inline-flex items-center justify-center gap-1.5 font-sans text-xs font-semibold tracking-wider pt-1 hover:underline"
                  style={{ color: SAGE_TEXT }}
                >
                  <Phone className="w-3.5 h-3.5" />{" "}
                  {invitation.organizerPhone || invitation.contactPhone}
                </a>
              )}
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={180} distance="16px">
            <div className="flex flex-col items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleDownloadQrPass}
                disabled={qrDownloading}
                className="w-full max-w-[260px] inline-flex items-center justify-center gap-2 rounded-[2px] px-6 py-3 font-sans text-[10.5px] font-semibold tracking-[0.2em] uppercase transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5 cursor-pointer shadow-sm disabled:opacity-60"
                style={{ background: SAGE_DARK, color: IVORY }}
              >
                {qrDownloaded ? (
                  <>
                    <Check className="w-3.5 h-3.5" /> QR Pass Downloaded
                  </>
                ) : (
                  <>
                    <QrCode className="w-3.5 h-3.5" />
                    <Download className="w-3.5 h-3.5" />
                    {qrDownloading ? "Preparing QR..." : "Download QR Pass"}
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setShowGiftModal(true)}
                className="inline-flex items-center gap-2 rounded-full border px-5 py-2 font-sans text-[11px] font-medium tracking-wide transition-all duration-300 hover:bg-[#4A5A4B] hover:text-[#F4F0E8] hover:-translate-y-0.5 cursor-pointer"
                style={{ borderColor: `${SAGE_DARK}55`, color: SAGE_TEXT }}
              >
                <Heart className="w-3.5 h-3.5" /> Send Cash Blessing
              </button>
            </div>
          </ScrollReveal>
        </section>
      </main>
    </div>
  );
}
