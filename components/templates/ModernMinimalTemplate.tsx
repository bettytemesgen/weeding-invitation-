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
import { Calendar, Check, ChevronDown, Download, Gift, QrCode } from "lucide-react";

type ExtendedInvitation = InvitationData & {
  storyImageUrl?: string;
  closingImageUrl?: string;
  brideParents?: string;
  groomParents?: string;
};

/* --------------------- Warm Ivory & Terracotta Palette --------------------- */
const IVORY = "#F7F1E8";
const TERRACOTTA = "#9B5237";
const TERRACOTTA_LIGHT = "#B56B4E";
const TERRACOTTA_DARK = "#7B3B24";
const ESPRESSO = "#3B2F29";
const MUTED_BROWN = "#6E5B52";
const LINE_WARM = "#D6C4B3";

function getInitial(name: string): string {
  const cleaned = (name || "").trim();
  const parenMatch = cleaned.match(/\(([A-Za-z])/);
  if (parenMatch) return parenMatch[1].toUpperCase();
  const latinMatch = cleaned.match(/[A-Za-z]/);
  if (latinMatch) return latinMatch[0].toUpperCase();
  return cleaned.charAt(0).toUpperCase() || "♡";
}

function getDisplayName(name: string): string {
  const cleaned = (name || "").trim();
  const parenMatch = cleaned.match(/\(([^)]+)\)/);
  if (parenMatch) return parenMatch[1].trim();
  return cleaned;
}

/* --------------------- Autumn Terracotta Floral SVG --------------------- */
function AutumnFloralCluster({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 320 160"
      className={`pointer-events-none select-none ${flip ? "scale-x-[-1]" : ""} ${className}`}
      aria-hidden="true"
    >
      {/* Feathery autumn botanical sprigs */}
      <g fill="none" stroke="#9B836E" strokeWidth="1.2" opacity="0.72" strokeLinecap="round">
        <path d="M 105,82 C 122,48 148,26 180,14" />
        <path d="M 136,44 L 128,32 M 152,32 L 146,20 M 166,24 L 164,12 M 145,48 L 158,42 M 160,36 L 173,32" />
        <path d="M 55,95 C 32,68 18,44 12,18" />
        <path d="M 32,62 L 18,58 M 24,44 L 10,42 M 38,54 L 44,40" />
      </g>

      {/* Dried eucalyptus & sage-olive leaves */}
      <g fill="#7F7E66" opacity="0.9">
        <path d="M 38,122 C 18,92 24,56 48,32 C 58,62 52,96 38,122 Z" />
        <path d="M 80,100 C 74,64 90,32 118,14 C 120,48 106,80 80,100 Z" />
        <path d="M 148,110 C 164,74 192,52 224,42 C 210,74 182,98 148,110 Z" />
        <path d="M 216,124 C 242,98 272,88 302,92 C 278,116 246,126 216,124 Z" />
      </g>
      <g fill="#A88E76" opacity="0.75">
        <path d="M 18,78 C 6,56 12,32 28,16 C 36,38 32,60 18,78 Z" />
        <path d="M 122,76 C 126,46 144,24 170,14 C 166,44 150,64 122,76 Z" />
        <path d="M 188,92 C 208,66 238,54 268,56 C 248,78 218,90 188,92 Z" />
      </g>

      {/* Tiny warm berry clusters */}
      <g fill="#8B452C" opacity="0.8">
        <circle cx="195" cy="34" r="3" />
        <circle cx="203" cy="39" r="2.6" />
        <circle cx="192" cy="43" r="2.4" />
        <circle cx="24" cy="96" r="2.8" />
        <circle cx="17" cy="102" r="2.4" />
      </g>

      {/* Cream & peach baby's-breath / filler buds */}
      {[
        { x: 164, y: 26, r: 7, c: "#F2E6D8" },
        { x: 248, y: 66, r: 6.5, c: "#E8C6B0" },
        { x: 278, y: 102, r: 5.5, c: "#F8F1E8" },
        { x: 42, y: 24, r: 6, c: "#E8C6B0" },
        { x: 196, y: 46, r: 5, c: "#F7EFE5" },
      ].map((b, i) => (
        <g key={i}>
          <circle cx={b.x} cy={b.y} r={b.r} fill={b.c} />
          <circle cx={b.x} cy={b.y} r={b.r * 0.35} fill="#9F553A" />
        </g>
      ))}

      {/* Main Terracotta Rose */}
      <g transform="translate(90, 80)">
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <ellipse key={a} cx="0" cy="-16" rx="16" ry="15" fill="#A25034" transform={`rotate(${a})`} />
        ))}
        {[30, 90, 150, 210, 270, 330].map((a) => (
          <ellipse key={a} cx="0" cy="-11" rx="12" ry="11" fill="#C47050" transform={`rotate(${a})`} />
        ))}
        {[15, 87, 159, 231, 303].map((a) => (
          <ellipse key={a} cx="0" cy="-6" rx="8" ry="7.5" fill="#883D24" transform={`rotate(${a})`} />
        ))}
        <circle cx="0" cy="0" r="6" fill="#6A2B16" />
      </g>

      {/* Soft Ivory Cream Rose */}
      <g transform="translate(152, 90) scale(0.92)">
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <ellipse key={a} cx="0" cy="-15" rx="15" ry="14" fill="#EFE2D3" transform={`rotate(${a})`} />
        ))}
        {[30, 90, 150, 210, 270, 330].map((a) => (
          <ellipse key={a} cx="0" cy="-10" rx="11" ry="10" fill="#FAF4EC" transform={`rotate(${a})`} />
        ))}
        <circle cx="0" cy="0" r="6.5" fill="#D4BBA7" />
      </g>

      {/* Warm Peach Rose */}
      <g transform="translate(48, 112) scale(0.76)">
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} cx="0" cy="-14" rx="14" ry="13" fill="#DDB298" transform={`rotate(${a})`} />
        ))}
        <circle cx="0" cy="0" r="6" fill="#B3795D" />
      </g>
    </svg>
  );
}

/** Organic layered deckled torn-paper edge matching the reference photo transitions. */
function WavyPaperEdge({ fill = IVORY, flip = false }: { fill?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1200 58"
      preserveAspectRatio="none"
      className={`block w-full h-8 sm:h-9 pointer-events-none select-none ${flip ? "scale-x-[-1]" : ""}`}
      aria-hidden="true"
    >
      <path
        fill={fill}
        fillOpacity="0.45"
        d="M0,58 L0,18 C90,2 165,32 255,16 C355,0 435,28 530,14 C630,0 715,28 815,16 C915,4 990,32 1085,14 C1145,2 1180,20 1200,12 L1200,58 Z"
      />
      <path
        fill={fill}
        d="M0,58 L0,26 C80,10 150,40 245,26 C340,12 415,38 515,22 C615,6 695,38 795,26 C895,14 970,40 1065,22 C1130,10 1175,28 1200,19 L1200,58 Z"
      />
    </svg>
  );
}

/** Formal couple silhouette SVG matching Dress Code in Column 3. */
function CoupleSilhouette() {
  return (
    <svg viewBox="0 0 120 130" className="mx-auto h-24 w-24 text-[#231B18]" aria-hidden="true">
      {/* Groom Silhouette */}
      <g fill="currentColor">
        <circle cx="38" cy="18" r="8.5" />
        <path d="M 24,32 C 24,28 52,28 52,32 L 54,70 L 47,70 L 45,120 L 39,120 L 38,78 L 37,120 L 31,120 L 29,70 L 22,70 Z" />
        <polygon points="38,31 34,42 38,46 42,42" fill={IVORY} />
      </g>
      {/* Bride Silhouette */}
      <g fill="currentColor">
        <circle cx="80" cy="20" r="8" />
        <path d="M 70,33 C 70,30 90,30 90,33 L 86,58 L 99,120 L 61,120 L 74,58 Z" />
      </g>
    </svg>
  );
}

/** Delicate outline wedding gazebo / arch icon for itinerary (Reception). */
function ArchIcon() {
  return (
    <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" stroke={TERRACOTTA} strokeWidth="1.25">
      <path d="M5,24 L5,11 C5,6.5 9,3.5 14,3.5 C19,3.5 23,6.5 23,11 L23,24" />
      <path d="M8,24 L8,12 C8,8.5 10.7,6 14,6 C17.3,6 20,8.5 20,12 L20,24" />
      <path d="M3,24 L25,24" />
      <path d="M11,11 L14,8.5 L17,11" />
    </svg>
  );
}

/** Delicate outline wedding gown icon for itinerary (Bride and groom entrance). */
function GownIcon() {
  return (
    <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" stroke={TERRACOTTA} strokeWidth="1.25">
      <path d="M11,4 L12,9 L10,11 L18,11 L16,9 L17,4" />
      <path d="M10,11 L6,24 L22,24 L18,11" />
      <path d="M12,11 L10,24 M16,11 L18,24" strokeOpacity="0.6" />
    </svg>
  );
}

/** Delicate outline toast / two champagne flutes icon for itinerary. */
function ToastIcon() {
  return (
    <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" stroke={TERRACOTTA} strokeWidth="1.25">
      <path d="M7,5 L12,5 L11,13 C10.8,14.5 9.5,15.5 8.5,15.5 C7.5,15.5 6.5,14.2 6.5,12.5 Z" />
      <path d="M8.8,15.5 L8.8,22 M6.5,22 L11,22" />
      <path d="M16,5 L21,5 L21.5,12.5 C21.5,14.2 20.5,15.5 19.5,15.5 C18.5,15.5 17.2,14.5 17,13 Z" />
      <path d="M19.2,15.5 L19.2,22 M17,22 L21.5,22" />
    </svg>
  );
}

/** Delicate outline plate with fork & knife icon for itinerary (Dinner). */
function DinnerIcon() {
  return (
    <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" stroke={TERRACOTTA} strokeWidth="1.25">
      <circle cx="14" cy="14" r="6" />
      <circle cx="14" cy="14" r="3.6" strokeOpacity="0.6" />
      <path d="M4.5,7 L4.5,12 C4.5,13 5.5,13.5 5.5,13.5 L5.5,22 M3.5,7 L3.5,11 M5.5,7 L5.5,11" />
      <path d="M23,7 L23,22 M23,7 C24.5,8.5 24.5,12 23,13.5" />
    </svg>
  );
}

/** Delicate starburst fireworks icon for itinerary (Party). */
function FireworksIcon() {
  return (
    <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" stroke={TERRACOTTA} strokeWidth="1.25" strokeLinecap="round">
      <path d="M14,4 L14,10 M14,18 L14,24 M4,14 L10,14 M18,14 L24,14" />
      <path d="M7,7 L11,11 M17,17 L21,21 M21,7 L17,11 M11,17 L7,21" />
      <circle cx="14" cy="14" r="1.5" fill={TERRACOTTA} />
    </svg>
  );
}

export default function ModernMinimalTemplate({ invitation: base }: { invitation: InvitationData }) {
  const invitation = base as ExtendedInvitation;

  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [showRsvpModal, setShowRsvpModal] = useState(false);
  const [showGiftModal, setShowGiftModal] = useState(false);
  const [qrDownloading, setQrDownloading] = useState(false);
  const [qrDownloaded, setQrDownloaded] = useState(false);
  const [countdown, setCountdown] = useState<{ d: number; h: number; m: number; s: number } | null>(null);

  useEffect(() => {
    const target = invitation.weddingDate
      ? new Date(invitation.weddingDate).getTime()
      : new Date("2026-11-20T17:30:00").getTime();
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

  const dateObj = invitation.weddingDate ? new Date(invitation.weddingDate) : new Date("2026-11-20");
  const validDate = !isNaN(dateObj.getTime()) ? dateObj : new Date("2026-11-20");

  const monthName = validDate.toLocaleDateString("en-US", { month: "long" }).toUpperCase();
  const weekdayName = validDate.toLocaleDateString("en-US", { weekday: "long" }).toUpperCase();
  const dayNumber = String(validDate.getDate()).padStart(2, "0");
  const yearNumber = String(validDate.getFullYear());

  const brideInitial = getInitial(invitation.brideName);
  const groomInitial = getInitial(invitation.groomName);
  const brideDisplay = getDisplayName(invitation.brideName);
  const groomDisplay = getDisplayName(invitation.groomName);

  const heroSrc = invitation.heroImageUrl || "/weeding.jpg";
  const storySrc =
    invitation.storyImageUrl ||
    (invitation.galleryPhotos && invitation.galleryPhotos[1]) ||
    "/engagment.jpg";
  const sunsetSrc =
    (invitation.galleryPhotos && invitation.galleryPhotos[2]) || "/weeding-three.jpg";
  const closingSrc =
    invitation.closingImageUrl ||
    (invitation.galleryPhotos && invitation.galleryPhotos[3]) ||
    "/engagment-two.jpg";

  const mapHref =
    invitation.googleMapsUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${invitation.venueName ?? ""} ${invitation.venueAddress ?? ""}`.trim()
    )}`;

  const itinerary =
    invitation.timeline && invitation.timeline.length > 0
      ? invitation.timeline.map((t, i) => ({
          time: t.time,
          label: t.title,
          iconType: i % 5,
        }))
      : [
          { time: "17:00", label: "Reception", iconType: 0 },
          { time: "17:30", label: "Bride and groom entrance", iconType: 1 },
          { time: "18:00", label: "Toast", iconType: 2 },
          { time: "18:30", label: "Dinner", iconType: 3 },
          { time: "19:30", label: "Party", iconType: 4 },
        ];

  const renderItineraryIcon = (iconType: number) => {
    switch (iconType) {
      case 0:
        return <ArchIcon />;
      case 1:
        return <GownIcon />;
      case 2:
        return <ToastIcon />;
      case 3:
        return <DinnerIcon />;
      default:
        return <FireworksIcon />;
    }
  };

  const handleDownloadQrPass = async () => {
    if (qrDownloading) return;
    setQrDownloading(true);
    try {
      const origin = typeof window !== "undefined" ? window.location.origin : "https://tiri-events.com";
      const targetUrl = invitation.id ? `${origin}/invitation/${invitation.id}` : origin;
      const passCode = generateCouplePassCode(
        brideDisplay,
        groomDisplay,
        invitation.weddingDate
      );
      const qrDataUrl = await generateQrDataUrl(`${targetUrl}?pass=${passCode}`, {
        width: 560,
        darkColor: TERRACOTTA_DARK,
        lightColor: "#FAF5EE",
      });

      const canvas = document.createElement("canvas");
      canvas.width = 720;
      canvas.height = 900;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = IVORY;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.strokeStyle = TERRACOTTA;
        ctx.lineWidth = 6;
        ctx.strokeRect(28, 28, canvas.width - 56, canvas.height - 56);

        ctx.textAlign = "center";
        ctx.fillStyle = TERRACOTTA;
        ctx.font = "600 18px sans-serif";
        ctx.fillText("WEDDING ENTRANCE QR PASS", canvas.width / 2, 92);

        ctx.fillStyle = ESPRESSO;
        ctx.font = "40px Georgia, serif";
        ctx.fillText(`${brideDisplay} & ${groomDisplay}`, canvas.width / 2, 148);

        ctx.fillStyle = MUTED_BROWN;
        ctx.font = "18px sans-serif";
        ctx.fillText(`${monthName} ${dayNumber}, ${yearNumber}  •  ${invitation.venueName}`, canvas.width / 2, 188);

        const qrImg = new Image();
        qrImg.crossOrigin = "anonymous";
        await new Promise<void>((resolve) => {
          qrImg.onload = () => resolve();
          qrImg.onerror = () => resolve();
          qrImg.src = qrDataUrl;
        });
        ctx.drawImage(qrImg, (canvas.width - 480) / 2, 230, 480, 480);

        ctx.fillStyle = TERRACOTTA_DARK;
        ctx.font = "bold 20px monospace";
        ctx.fillText(passCode, canvas.width / 2, 765);

        ctx.fillStyle = MUTED_BROWN;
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

  return (
    <div
      className="min-h-screen font-serif relative overflow-x-hidden"
      style={{
        background: `linear-gradient(180deg, #EDE3D7 0%, #DFD1C1 55%, #D0BFA9 100%)`,
        color: ESPRESSO,
      }}
    >
      {!envelopeOpened && (
        <EnvelopeOpener
          brideName={invitation.brideName}
          groomName={invitation.groomName}
          heroImageUrl={heroSrc}
          theme="terracotta-ivory"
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

      {/* Subtle Floating Back Link on Desktop */}
      <Link
        href="/"
        className="fixed top-4 left-4 z-30 hidden sm:inline-flex items-center gap-1 rounded-full bg-[#F7F1E8]/85 px-3 py-1 font-sans text-[10px] tracking-wider uppercase border shadow-xs backdrop-blur-xs hover:bg-white transition-colors"
        style={{ borderColor: LINE_WARM, color: TERRACOTTA_DARK }}
      >
        ← Platform
      </Link>

      {/* Editorial Invitation Card matching MidnightStarry PC width (max-w-2xl) */}
      <main
        className="relative mx-auto w-full max-w-2xl shadow-[0_24px_70px_rgba(60,42,30,0.24)] overflow-hidden"
        style={{ background: IVORY }}
      >
        {/* ===================== 1. SCRIPTURE, MONOGRAM & HERO BACKGROUND ===================== */}
        <section className="relative min-h-[640px] sm:min-h-[680px] text-center overflow-hidden">
          {/* Full-bleed Couple Background Image covering 100% behind the text */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={heroSrc}
            alt={`${brideDisplay} & ${groomDisplay}`}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* Subtle Warm Ivory Veil so the photo stays visible behind bold dark text */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(247,241,232,0.68) 0%, rgba(247,241,232,0.52) 24%, rgba(247,241,232,0.22) 44%, rgba(247,241,232,0) 60%)",
            }}
          />

          {/* Top-left Autumn Floral Bouquet */}
          <AutumnFloralCluster className="absolute -top-4 -left-6 z-10 w-56 sm:w-64" />

          {/* Bold Text & Monogram Appearing Directly Over the Background Image */}
          <ScrollReveal direction="up" distance="16px">
            <div className="relative z-10 px-6 pt-11 pb-8 space-y-4">
              <p className="mx-auto max-w-[240px] pl-8 sm:pl-0 font-cormorant italic font-bold text-[12.5px] leading-snug text-[#3B2A22] drop-shadow-[0_1px_4px_rgba(247,241,232,0.9)]">
                {invitation.scripture ||
                  "“Above all, love each other deeply, because love covers over a multitude of sins.”"}
                <span className="mt-1 block not-italic font-bold text-[10.5px] text-[#4E382E]">
                  1 Peter 4:8
                </span>
              </p>

              {/* Bold Monogram H | Y */}
              <div
                className="flex items-center justify-center gap-4 pt-3 font-cormorant text-[60px] font-bold leading-none tracking-wider drop-shadow-[0_2px_8px_rgba(247,241,232,0.85)]"
                style={{ color: "#4E2B1C" }}
              >
                <span>{brideInitial}</span>
                <span className="h-12 w-[2px]" style={{ background: "#4E2B1C" }} />
                <span>{groomInitial}</span>
              </div>

              <p
                className="font-sans text-[10.5px] font-bold tracking-[0.3em] uppercase drop-shadow-[0_1px_6px_rgba(247,241,232,0.9)]"
                style={{ color: "#2D211B" }}
              >
                We are getting married!
              </p>
            </div>
          </ScrollReveal>

          {/* Bottom Deckled Torn Paper Transition */}
          <div className="absolute inset-x-0 bottom-0 z-10">
            <WavyPaperEdge fill={IVORY} />
          </div>
        </section>

        {/* ===================== 2. GRATITUDE & PARENTS (STACKED) ===================== */}
        <section className="px-7 pt-5 pb-7 text-center space-y-6">
          <ScrollReveal direction="up" distance="16px">
            <p className="mx-auto max-w-[260px] font-cormorant italic text-[13px] leading-relaxed text-[#5F4F47]">
              With hearts full of gratitude and joy, we thank God and our families for their love and prayers.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={80} distance="14px">
            <div className="space-y-1">
              <p
                className="font-sans text-[9.5px] font-bold tracking-[0.2em] uppercase"
                style={{ color: TERRACOTTA }}
              >
                Parents of the Bride
              </p>
              <p className="font-cormorant text-[15px] leading-snug text-[#4B3D36]">
                {invitation.brideParents || `Beloved Parents & Family of ${brideDisplay}`}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={140} distance="14px">
            <div className="space-y-1">
              <p
                className="font-sans text-[9.5px] font-bold tracking-[0.2em] uppercase"
                style={{ color: TERRACOTTA }}
              >
                Parents of the Groom
              </p>
              <p className="font-cormorant text-[15px] leading-snug text-[#4B3D36]">
                {invitation.groomParents || `Beloved Parents & Family of ${groomDisplay}`}
              </p>
            </div>
          </ScrollReveal>
        </section>

        {/* ===================== 3. COUPLE NAMES (SIDE FLORALS), DATE & COUNTDOWN ===================== */}
        <section className="relative px-6 pt-2 pb-28 text-center space-y-5 overflow-hidden">
          {/* Left & Right Side Florals flanking Couple Names */}
          <AutumnFloralCluster className="pointer-events-none absolute top-10 -left-14 sm:left-4 w-40 sm:w-48 opacity-90" />
          <AutumnFloralCluster className="pointer-events-none absolute top-10 -right-14 sm:right-4 w-40 sm:w-48 opacity-90" flip />

          <ScrollReveal direction="zoom" duration={700}>
            <div className="relative z-10 space-y-1.5">
              <p className="font-cormorant italic text-sm text-[#6B584E]">We</p>
              <h1
                className="font-pinyon text-[56px] leading-[1.06]"
                style={{ color: TERRACOTTA, fontFamily: "'Pinyon Script', 'Allura', cursive" }}
              >
                {brideDisplay}
                <span className="block text-3xl my-0.5">&amp;</span>
                {groomDisplay}
              </h1>
              <p className="mx-auto max-w-[235px] pt-3 font-cormorant text-[13px] leading-relaxed text-[#5F4F47]">
                {invitation.customMessage ||
                  "joyfully invite you to celebrate our marriage and the beginning of our new life together."}
              </p>
            </div>
          </ScrollReveal>

          {/* Horizontal Rule Date Display (MONTH / WEEKDAY | DAY | YEAR) */}
          <ScrollReveal direction="up" delay={90} distance="14px">
            <div className="mx-auto max-w-[260px] space-y-1.5 pt-2">
              <p
                className="font-sans text-[10px] font-semibold tracking-[0.24em] uppercase"
                style={{ color: TERRACOTTA }}
              >
                {monthName}
              </p>
              <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                <div
                  className="border-y py-1 font-sans text-[9.5px] tracking-[0.16em] uppercase text-[#5F4F47]"
                  style={{ borderColor: LINE_WARM }}
                >
                  {weekdayName}
                </div>
                <div className="font-cormorant text-[44px] leading-none" style={{ color: TERRACOTTA }}>
                  {dayNumber}
                </div>
                <div
                  className="border-y py-1 font-sans text-[9.5px] tracking-[0.16em] uppercase text-[#5F4F47]"
                  style={{ borderColor: LINE_WARM }}
                >
                  {yearNumber}
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Countdown with Colons matching reference */}
          {countdown && (
            <ScrollReveal direction="up" delay={140} distance="14px">
              <div className="pt-2 space-y-1.5">
                <p
                  className="font-sans text-[9px] font-semibold tracking-[0.24em] uppercase"
                  style={{ color: TERRACOTTA }}
                >
                  Time Remaining
                </p>
                <div className="mx-auto flex max-w-[260px] items-start justify-center gap-1.5">
                  {[
                    { label: "Days", val: countdown.d },
                    { label: "Hours", val: countdown.h },
                    { label: "Minutes", val: countdown.m },
                    { label: "Seconds", val: countdown.s },
                  ].map((c, idx) => (
                    <div key={c.label} className="flex items-start gap-1.5">
                      <div className="min-w-[44px] text-center">
                        <span
                          className="block font-cormorant text-[28px] leading-none tabular-nums"
                          style={{ color: ESPRESSO }}
                        >
                          {String(c.val).padStart(2, "0")}
                        </span>
                        <span className="mt-1 block font-sans text-[7.5px] tracking-[0.16em] uppercase text-[#8A776C]">
                          {c.label}
                        </span>
                      </div>
                      {idx < 3 && (
                        <span className="font-cormorant text-2xl leading-none text-[#8A776C] pt-0.5">
                          :
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          )}

          {/* Bottom Centered Floral Bouquet */}
          <AutumnFloralCluster className="pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 w-72" />
        </section>

        {/* ===================== 4. STORY PHOTO & RECEPTION ===================== */}
        <section className="relative">
          <div className="relative w-full aspect-[3/4] sm:aspect-auto sm:h-[520px] overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={storySrc}
              alt="Couple portrait"
              className="h-full w-full object-cover object-top"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(43,29,21,0.72) 0%, rgba(43,29,21,0.18) 38%, transparent 70%)",
              }}
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-11 z-10 px-6 text-center text-[#FAF5EE]">
              <p className="font-sans text-[9.5px] tracking-[0.28em] uppercase opacity-85">
                Forever Begins
              </p>
              <p
                className="text-3xl sm:text-4xl mt-0.5 drop-shadow-sm"
                style={{ fontFamily: "'Pinyon Script', 'Allura', cursive" }}
              >
                {brideDisplay} &amp; {groomDisplay}
              </p>
            </div>
            {/* Circular scroll indicator on bottom-right */}
            <a
              href="#reception-details"
              aria-label="Scroll to reception"
              className="absolute right-4 bottom-10 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-white/75 text-white bg-black/15 backdrop-blur-xs hover:bg-black/30 transition-colors"
            >
              <ChevronDown className="w-4 h-4" />
            </a>
            <div className="absolute inset-x-0 bottom-0">
              <WavyPaperEdge fill={IVORY} flip />
            </div>
            <AutumnFloralCluster className="absolute -bottom-4 -left-6 z-10 w-44" />
          </div>

          <div id="reception-details" className="px-7 pt-8 pb-8 text-center space-y-2.5">
            <ScrollReveal direction="up" distance="16px">
              <p className="font-cormorant text-sm tracking-[0.2em] uppercase text-[#5F4F47]">
                {invitation.weddingTime || "17:30"} HRS.
              </p>
              <h2
                className="font-cormorant text-[28px] tracking-[0.14em] uppercase"
                style={{ color: TERRACOTTA }}
              >
                Reception
              </h2>
              <p className="font-cormorant text-base font-medium text-[#4B3D36] pt-1">
                {invitation.venueName}
              </p>
              <p className="mx-auto max-w-[230px] font-sans text-[11px] leading-relaxed text-[#7D6B61]">
                {invitation.venueAddress}
              </p>
              <div className="pt-3">
                <a
                  href={mapHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-full px-8 py-2 font-sans text-[11px] font-medium tracking-wider text-[#FAF5EE] shadow-md transition-all hover:opacity-90 hover:-translate-y-0.5"
                  style={{
                    background: `linear-gradient(180deg, ${TERRACOTTA_LIGHT} 0%, ${TERRACOTTA_DARK} 100%)`,
                  }}
                >
                  View location
                </a>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ===================== 5. ITINERARY OF ACTIVITIES (FULL BACKGROUND PHOTO) ===================== */}
        <section className="relative overflow-hidden">
          {/* Background Couple Photo */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={sunsetSrc}
            alt="Couple celebration"
            className="absolute inset-0 h-full w-full object-cover object-top"
          />

          {/* Balanced Soft Warm Ivory Veil across the whole image */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(247,241,232,0.68) 0%, rgba(247,241,232,0.56) 50%, rgba(247,241,232,0.64) 100%)",
            }}
          />

          {/* Top Deckled Edge */}
          <div className="relative z-10 rotate-180">
            <WavyPaperEdge fill={IVORY} />
          </div>

          <AutumnFloralCluster className="absolute -bottom-2 -right-5 z-10 w-44" flip />

          <div className="relative z-10 px-6 pt-10 pb-20">
            <ScrollReveal direction="up" distance="16px">
              <h2
                className="text-center font-cormorant font-bold text-[19px] tracking-[0.22em] uppercase pb-9 drop-shadow-[0_1px_6px_rgba(247,241,232,0.95)]"
                style={{ color: TERRACOTTA_DARK }}
              >
                Itinerary of Activities
              </h2>
            </ScrollReveal>

            <div className="relative mx-auto max-w-[340px]">
              <span
                aria-hidden="true"
                className="absolute left-[96px] top-2 bottom-2 w-[1.5px]"
                style={{ background: "rgba(123, 59, 36, 0.55)" }}
              />

              <ol className="space-y-8">
                {itinerary.map((item, idx) => (
                  <li key={idx}>
                    <ScrollReveal direction="up" delay={idx * 70} distance="12px">
                      <div className="grid grid-cols-[72px_48px_1fr_48px] items-center">
                        <div className="flex justify-center drop-shadow-[0_1px_4px_rgba(247,241,232,0.95)]">
                          {renderItineraryIcon(item.iconType)}
                        </div>
                        <div className="flex justify-center">
                          <span
                            className="relative z-10 h-2.5 w-2.5 rounded-full shadow-xs"
                            style={{ background: TERRACOTTA_DARK }}
                          />
                        </div>
                        <span className="font-cormorant font-bold text-[15px] leading-tight text-[#2B1F19] pr-2 drop-shadow-[0_1px_6px_rgba(247,241,232,0.95)]">
                          {item.label}
                        </span>
                        <span className="text-right font-cormorant font-bold text-[15px] tracking-wider text-[#2B1F19] tabular-nums drop-shadow-[0_1px_6px_rgba(247,241,232,0.95)]">
                          {item.time}
                        </span>
                      </div>
                    </ScrollReveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="relative z-10">
            <WavyPaperEdge fill={IVORY} flip />
          </div>
        </section>

        {/* ===================== 6. DRESS CODE & 7. GIFT SUGGESTION ===================== */}
        <section className="px-5 sm:px-8 pt-8 pb-6 space-y-6">
          {/* Dress Code Editorial Card */}
          <ScrollReveal direction="zoom" duration={700}>
            <div
              className="mx-auto max-w-lg rounded-2xl border px-7 py-8 text-center shadow-[0_12px_36px_rgba(92,56,40,0.06)] space-y-3"
              style={{ borderColor: LINE_WARM, background: "#FAF6F0" }}
            >
              <span
                className="inline-block rounded-full border px-3.5 py-1 font-sans text-[9px] font-semibold tracking-[0.25em] uppercase"
                style={{ borderColor: `${TERRACOTTA}40`, color: TERRACOTTA_DARK, background: "#F4EBE1" }}
              >
                Attire Guide
              </span>
              <h2
                className="font-cormorant font-bold text-3xl tracking-[0.18em] uppercase pt-1"
                style={{ color: TERRACOTTA }}
              >
                Dress Code
              </h2>
              <p className="font-cormorant italic font-semibold text-lg text-[#4B3D36]">
                {invitation.dressCode && !invitation.dressCode.includes("Monochrome")
                  ? invitation.dressCode
                  : "Semi-formal"}
              </p>
              <div className="py-2">
                <CoupleSilhouette />
              </div>
              <p className="mx-auto max-w-xs font-sans text-[11px] leading-relaxed text-[#6E5B52]">
                We kindly ask our guests to avoid wearing white, beige, or ivory. Thank you for helping us keep our special day picture-perfect!
              </p>
            </div>
          </ScrollReveal>

          {/* Gift Suggestion Editorial Card */}
          <ScrollReveal direction="up" delay={80} distance="18px">
            <div
              className="mx-auto max-w-lg rounded-2xl border px-7 py-8 text-center shadow-[0_12px_36px_rgba(92,56,40,0.06)] space-y-5"
              style={{ borderColor: LINE_WARM, background: "#FAF6F0" }}
            >
              <div
                className="mx-auto flex h-12 w-12 items-center justify-center rounded-full"
                style={{ background: "#F1E5D8" }}
              >
                <Gift className="w-5 h-5" style={{ color: TERRACOTTA }} strokeWidth={1.5} />
              </div>
              <div className="space-y-2">
                <h2
                  className="font-cormorant font-bold text-2xl sm:text-[26px] tracking-[0.18em] uppercase"
                  style={{ color: TERRACOTTA }}
                >
                  Gift Suggestion
                </h2>
                <p className="mx-auto max-w-sm font-sans text-[11px] leading-relaxed text-[#6E5B52]">
                  Your presence is the greatest gift of all. However, if you wish to bless us with a gift, monetary gifts or bank transfers are warmly appreciated!
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t" style={{ borderColor: `${LINE_WARM}99` }}>
                <div className="rounded-xl p-4 space-y-1" style={{ background: IVORY }}>
                  <p
                    className="font-sans text-[9.5px] font-bold tracking-[0.18em] uppercase"
                    style={{ color: TERRACOTTA_DARK }}
                  >
                    Gift Envelopes
                  </p>
                  <p className="font-cormorant text-[14px] text-[#5F4F47]">
                    Available at the reception
                  </p>
                </div>

                <div className="rounded-xl p-4 space-y-1" style={{ background: IVORY }}>
                  <p
                    className="font-sans text-[9.5px] font-bold tracking-[0.18em] uppercase"
                    style={{ color: TERRACOTTA_DARK }}
                  >
                    Bank Transfer
                  </p>
                  <p className="font-cormorant text-[13px] leading-snug text-[#5F4F47]">
                    Commercial Bank of Ethiopia
                    <br />
                    {brideDisplay} &amp; {groomDisplay}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowGiftModal(true)}
                className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2 font-sans text-[10.5px] font-semibold tracking-wider uppercase transition-all hover:bg-[#9B5237] hover:text-[#FAF5EE] cursor-pointer"
                style={{ borderColor: TERRACOTTA, color: TERRACOTTA_DARK }}
              >
                <Gift className="w-3.5 h-3.5" /> View Telebirr &amp; Bank Details
              </button>
            </div>
          </ScrollReveal>
        </section>

        {/* ===================== 8. CONFIRM ATTENDANCE & THANK YOU! ===================== */}
        <section className="relative px-5 sm:px-8 pt-2 pb-16">
          <ScrollReveal direction="up" distance="18px">
            <div
              className="mx-auto max-w-lg rounded-2xl border px-7 py-8 text-center shadow-[0_14px_40px_rgba(92,56,40,0.08)] space-y-5"
              style={{
                borderColor: LINE_WARM,
                background: "linear-gradient(180deg, #FAF6F0 0%, #F2E8DC 100%)",
              }}
            >
              <div
                className="mx-auto flex h-12 w-12 items-center justify-center rounded-full"
                style={{ background: "#EBDACA" }}
              >
                <Calendar className="w-5 h-5" style={{ color: TERRACOTTA }} strokeWidth={1.5} />
              </div>

              <div className="space-y-1.5">
                <h2
                  className="font-cormorant font-bold text-2xl sm:text-[26px] tracking-[0.18em] uppercase"
                  style={{ color: TERRACOTTA }}
                >
                  Confirm Attendance
                </h2>
                <p className="mx-auto max-w-xs font-sans text-[11px] leading-relaxed text-[#6E5B52]">
                  Please confirm your attendance before the wedding celebration.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setShowRsvpModal(true)}
                  className="w-full sm:w-auto min-w-[180px] rounded-full px-6 py-2.5 font-sans text-[11px] font-semibold tracking-wider text-[#FAF5EE] shadow-md transition-all hover:opacity-90 hover:-translate-y-0.5 cursor-pointer"
                  style={{
                    background: `linear-gradient(180deg, ${TERRACOTTA_LIGHT} 0%, ${TERRACOTTA_DARK} 100%)`,
                  }}
                >
                  Contact the bride
                </button>

                {invitation.contactPhone && (
                  <a
                    href={`tel:${invitation.contactPhone.replace(/\s/g, "")}`}
                    className="w-full sm:w-auto min-w-[180px] rounded-full px-6 py-2.5 font-sans text-[11px] font-semibold tracking-wider text-[#FAF5EE] shadow-md transition-all hover:opacity-90 hover:-translate-y-0.5"
                    style={{
                      background: `linear-gradient(180deg, ${TERRACOTTA_LIGHT} 0%, ${TERRACOTTA_DARK} 100%)`,
                    }}
                  >
                    Contact the groom
                  </a>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={handleDownloadQrPass}
                  disabled={qrDownloading}
                  className="inline-flex items-center gap-2 rounded-full border px-5 py-2 font-sans text-[10px] font-semibold tracking-wider uppercase transition-all hover:bg-white cursor-pointer disabled:opacity-60"
                  style={{ borderColor: LINE_WARM, color: TERRACOTTA_DARK, background: "#FAF6F0" }}
                >
                  {qrDownloaded ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> QR Pass Downloaded
                    </>
                  ) : (
                    <>
                      <QrCode className="w-3.5 h-3.5" />
                      <Download className="w-3.5 h-3.5" />
                      {qrDownloading ? "Preparing QR..." : "Download QR Entrance Pass"}
                    </>
                  )}
                </button>
              </div>

              <div className="pt-3 border-t space-y-1.5" style={{ borderColor: `${LINE_WARM}99` }}>
                <p
                  className="text-3xl text-[#4B3D36]"
                  style={{ fontFamily: "'Pinyon Script', 'Allura', cursive" }}
                >
                  {brideInitial} &amp; {groomInitial}
                </p>
                <p className="mx-auto max-w-xs font-sans text-[9.5px] tracking-[0.24em] uppercase leading-relaxed text-[#6E5B52]">
                  We look forward to celebrating with you
                </p>
                <p
                  className="text-5xl sm:text-6xl pt-1"
                  style={{ color: TERRACOTTA, fontFamily: "'Pinyon Script', 'Allura', cursive" }}
                >
                  Thank You!
                </p>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* ===================== 9. BOTTOM FLORAL & CLOSING PHOTO WITH OVERLAY ===================== */}
        <section className="relative">
          <AutumnFloralCluster className="absolute -top-20 -right-4 z-20 w-56 sm:w-64" flip />
          <div className="relative w-full aspect-[3/4] sm:aspect-auto sm:h-[540px] overflow-hidden">
            <div className="absolute inset-x-0 top-0 z-10 rotate-180">
              <WavyPaperEdge fill={IVORY} />
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={closingSrc}
              alt={`${brideDisplay} & ${groomDisplay}`}
              className="h-full w-full object-cover object-top"
            />
            {/* Rich Dark Espresso Gradient & Closing Couple Tribute */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(36,24,18,0.92) 0%, rgba(36,24,18,0.58) 38%, rgba(36,24,18,0.08) 72%, transparent 100%)",
              }}
            />
            <div className="absolute inset-x-0 bottom-0 z-10 px-7 pb-10 text-center text-[#FAF5EE] space-y-2">
              <ScrollReveal direction="up" distance="16px">
                <p className="font-sans text-[10px] tracking-[0.32em] uppercase text-[#E8C7B2]">
                  With Love &amp; Gratitude
                </p>
                <p
                  className="text-4xl sm:text-5xl pt-1 drop-shadow-md"
                  style={{ fontFamily: "'Pinyon Script', 'Allura', cursive" }}
                >
                  {brideDisplay} &amp; {groomDisplay}
                </p>
                <p className="font-sans text-[11px] tracking-[0.22em] uppercase text-[#EFE2D3]/90 pt-1">
                  {monthName} {dayNumber}, {yearNumber} <span className="mx-1.5 opacity-60">•</span>{" "}
                  {invitation.venueName}
                </p>
                <p className="mx-auto max-w-xs font-cormorant italic text-sm text-[#EFE2D3]/85 pt-1">
                  “Two hearts, one promise — thank you for being part of our forever.”
                </p>
              </ScrollReveal>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
