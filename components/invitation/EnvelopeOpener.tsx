"use client";

import { useState } from "react";
import { Heart, Sparkles } from "lucide-react";

interface EnvelopeOpenerProps {
  brideName: string;
  groomName: string;
  heroImageUrl?: string;
  theme?: "royal-gold" | "boho-botanical" | "sage-embossed" | "terracotta-ivory" | string;
  onOpen: () => void;
}

function getInitial(name: string): string {
  const cleaned = (name || "").trim();
  const parenMatch = cleaned.match(/\(([A-Za-z])/);
  if (parenMatch) return parenMatch[1].toUpperCase();
  const latinMatch = cleaned.match(/[A-Za-z]/);
  if (latinMatch) return latinMatch[0].toUpperCase();
  return cleaned.charAt(0).toUpperCase() || "♡";
}

function EmbossedFloralPattern({
  idSuffix,
  fill = "#6E7D65",
  stroke = "#5A6852",
  highlight = "#A8B89E",
  shadow = "#2F3B2C",
  accent = "#5D6B55",
  mid = "#77866E",
}: {
  idSuffix: string;
  fill?: string;
  stroke?: string;
  highlight?: string;
  shadow?: string;
  accent?: string;
  mid?: string;
}) {
  return (
    <svg
      viewBox="0 0 320 460"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <filter id={`emboss-${idSuffix}`} x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="-1" dy="-1.2" stdDeviation="0.8" floodColor={highlight} floodOpacity="0.65" />
          <feDropShadow dx="1.2" dy="1.5" stdDeviation="1" floodColor={shadow} floodOpacity="0.45" />
        </filter>
      </defs>

      <g filter={`url(#emboss-${idSuffix})`} fill={fill} stroke={stroke} strokeWidth="0.6">
        {/* Top-right botanical branch & blossoms */}
        <path d="M 215,-10 C 230,38 258,72 296,115" fill="none" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 248,48 C 228,44 214,54 212,68 C 228,70 242,62 248,48 Z" />
        <path d="M 262,68 C 282,62 296,70 302,84 C 284,88 268,80 262,68 Z" />
        <path d="M 232,22 C 214,16 202,24 198,38 C 214,42 226,34 232,22 Z" />
        {/* Top-right large 5-petal flower */}
        <g transform="translate(278, 34)">
          {[0, 72, 144, 216, 288].map((r) => (
            <ellipse key={r} cx="0" cy="-16" rx="11" ry="15" transform={`rotate(${r})`} />
          ))}
          <circle cx="0" cy="0" r="6" fill={accent} />
        </g>

        {/* Mid-left embossed rose & leaves */}
        <path d="M -5,125 C 40,148 76,184 96,232" fill="none" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 32,146 C 36,124 54,116 68,122 C 62,138 46,146 32,146 Z" />
        <path d="M 52,168 C 30,174 20,192 24,206 C 42,202 54,186 52,168 Z" />
        <path d="M 74,196 C 94,188 110,196 116,210 C 98,216 82,210 74,196 Z" />
        <g transform="translate(36, 108)">
          {[0, 60, 120, 180, 240, 300].map((r) => (
            <ellipse key={r} cx="0" cy="-18" rx="12" ry="16" transform={`rotate(${r})`} />
          ))}
          {[30, 90, 150, 210, 270, 330].map((r) => (
            <ellipse key={r} cx="0" cy="-11" rx="8" ry="10" fill={mid} transform={`rotate(${r})`} />
          ))}
          <circle cx="0" cy="0" r="6.5" fill={accent} />
        </g>

        {/* Bottom-left climbing leaves & blossom */}
        <path d="M 10,450 C 38,392 66,348 112,298" fill="none" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 46,388 C 24,382 14,366 18,350 C 36,356 46,372 46,388 Z" />
        <path d="M 68,352 C 88,356 102,344 106,330 C 88,326 74,336 68,352 Z" />
        <path d="M 88,324 C 72,306 74,288 86,276 C 100,288 102,308 88,324 Z" />
        <g transform="translate(52, 408)">
          {[0, 72, 144, 216, 288].map((r) => (
            <ellipse key={r} cx="0" cy="-15" rx="10" ry="14" transform={`rotate(${r})`} />
          ))}
          <circle cx="0" cy="0" r="5.5" fill={accent} />
        </g>

        {/* Bottom-right botanical cluster */}
        <path d="M 315,320 C 276,348 242,386 218,442" fill="none" strokeWidth="2.3" strokeLinecap="round" />
        <path d="M 274,354 C 266,334 278,318 292,314 C 296,332 288,348 274,354 Z" />
        <path d="M 250,384 C 228,382 216,394 214,410 C 232,412 246,400 250,384 Z" />
        <g transform="translate(284, 392)">
          {[0, 60, 120, 180, 240, 300].map((r) => (
            <ellipse key={r} cx="0" cy="-16" rx="11" ry="14" transform={`rotate(${r})`} />
          ))}
          <circle cx="0" cy="0" r="5.5" fill={accent} />
        </g>

        {/* Small embossed accent buds */}
        {[
          { x: 148, y: 74 },
          { x: 112, y: 152 },
          { x: 244, y: 176 },
          { x: 196, y: 318 },
        ].map((p, i) => (
          <g key={i} transform={`translate(${p.x}, ${p.y})`}>
            <circle cx="0" cy="-6" r="4.5" />
            <circle cx="5.5" cy="2" r="4.5" />
            <circle cx="-5.5" cy="2" r="4.5" />
            <circle cx="0" cy="0" r="3" fill={accent} />
          </g>
        ))}
      </g>
    </svg>
  );
}

export default function EnvelopeOpener({
  brideName,
  groomName,
  heroImageUrl,
  theme = "royal-gold",
  onOpen,
}: EnvelopeOpenerProps) {
  const [isOpen, setIsOpen] = useState(false);

  const isBotanical = theme === "boho-botanical";
  const isSageEmbossed = theme === "sage-embossed";
  const isTerracottaIvory = theme === "terracotta-ivory";

  const brideInitial = getInitial(brideName);
  const groomInitial = getInitial(groomName);

  const handleOpenClick = () => {
    if (isOpen) return;
    setIsOpen(true);
    setTimeout(() => {
      onOpen();
    }, 1050);
  };

  if (isSageEmbossed || isTerracottaIvory) {
    const palette = isTerracottaIvory
      ? {
          backdrop: "bg-[#3A2B22]/90",
          overlay: "from-[#35261E]/85 via-[#4A362B]/75 to-[#2B1E17]/95",
          envBg: "linear-gradient(150deg, #EFE5D8 0%, #E3D4C3 48%, #D4C1AD 100%)",
          rightBg: "linear-gradient(195deg, #EADFD1 0%, #DECDBB 60%, #CEBBA7 100%)",
          leftBg: "linear-gradient(135deg, #F3EAE0 0%, #E6D8C7 55%, #D8C6B3 100%)",
          emboss: { fill: "#E5D6C5", stroke: "#C9B49F", highlight: "#FFFFFF", shadow: "#9D846D", accent: "#D5BFA9", mid: "#EFE3D4" },
          seamDark: "#7C634E",
          seamLight: "#FFF9F2",
          waxStops: ["#C87B5B", "#A25337", "#7F3A22", "#5F2714"],
          waxRimLight: "#E8B098",
          waxRimDark: "#4B1E0E",
          pillBg: "bg-[#4A3327]/55",
        }
      : {
          backdrop: "bg-[#2A352B]/92",
          overlay: "from-[#29352A]/85 via-[#3A483B]/75 to-[#232D24]/95",
          envBg: "linear-gradient(150deg, #7B8A71 0%, #68775F 48%, #596750 100%)",
          rightBg: "linear-gradient(195deg, #74836A 0%, #617058 60%, #55634D 100%)",
          leftBg: "linear-gradient(135deg, #7F8E75 0%, #6B7A62 55%, #5C6B54 100%)",
          emboss: { fill: "#6E7D65", stroke: "#5A6852", highlight: "#A8B89E", shadow: "#2F3B2C", accent: "#5D6B55", mid: "#77866E" },
          seamDark: "#293428",
          seamLight: "#B5C3AC",
          waxStops: ["#DFC68D", "#B89B5B", "#8E7239", "#6D5424"],
          waxRimLight: "#E7D3A3",
          waxRimDark: "#634B1F",
          pillBg: "bg-[#2E392E]/45",
        };

    return (
      <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center ${palette.backdrop} backdrop-blur-md p-4 transition-all duration-700`}>
        {heroImageUrl && (
          <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={heroImageUrl}
              alt="Wedding background"
              className="h-full w-full object-cover opacity-20 blur-md scale-110"
            />
            <div className={`absolute inset-0 bg-gradient-to-b ${palette.overlay}`} />
          </div>
        )}

        <div className="relative z-10 flex w-full max-w-[360px] flex-col items-center">
          <div
            onClick={handleOpenClick}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") handleOpenClick();
            }}
            aria-label={`Open wedding invitation envelope for ${brideName} and ${groomName}`}
            className={`group relative w-full aspect-[3/4.3] cursor-pointer overflow-hidden rounded-[6px] shadow-[0_28px_70px_rgba(0,0,0,0.55)] transition-all duration-1000 ease-out select-none ${
              isOpen ? "scale-105 -translate-y-10 opacity-0" : "hover:scale-[1.015]"
            }`}
            style={{
              background: palette.envBg,
            }}
          >
            {/* Fine matte paper texture overlay */}
            <div
              className="pointer-events-none absolute inset-0 opacity-20 mix-blend-overlay"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(255,255,255,0.45) 0.6px, transparent 0.6px), radial-gradient(rgba(0,0,0,0.35) 0.6px, transparent 0.6px)",
                backgroundSize: "14px 14px",
                backgroundPosition: "0 0, 7px 7px",
              }}
            />

            {/* Back inner ivory card peek when opening */}
            <div
              className={`absolute inset-x-5 top-6 bottom-6 rounded-[4px] bg-[#F7F1E8] shadow-inner transition-transform duration-700 ${
                isOpen ? "-translate-y-12" : "translate-y-0"
              }`}
            />

            {/* Right Envelope Flap (underneath left flap) */}
            <div
              className={`absolute inset-0 transition-transform duration-700 origin-right ${
                isOpen ? "translate-x-8 opacity-90" : ""
              }`}
              style={{
                clipPath: "polygon(100% 0, 100% 100%, 40% 50%)",
                background: palette.rightBg,
                boxShadow: "inset 4px 0 18px rgba(0,0,0,0.18)",
              }}
            >
              <EmbossedFloralPattern idSuffix="right" {...palette.emboss} />
            </div>

            {/* Left Overlapping Envelope Flap */}
            <div
              className={`absolute inset-0 transition-transform duration-700 origin-left ${
                isOpen ? "-translate-x-8 opacity-90" : ""
              }`}
              style={{
                clipPath: "polygon(0 0, 46% 37%, 54% 48%, 54% 52%, 46% 63%, 0 100%)",
                background: palette.leftBg,
                filter: "drop-shadow(4px 0px 10px rgba(20, 28, 20, 0.28))",
              }}
            >
              <EmbossedFloralPattern idSuffix="left" {...palette.emboss} />
            </div>

            {/* Subtle pocket seam lines */}
            <svg
              viewBox="0 0 300 430"
              className="pointer-events-none absolute inset-0 h-full w-full"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M 0,0 L 138,159 Q 162,215 138,271 L 0,430"
                fill="none"
                stroke={palette.seamDark}
                strokeOpacity="0.32"
                strokeWidth="2.5"
              />
              <path
                d="M 0,0 L 137,159 Q 161,215 137,271 L 0,430"
                fill="none"
                stroke={palette.seamLight}
                strokeOpacity="0.45"
                strokeWidth="1"
              />
              <path
                d="M 300,0 L 146,204 M 300,430 L 146,226"
                fill="none"
                stroke={palette.seamDark}
                strokeOpacity="0.28"
                strokeWidth="1.5"
              />
            </svg>

            {/* Wax Seal at Flap Meeting Point with First Letters of Both */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div
                className={`relative flex h-24 w-24 items-center justify-center transition-all duration-500 ${
                  isOpen ? "scale-125 opacity-0 rotate-12" : "group-hover:scale-105"
                }`}
              >
                <svg viewBox="0 0 120 120" className="h-full w-full drop-shadow-[0_8px_16px_rgba(20,25,18,0.45)]">
                  <defs>
                    <radialGradient id="waxSealGrad" cx="38%" cy="32%" r="68%">
                      <stop offset="0%" stopColor={palette.waxStops[0]} />
                      <stop offset="48%" stopColor={palette.waxStops[1]} />
                      <stop offset="85%" stopColor={palette.waxStops[2]} />
                      <stop offset="100%" stopColor={palette.waxStops[3]} />
                    </radialGradient>
                  </defs>
                  <path
                    d="M60,6 C73,5 85,11 95,18 C106,27 113,40 114,55 C115,69 111,84 101,95 C91,106 77,114 62,114 C47,115 32,110 22,100 C11,89 5,74 6,59 C6,44 12,29 23,20 C33,10 47,7 60,6 Z"
                    fill="url(#waxSealGrad)"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="41"
                    fill="none"
                    stroke={palette.waxRimLight}
                    strokeOpacity="0.55"
                    strokeWidth="2.5"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="38"
                    fill="none"
                    stroke={palette.waxRimDark}
                    strokeOpacity="0.45"
                    strokeWidth="1.5"
                  />
                </svg>

                {/* Embossed Couple Initials (First Letter of Both) */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-[#FAF3E3] drop-shadow-[0_1px_1px_rgba(68,50,18,0.85)]">
                  <span className="font-cormorant text-[26px] font-semibold tracking-wider leading-none">
                    {brideInitial}
                    <span className="mx-0.5 font-cormorant-garamond text-base italic opacity-90">&amp;</span>
                    {groomInitial}
                  </span>
                </div>
              </div>
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-5 text-center">
              <span className={`inline-block rounded-full ${palette.pillBg} px-4 py-1.5 backdrop-blur-[2px] font-sans text-[10px] tracking-[0.26em] uppercase text-[#F4F0E8] border border-white/20`}>
                Tap to open invitation
              </span>
            </div>
          </div>

          <div className="mt-5 text-center space-y-2">
            <p className="font-cormorant text-xl tracking-wide text-[#F4F0E8]">
              {brideName} &amp; {groomName}
            </p>
            <button
              type="button"
              onClick={onOpen}
              className="text-[11px] font-sans tracking-wider text-[#E6DDD1]/80 underline underline-offset-4 hover:text-white transition-colors cursor-pointer py-1 px-3"
            >
              Skip directly to wedding invitation →
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 transition-all duration-700">
      {heroImageUrl && (
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={heroImageUrl}
            alt="Wedding Background"
            className="w-full h-full object-cover filter brightness-[0.25] contrast-105 blur-sm scale-110"
          />
          <div className={`absolute inset-0 ${isBotanical ? "bg-gradient-to-b from-stone-950/90 via-emerald-950/70 to-stone-950/95" : "bg-gradient-to-b from-black/80 via-black/50 to-black/90"}`} />
        </div>
      )}
      <div className="relative max-w-md w-full flex flex-col items-center text-center">
        
        {/* Animated Card Container */}
        <div
          onClick={handleOpenClick}
          className={`cursor-pointer group relative w-full aspect-[4/3] rounded-3xl border-2 p-8 shadow-2xl flex flex-col items-center justify-between transition-all duration-700 ${
            isBotanical
              ? "border-emerald-500/50 bg-gradient-to-br from-emerald-950/90 via-zinc-950 to-stone-950 hover:border-emerald-400 hover:shadow-emerald-500/25"
              : "border-amber-500/40 bg-gradient-to-br from-amber-950/60 via-zinc-900 to-black hover:border-amber-400 hover:shadow-amber-500/20"
          } ${
            isOpen ? "scale-110 opacity-0 translate-y-[-100px]" : "scale-100 hover:scale-105"
          }`}
        >
          {/* Wax Seal Badge */}
          <div
            className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform ${
              isBotanical
                ? "bg-gradient-to-tr from-emerald-600 via-teal-400 to-emerald-200 border-4 border-emerald-950/80 shadow-emerald-500/40"
                : "bg-gradient-to-tr from-amber-600 via-amber-400 to-yellow-200 border-4 border-amber-900/50 shadow-amber-500/30"
            }`}
          >
            <Heart className={`w-8 h-8 animate-pulse ${isBotanical ? "text-emerald-950 fill-emerald-950" : "text-zinc-950 fill-zinc-950"}`} />
          </div>

          <div className="space-y-2">
            <p className={`text-[11px] uppercase tracking-widest font-mono font-bold ${isBotanical ? "text-emerald-400" : "text-amber-400"}`}>
              {isBotanical ? "🌿 Exclusive Standard Wedding Invitation" : "Exclusive Digital Invitation"}
            </p>
            <h2 className="font-serif text-3xl font-bold text-white tracking-wide">
              {brideName} & {groomName}
            </h2>
            <p className={`text-xs italic ${isBotanical ? "text-emerald-200/90" : "text-amber-200/80"}`}>
              Are getting married • Tap to open invitation
            </p>
          </div>

          <button
            className={`px-6 py-2.5 rounded-full font-semibold text-xs tracking-wider uppercase shadow-md flex items-center gap-2 transition-all cursor-pointer ${
              isBotanical
                ? "bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-500 text-white group-hover:from-emerald-500 group-hover:to-teal-400 shadow-emerald-500/30"
                : "bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 text-zinc-950 group-hover:bg-amber-300 shadow-amber-500/30"
            }`}
          >
            <Sparkles className="w-4 h-4" />
            Open Invitation Envelope
          </button>
        </div>

        <div className="mt-4 flex flex-col items-center gap-2">
          <p className="text-xs text-zinc-400 tracking-wider">
            Click anywhere on the envelope to open
          </p>
          <button
            type="button"
            onClick={onOpen}
            className={`text-[11px] underline tracking-wider cursor-pointer transition-colors py-1 px-3 ${
              isBotanical ? "text-emerald-300/80 hover:text-emerald-200" : "text-amber-300/80 hover:text-amber-200"
            }`}
          >
            Skip directly to wedding invitation →
          </button>
        </div>
      </div>
    </div>
  );
}
