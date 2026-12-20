"use client";

import React from "react";
import {
  Heart,
  Volume2,
  VolumeX,
  MapPin,
  Sparkles,
  Calendar,
  Clock,
  ExternalLink,
  QrCode
} from "lucide-react";

export interface LivePhoneMockupProps {
  themeId: string;
  packageId?: string;
  brideName?: string;
  groomName?: string;
  weddingDate?: string;
  city?: string;
  notes?: string;
  customPhoto?: string | null;
  seconds?: number;
}

/* ----------------------------------------------------
   1. ROYAL GOLD & IVORY (Salome & Dawit)
   Full-Bleed Cinematic Portrait + Script Overlay + Live Countdown
------------------------------------------------------- */
function SalomeDawitScreen({
  bride,
  groom,
  dateStr,
  venueStr,
  notes,
  photo,
  seconds,
  packageId = "standard"
}: {
  bride: string;
  groom: string;
  dateStr: string;
  venueStr: string;
  notes?: string;
  photo: string;
  seconds: number;
  packageId?: string;
}) {
  return (
    <div className="w-full aspect-[9/16] rounded-[30px] overflow-hidden relative text-white flex flex-col justify-between border-2 border-amber-400/80 shadow-2xl bg-black select-none">
      {/* Full-bleed background image with ambient overlay */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photo}
        alt={`${bride} & ${groom}`}
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
      />
      {/* Gradient vignette for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/95 pointer-events-none" />

      {/* Top Sample Notice Bar */}
      <div className="relative z-10 text-[7px] text-center font-bold tracking-wider py-1 bg-black/70 text-amber-200/90 backdrop-blur-sm border-b border-white/10 uppercase">
        Sample Preview • Designer Customizes For Your Wedding
      </div>

      {/* Top Phone Status Bar & Package Tier Badge */}
      <div className="relative z-10 px-3.5 pt-1.5 flex items-center justify-between text-[10px] font-semibold text-white/90">
        <span className="text-[7.5px] font-bold text-amber-300 font-mono tracking-wider bg-black/50 px-2 py-0.5 rounded-full border border-amber-400/30">
          {packageId === "basic" && "🏷️ BASIC • 1 EVENT • 5 PHOTOS"}
          {packageId === "standard" && "⭐ STANDARD • 2 EVENTS • MUSIC & MONOGRAM"}
          {packageId === "ultimate" && "👑 ULTIMATE VIP • 4 EVENTS • LIVE QR TICKETS"}
        </span>
        <div className="flex items-center gap-1.5 text-[9px]">
          <span>5G</span>
          <span>100%</span>
        </div>
      </div>

      {/* Middle/Lower Overlaid Romantic Typography */}
      <div className="relative z-10 px-4 pb-3 space-y-1.5 text-center mt-auto">
        {/* Monogram Crest (Standard & Ultimate Only) */}
        {packageId !== "basic" && (
          <div className="w-7 h-7 rounded-full border border-amber-300/70 mx-auto flex items-center justify-center text-[9px] font-serif font-black text-amber-300 bg-black/50 backdrop-blur-sm shadow">
            {bride[0] || "S"}&amp;{groom[0] || "D"}
          </div>
        )}

        {/* Large Romantic Cursive Calligraphy */}
        <div className="space-y-0.5">
          <h2 className="text-3xl sm:text-4xl font-serif font-black tracking-wide text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] italic">
            {bride}
            <span className="block text-xl sm:text-2xl font-serif text-amber-300 font-normal">
              &amp;
            </span>
            {groom}
          </h2>
          <span className="block text-xs font-serif text-amber-200/90 drop-shadow-md">
            (ሰሎሜ እና ዳዊት)
          </span>
        </div>

        {/* Save the Date & Event Schedule according to Package */}
        <div className="pt-0.5 space-y-0.5">
          <span className="text-[10px] uppercase tracking-widest font-extrabold text-amber-300 block drop-shadow-md font-sans">
            SAVE THE DATE
          </span>
          <p className="text-[9px] text-white/95 font-medium uppercase font-mono">
            {dateStr || "SEPTEMBER 18, 2026"}
          </p>
          <p className="text-[8px] text-amber-200 font-bold uppercase font-mono tracking-wide">
            {packageId === "basic" && "📅 1 EVENT: 05:00 PM RECEPTION"}
            {packageId === "standard" && "📅 2 EVENTS: 02:00 PM CHURCH • 05:30 PM RECEPTION"}
            {packageId === "ultimate" && "📅 4 EVENTS: CHURCH • RECEPTION • MELSE • KEBELE"}
          </p>
          <p className="text-[8.5px] text-amber-100/90 italic truncate max-w-[240px] mx-auto">
            At {venueStr || "Sheraton Addis Grand Ballroom"}
          </p>
        </div>

        {/* Message with Live Notes next to Dear families and friends */}
        <div className="space-y-0.5 px-2">
          <div className="text-[8.5px] font-bold text-amber-300 drop-shadow-sm leading-tight">
            <span>Dear families and friends, </span>
            {notes ? (
              <span className="font-normal italic text-amber-100 bg-black/60 backdrop-blur-sm px-1.5 py-0.5 rounded border border-amber-400/30 block mt-0.5 text-[7.5px] line-clamp-2">
                “{notes}”
              </span>
            ) : (
              <span className="font-normal text-white/90 italic block mt-0.5 text-[7.5px]">
                Joyfully invite you to join our holy matrimony celebration
              </span>
            )}
          </div>
        </div>

        {/* Live Countdown & Audio pill (Music active on Standard & Ultimate) */}
        <div className="flex items-center justify-center gap-1.5 pt-0.5">
          <span className="px-2.5 py-0.5 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-[8.5px] font-mono text-amber-300 shadow">
            ⏳ 142D : 08H : 35M : {seconds.toString().padStart(2, "0")}S
          </span>
          {packageId !== "basic" ? (
            <div className="px-2 py-0.5 rounded-full bg-amber-400 text-black flex items-center gap-1 shadow text-[7.5px] font-bold">
              <Volume2 className="w-2.5 h-2.5 animate-pulse" />
              <span>Teddy Afro</span>
            </div>
          ) : (
            <span className="text-[7px] text-white/50 italic">(No Music on Basic)</span>
          )}
        </div>

        {/* QR Ticket Badge for Ultimate Tier */}
        {packageId === "ultimate" && (
          <div className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 text-black text-[7.5px] font-black uppercase tracking-wider shadow flex items-center justify-center gap-1 w-max mx-auto animate-pulse">
            <QrCode className="w-2.5 h-2.5" /> VIP QR Guest Pass &amp; Live Scanner
          </div>
        )}

        {/* Domain Link Pill */}
        <div className="text-[7.5px] font-mono text-slate-300 bg-black/60 backdrop-blur-md rounded-full px-2.5 py-0.5 w-max mx-auto border border-white/10">
          salome-and-dawit.tiri-events.com
        </div>

        {/* RSVP Button Customized by Package */}
        <div className="pt-0.5">
          <div className="w-full py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-black font-black text-xs shadow-xl shadow-amber-500/40 btn-shimmer flex items-center justify-center gap-1.5 cursor-pointer">
            <Heart className="w-3.5 h-3.5 fill-black" />
            {packageId === "basic" && "RSVP for 1 Event"}
            {packageId === "standard" && "RSVP for 2 Events & Plus-One"}
            {packageId === "ultimate" && "RSVP & Get Unique QR Entrance Pass"}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------------------------
   2. BLACK & GOLD LUXURY NIGHT (Meron & Abebe / Sisay & Rebika)
   Split Top Cinematic Portrait + Solid Black Luxury Paper with Gold Foil
------------------------------------------------------- */
function MeronAbebeScreen({
  bride,
  groom,
  dateStr,
  venueStr,
  notes,
  photo,
  seconds,
  packageId = "standard"
}: {
  bride: string;
  groom: string;
  dateStr: string;
  venueStr: string;
  notes?: string;
  photo: string;
  seconds: number;
  packageId?: string;
}) {
  return (
    <div className="w-full aspect-[9/16] rounded-[30px] overflow-hidden relative text-white flex flex-col justify-between border-2 border-amber-400/80 shadow-2xl bg-black select-none">
      {/* Top 38%: Cinematic Close-Up Couple Portrait */}
      <div className="relative w-full h-[38%] overflow-hidden bg-black shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo}
          alt={`${bride} & ${groom}`}
          className="w-full h-full object-cover transition-opacity duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />

        {/* Top Sample Notice Bar */}
        <div className="absolute top-0 inset-x-0 text-[7px] text-center font-bold tracking-wider py-1 bg-black/70 text-amber-200/90 backdrop-blur-sm border-b border-white/10 uppercase z-10">
          Sample Preview • Designer Customizes For Your Wedding
        </div>

        {/* Phone Status Bar Top */}
        <div className="absolute top-6 inset-x-3 flex items-center justify-between text-[10px] font-semibold text-white/90 z-10">
          <span className="text-[7.5px] font-bold text-amber-300 font-mono tracking-wider bg-black/60 px-2 py-0.5 rounded-full border border-amber-400/30">
            {packageId === "basic" && "🏷️ BASIC • 1 EVENT"}
            {packageId === "standard" && "⭐ STANDARD • 2 EVENTS"}
            {packageId === "ultimate" && "👑 ULTIMATE VIP • 4 EVENTS"}
          </span>
          <div className="flex items-center gap-1.5 text-[9px]">
            <span>5G</span>
            <span>100%</span>
          </div>
        </div>
      </div>

      {/* Bottom 62%: Solid Black Luxury Paper with Gold Foil Serif Typography */}
      <div className="p-3 text-center flex-1 flex flex-col justify-between space-y-1 bg-black">
        {/* Monogram Crest (Standard & Ultimate Only) */}
        {packageId !== "basic" && (
          <div className="text-[8.5px] font-serif tracking-widest text-amber-400 font-bold">
            ✦ {bride[0] || "M"} &amp; {groom[0] || "A"} ✦
          </div>
        )}

        <div className="space-y-0.5">
          <h3 className="text-base font-serif font-black tracking-wider text-amber-300 uppercase">
            {bride.toUpperCase()} &amp; {groom.toUpperCase()}
          </h3>
          <p className="text-[8px] text-amber-200/90 font-serif tracking-widest uppercase">
            ARE GETTING MARRIED !
          </p>
          <p className="text-[8.5px] text-amber-400 font-bold font-mono">
            {dateStr || "DECEMBER 25TH 2026"}
          </p>
          <p className="text-[7.5px] text-amber-200 font-mono uppercase tracking-wide">
            {packageId === "basic" && "1 Event: Evening Reception at 06:00 PM"}
            {packageId === "standard" && "2 Events: Church Matrimony & Evening Reception"}
            {packageId === "ultimate" && "4 Events: Church • Grand Dinner • Melse • Kebele"}
          </p>
        </div>

        {/* Thin Gold Divider */}
        <div className="flex items-center justify-center gap-2">
          <div className="w-8 h-[1px] bg-amber-400/50" />
          <span className="text-amber-400 text-[8px]">✦</span>
          <div className="w-8 h-[1px] bg-amber-400/50" />
        </div>

        {/* Heartfelt Message with Live Notes next to DEAR FAMILIES AND FRIENDS */}
        <div className="space-y-0.5 px-1">
          <div className="text-[8px] font-extrabold uppercase tracking-wider text-amber-200 leading-tight">
            <span>DEAR FAMILIES AND FRIENDS, </span>
            {notes ? (
              <span className="font-normal normal-case italic text-amber-100 bg-amber-950/60 px-1.5 py-0.5 rounded border border-amber-400/30 block mt-0.5 text-[7.5px] line-clamp-2">
                “{notes}”
              </span>
            ) : (
              <span className="font-normal normal-case text-slate-300 block mt-0.5 text-[7.5px] line-clamp-2">
                Together with their families, {bride} &amp; {groom} joyfully invite you to celebrate their wedding day!
              </span>
            )}
          </div>
          <p className="text-[7.5px] text-slate-400 leading-tight truncate">
            Join us at {venueStr || "Kuriftu Lakefront & Amphitheater"}.
          </p>
        </div>

        {/* Live Countdown & Venue Link */}
        <div className="space-y-1 pt-0.5">
          <div className="flex items-center justify-center gap-1.5">
            <div className="text-[7.5px] font-mono text-amber-300 bg-amber-950/40 border border-amber-500/40 rounded-full py-0.5 px-2 font-bold">
              ⏳ 240D : 19H : 50M : {seconds.toString().padStart(2, "0")}S
            </div>
            {packageId !== "basic" && (
              <div className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-amber-950/60 border border-amber-500/30 text-[7px] text-amber-300 font-bold">
                <Volume2 className="w-2.5 h-2.5 animate-pulse text-amber-400" /> Music
              </div>
            )}
          </div>

          {/* QR Ticket for Ultimate */}
          {packageId === "ultimate" && (
            <div className="px-2 py-0.5 rounded-full bg-amber-400 text-black text-[7.5px] font-black uppercase tracking-wider shadow flex items-center justify-center gap-1 w-max mx-auto">
              <QrCode className="w-2.5 h-2.5" /> Live QR Entrance Pass Included
            </div>
          )}

          <div className="flex items-center justify-center gap-1 text-[7.5px] text-amber-400">
            <MapPin className="w-2.5 h-2.5 text-amber-400" />
            <span className="truncate max-w-[200px]">{venueStr || "Hilton International Hotel, Ethiopia"}</span>
          </div>
        </div>

        {/* RSVP Button */}
        <div className="w-full py-2 rounded-full bg-gradient-to-r from-amber-500 to-amber-400 text-black font-black text-xs shadow-md cursor-pointer">
          {packageId === "basic" && "Explore Invitation & RSVP (1 Event)"}
          {packageId === "standard" && "Explore Invitation & RSVP (2 Events)"}
          {packageId === "ultimate" && "RSVP & Get Unique QR Entrance Pass"}
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------------------------
   3. BRIGHT IVORY & LAKEFRONT GARDEN (Almaz & Yonas / Jossy & Betsi)
   Split Top Country Outdoor Photo + Bright Ivory Card (#FCFAF7) with Calligraphy & Ethiopian Flag
------------------------------------------------------- */
function AlmazYonasScreen({
  bride,
  groom,
  dateStr,
  venueStr,
  notes,
  photo,
  seconds,
  packageId = "standard"
}: {
  bride: string;
  groom: string;
  dateStr: string;
  venueStr: string;
  notes?: string;
  photo: string;
  seconds: number;
  packageId?: string;
}) {
  return (
    <div className="w-full aspect-[9/16] rounded-[30px] overflow-hidden relative text-slate-900 flex flex-col justify-between border-2 border-emerald-500/60 shadow-2xl bg-[#FCFAF7] select-none">
      {/* Top 38%: Outdoor Country Couple Portrait */}
      <div className="relative w-full h-[38%] overflow-hidden bg-stone-100 shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo}
          alt={`${bride} & ${groom}`}
          className="w-full h-full object-cover transition-opacity duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FCFAF7] via-transparent to-black/40" />

        {/* Top Sample Notice Bar */}
        <div className="absolute top-0 inset-x-0 text-[7px] text-center font-bold tracking-wider py-1 bg-black/60 text-white backdrop-blur-sm border-b border-white/10 uppercase z-10">
          Sample Preview • Designer Customizes For Your Wedding
        </div>

        {/* Phone Status Bar Top */}
        <div className="absolute top-6 inset-x-3 flex items-center justify-between text-[10px] font-semibold text-white z-10">
          <span className="text-[7.5px] font-bold text-emerald-900 font-mono tracking-wider bg-white/90 px-2 py-0.5 rounded-full border border-emerald-300 shadow-sm">
            {packageId === "basic" && "🏷️ BASIC • 1 EVENT"}
            {packageId === "standard" && "⭐ STANDARD • 2 EVENTS"}
            {packageId === "ultimate" && "👑 ULTIMATE VIP • 4 EVENTS"}
          </span>
          <div className="flex items-center gap-1.5 text-[9px] text-white">
            <span>5G</span>
            <span>100%</span>
          </div>
        </div>
      </div>

      {/* Bottom 62%: Clean Ivory Paper Card with Flowing Calligraphy */}
      <div className="p-3 text-center flex-1 flex flex-col justify-between space-y-1 bg-[#FCFAF7]">
        {/* Monogram Crest (Standard & Ultimate Only) */}
        {packageId !== "basic" && (
          <div className="text-[8px] font-serif text-emerald-800 font-bold tracking-widest uppercase">
            ✦ {bride[0] || "A"} &amp; {groom[0] || "Y"} ✦
          </div>
        )}

        <div className="space-y-0.5">
          <h3 className="text-2xl font-serif italic font-black text-slate-900">
            {bride} &amp; {groom}
          </h3>
          <p className="text-[8px] text-amber-700 font-extrabold tracking-widest uppercase">
            SAVE THE DATE
          </p>
          <p className="text-[9px] text-slate-800 font-extrabold font-sans uppercase">
            {dateStr || "OCTOBER 10, 2026"}
          </p>
          <p className="text-[7.5px] font-bold text-slate-700 font-mono uppercase tracking-wide">
            {packageId === "basic" && "1 Event: 06:00 PM Reception & Dinner"}
            {packageId === "standard" && "2 Events: 02:00 PM Ceremony + 06:00 PM Reception"}
            {packageId === "ultimate" && "4 Events: Church + Reception + Melse + Kebele"}
          </p>
        </div>

        {/* Message with Live Notes next to Dear families and friends */}
        <div className="space-y-0.5 px-2">
          <div className="text-[8px] font-bold text-slate-700 leading-tight">
            <span>Dear families and friends, </span>
            {notes ? (
              <span className="font-medium italic text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 block mt-0.5 text-[7.5px] line-clamp-2">
                “{notes}”
              </span>
            ) : (
              <span className="font-normal text-slate-600 block mt-0.5 text-[7.5px] line-clamp-2">
                Welcome to our destination wedding celebration. We are so excited to celebrate with you in {venueStr || "Addis Ababa"} at 6:00 PM.
              </span>
            )}
          </div>
          <p className="text-[7.5px] font-extrabold text-slate-800 pt-0.5 truncate">
            {venueStr || "East West Wedding Hall, Haile Grand"}
          </p>
        </div>

        {/* Live Countdown & Flag */}
        <div className="space-y-1">
          <div className="flex items-center justify-center gap-1.5">
            <div className="text-[7.5px] font-mono text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-full py-0.5 px-2 font-bold">
              ⏳ 164D : 14H : 22M : {seconds.toString().padStart(2, "0")}S
            </div>
            {packageId !== "basic" && (
              <div className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[7px] font-bold border border-emerald-200">
                <Volume2 className="w-2.5 h-2.5 animate-pulse text-[#00A88F]" /> Music Active
              </div>
            )}
          </div>

          {/* QR Ticket for Ultimate */}
          {packageId === "ultimate" && (
            <div className="px-2 py-0.5 rounded-full bg-[#00A88F] text-white text-[7.5px] font-extrabold uppercase tracking-wider shadow flex items-center justify-center gap-1 w-max mx-auto">
              <QrCode className="w-2.5 h-2.5" /> VIP QR Entrance Pass Included
            </div>
          )}

          <div className="flex items-center justify-center gap-1 text-[7.5px] text-slate-600 font-medium">
            <span>🇪🇹 Addis Ababa, Ethiopia</span>
          </div>
        </div>

        <div className="w-full py-2 rounded-full bg-[#4A1D2F] hover:bg-[#3D1726] text-white font-extrabold text-xs shadow-md cursor-pointer transition-colors">
          {packageId === "basic" && "Explore Invitation & RSVP (1 Event)"}
          {packageId === "standard" && "Explore Invitation & RSVP (2 Events)"}
          {packageId === "ultimate" && "RSVP & Get Unique QR Entrance Pass"}
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------------------------
   4. HIGH-FASHION MONOCHROME EDITORIAL (Hana & Yosef)
   Vogue-Style Cover + Issue N° 07 + Modern Monospace Countdown + Architectural Button
------------------------------------------------------- */
function HanaYosefScreen({
  bride,
  groom,
  dateStr,
  venueStr,
  notes,
  photo,
  seconds,
  packageId = "standard"
}: {
  bride: string;
  groom: string;
  dateStr: string;
  venueStr: string;
  notes?: string;
  photo: string;
  seconds: number;
  packageId?: string;
}) {
  return (
    <div className="w-full aspect-[9/16] rounded-[30px] overflow-hidden relative text-white flex flex-col justify-between border-2 border-zinc-400/80 shadow-2xl bg-zinc-950 font-sans select-none">
      {/* Top 38%: Architectural High-Fashion Couple Portrait */}
      <div className="relative w-full h-[38%] overflow-hidden bg-black shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo}
          alt={`${bride} & ${groom}`}
          className="w-full h-full object-cover transition-opacity duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-black/60" />

        {/* Top Sample Notice Bar */}
        <div className="absolute top-0 inset-x-0 text-[7px] text-center font-bold tracking-wider py-1 bg-black text-zinc-400 border-b border-zinc-800 uppercase font-mono z-10">
          Sample Preview • Designer Customizes For Your Wedding
        </div>

        <div className="absolute top-6 inset-x-3 flex items-center justify-between text-[7.5px] font-mono uppercase text-zinc-300 z-10">
          <span>ISSUE N° 07</span>
          <span className="font-bold text-white bg-zinc-900 px-1.5 py-0.5 rounded border border-zinc-700">
            {packageId === "basic" && "BASIC • 1 EVENT"}
            {packageId === "standard" && "STANDARD • 2 EVENTS"}
            {packageId === "ultimate" && "VIP • 4 EVENTS"}
          </span>
          <span>2026</span>
        </div>
      </div>

      {/* Bottom 62%: High Fashion Editorial Layout */}
      <div className="p-3 text-center flex-1 flex flex-col justify-between space-y-1 bg-zinc-950">
        {/* Monogram Crest (Standard & Ultimate Only) */}
        {packageId !== "basic" && (
          <div className="text-[8px] font-mono tracking-widest text-zinc-400">
            [{bride[0] || "H"} + {groom[0] || "Y"}]
          </div>
        )}

        <div className="space-y-0.5">
          <h3 className="text-xl font-black tracking-widest text-white uppercase font-sans">
            {bride.toUpperCase()} &amp; {groom.toUpperCase()}
          </h3>
          <p className="text-[8px] font-mono tracking-widest text-zinc-400 uppercase">
            {dateStr || "NOVEMBER 20, 2026 • 05:30 PM"}
          </p>
          <p className="text-[7.5px] font-mono text-zinc-300 uppercase">
            {packageId === "basic" && "1 Event: 05:30 PM Grand Ballroom"}
            {packageId === "standard" && "2 Events: 02:00 PM Matrimony • 05:30 PM Celebration"}
            {packageId === "ultimate" && "4 Events: Matrimony • Celebration • Melse • Brunch"}
          </p>
        </div>

        {/* Architectural Divider */}
        <div className="w-12 h-[1px] bg-white/40 mx-auto" />

        {/* Message with Live Notes next to DEAR FAMILIES AND FRIENDS */}
        <div className="space-y-0.5 px-2 text-[8px] leading-tight">
          <div className="font-bold text-zinc-200">
            <span>DEAR FAMILIES AND FRIENDS, </span>
            {notes ? (
              <span className="font-normal italic text-zinc-100 bg-zinc-900 px-1.5 py-0.5 rounded border border-zinc-700 block mt-0.5 text-[7.5px] line-clamp-2">
                “{notes}”
              </span>
            ) : (
              <span className="font-normal text-zinc-400 block mt-0.5 text-[7.5px] line-clamp-2">
                Request the honor of your presence at their modern wedding celebration.
              </span>
            )}
          </div>
          <p className="font-bold text-white truncate max-w-[220px] mx-auto text-[7.5px]">
            {venueStr || "Skylight Hotel Sky Lounge & Ballroom"}
          </p>
        </div>

        {/* Live Monospace Countdown */}
        <div className="space-y-1">
          <div className="flex items-center justify-center gap-1.5">
            <div className="text-[7.5px] font-mono text-white bg-black border border-zinc-800 rounded py-0.5 px-2 font-bold tracking-widest">
              205D : 11H : 40M : <span className="text-[#00A88F]">{seconds.toString().padStart(2, "0")}S</span>
            </div>
            {packageId !== "basic" && (
              <div className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-[7px] text-zinc-300 font-mono">
                <Volume2 className="w-2.5 h-2.5 text-[#00A88F] animate-pulse" /> MUSIC
              </div>
            )}
          </div>

          {/* QR Ticket for Ultimate */}
          {packageId === "ultimate" && (
            <div className="px-2 py-0.5 bg-zinc-900 border border-zinc-700 text-white text-[7.5px] font-mono uppercase tracking-wider flex items-center justify-center gap-1 w-max mx-auto">
              <QrCode className="w-2.5 h-2.5 text-[#00A88F]" /> VIP QR Entrance Pass
            </div>
          )}

          <div className="text-[7px] font-mono text-zinc-500">
            hana-and-yosef.tiri-events.com
          </div>
        </div>

        {/* Solid White Editorial Button */}
        <div className="w-full py-2 rounded-none bg-white hover:bg-zinc-200 text-black font-black text-xs tracking-wider uppercase shadow-xl cursor-pointer transition-colors">
          {packageId === "basic" && "GET PASS (1 EVENT) →"}
          {packageId === "standard" && "GET PASS (2 EVENTS) →"}
          {packageId === "ultimate" && "GET VIP QR ENTRANCE TICKET →"}
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------------------------
   MAIN EXPORT: Dynamic Phone Mockup Screen
------------------------------------------------------- */
export default function LiveInvitationMockupScreen({
  themeId,
  packageId = "standard",
  brideName,
  groomName,
  weddingDate,
  city,
  notes,
  customPhoto,
  seconds = 48
}: LivePhoneMockupProps) {
  // Normalize names
  const bride = brideName?.trim() || "";
  const groom = groomName?.trim() || "";

  // Fallback defaults per theme
  if (themeId === "midnight-starry") {
    const photo = customPhoto || "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=600";
    return (
      <MeronAbebeScreen
        bride={bride || "Meron"}
        groom={groom || "Abebe"}
        dateStr={weddingDate || "Dec 25, 2026"}
        venueStr={city || "Kuriftu Lakefront & Amphitheater"}
        notes={notes}
        photo={photo}
        seconds={seconds}
        packageId={packageId}
      />
    );
  }

  if (themeId === "boho-botanical") {
    const photo = customPhoto || "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=600";
    return (
      <AlmazYonasScreen
        bride={bride || "Almaz"}
        groom={groom || "Yonas"}
        dateStr={weddingDate || "Oct 10, 2026"}
        venueStr={city || "Haile Grand Lakefront Gardens"}
        notes={notes}
        photo={photo}
        seconds={seconds}
        packageId={packageId}
      />
    );
  }

  if (themeId === "modern-minimal") {
    const photo = customPhoto || "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=600";
    return (
      <HanaYosefScreen
        bride={bride || "Hana"}
        groom={groom || "Yosef"}
        dateStr={weddingDate || "Nov 20, 2026"}
        venueStr={city || "Skylight Hotel Sky Lounge"}
        notes={notes}
        photo={photo}
        seconds={seconds}
        packageId={packageId}
      />
    );
  }

  // Default: royal-gold
  const photo = customPhoto || "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600";
  return (
    <SalomeDawitScreen
      bride={bride || "Salome"}
      groom={groom || "Dawit"}
      dateStr={weddingDate || "Sept 18, 2026"}
      venueStr={city || "Sheraton Addis Grand Ballroom"}
      notes={notes}
      photo={photo}
      seconds={seconds}
      packageId={packageId}
    />
  );
}
