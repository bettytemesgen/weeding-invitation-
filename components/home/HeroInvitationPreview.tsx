"use client";

import { useState, useEffect } from "react";
import { Sparkles, Heart, QrCode, Music, MapPin, Check, Volume2, Calendar, Clock } from "lucide-react";

export default function HeroInvitationPreview() {
  const [seconds, setSeconds] = useState(48);
  const [isPlayingMusic, setIsPlayingMusic] = useState(true);

  // Live countdown ticker
  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => (prev > 0 ? prev - 1 : 59));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full max-w-[320px] sm:max-w-[350px] mx-auto">
      {/* Ambient background glow behind phone */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-[#00A88F]/30 via-teal-400/20 to-amber-300/20 rounded-[50px] blur-2xl opacity-70 pointer-events-none" />

      {/* Floating Micro-Badge Top: Live RSVP (Optimized for Mobile, safely positioned) */}
      <div className="absolute -top-3 left-2 sm:-left-4 z-20 bg-white/95 backdrop-blur-md px-3 py-2 rounded-2xl border border-slate-100 shadow-xl flex items-center gap-2.5 animate-bounce-slow">
        <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-xs shrink-0">
          <Check className="w-4 h-4 stroke-[3]" />
        </div>
        <div>
          <span className="block text-[11px] font-extrabold text-slate-900 leading-tight">Live RSVP</span>
          <span className="text-[10px] text-slate-500 font-semibold">142 Guests Confirmed</span>
        </div>
      </div>

      {/* Floating Micro-Badge Bottom: Door QR Pass */}
      <div className="absolute -bottom-3 right-2 sm:-right-4 z-20 bg-slate-900/95 text-white backdrop-blur-md px-3.5 py-2 rounded-2xl border border-slate-800 shadow-2xl flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-full bg-[#00A88F] text-white flex items-center justify-center shrink-0">
          <QrCode className="w-3.5 h-3.5" />
        </div>
        <div>
          <span className="block text-[11px] font-extrabold text-amber-300 leading-tight">QR Door Pass</span>
          <span className="text-[10px] text-slate-300 font-semibold">Instant Usher Scan</span>
        </div>
      </div>

      {/* Realistic Smartphone Mockup Bezel */}
      <div className="w-full bg-slate-950 rounded-[46px] p-3 border-4 border-slate-800 shadow-2xl relative transition-transform duration-500 hover:scale-[1.01]">
        {/* Top Speaker Notch */}
        <div className="w-24 h-4 bg-slate-800 rounded-full mx-auto mb-2.5 flex items-center justify-center gap-2 shadow-inner">
          <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
          <div className="w-8 h-1 rounded-full bg-slate-700" />
        </div>

        {/* Smartphone Screen Content: Luxury Ethiopian Wedding Invitation */}
        <div className="rounded-[36px] overflow-hidden bg-gradient-to-b from-[#0F172A] via-[#0A101D] to-[#040812] text-white p-4 sm:p-5 relative border border-slate-800/80 shadow-inner flex flex-col justify-between space-y-4">
          
          {/* Background Photo with Soft Lighting Overlay */}
          <div className="absolute inset-0 z-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800"
              alt="Salome & Dawit Wedding"
              className="w-full h-full object-cover opacity-25 filter brightness-75 scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A101D] via-[#0A101D]/80 to-transparent" />
          </div>

          {/* Top Bar: Brand + Audio Toggle */}
          <div className="relative z-10 flex items-center justify-between text-[10px] font-bold text-slate-300 border-b border-white/10 pb-2">
            <span className="flex items-center gap-1.5 text-amber-300 font-serif uppercase tracking-wider">
              <Sparkles className="w-3 h-3 text-amber-300" /> ጥሪ • Digital Invitation
            </span>
            <button
              type="button"
              onClick={() => setIsPlayingMusic(!isPlayingMusic)}
              className="px-2 py-0.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-[9px] flex items-center gap-1 transition-colors"
            >
              <Volume2 className="w-2.5 h-2.5 text-[#00A88F]" />
              <span>{isPlayingMusic ? "Music ON" : "Muted"}</span>
            </button>
          </div>

          {/* Monogram Crest + Couple Names */}
          <div className="relative z-10 text-center space-y-2 py-1">
            {/* Golden Monogram Crest */}
            <div className="w-12 h-12 rounded-full border-2 border-amber-300/80 bg-gradient-to-b from-amber-400/20 to-transparent mx-auto flex items-center justify-center text-amber-300 font-serif font-extrabold text-sm shadow-md">
              S &amp; D
            </div>

            <div className="space-y-0.5">
              <span className="text-[11px] text-[#00A88F] font-bold tracking-wider block">
                ሰሎሜ እና ዳዊት
              </span>
              <h3 className="text-xl sm:text-2xl font-serif font-extrabold text-amber-200 tracking-tight leading-tight">
                Salome &amp; Dawit
              </h3>
              <p className="text-[10px] text-slate-300 italic max-w-[220px] mx-auto">
                &ldquo;Request the honor of your presence as we celebrate our holy union.&rdquo;
              </p>
            </div>
          </div>

          {/* Date & Location Pill Card */}
          <div className="relative z-10 p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 space-y-1.5 text-center shadow-lg">
            <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-white">
              <Calendar className="w-3.5 h-3.5 text-amber-300" />
              <span>Saturday, Sept 18, 2026</span>
            </div>
            <div className="flex items-center justify-center gap-1 text-[10px] text-slate-300 font-medium">
              <MapPin className="w-3 h-3 text-[#00A88F]" />
              <span>Kuriftu Resort &amp; Spa, Bishoftu</span>
            </div>
          </div>

          {/* Live Countdown Timer */}
          <div className="relative z-10 bg-slate-900/80 rounded-xl p-2 border border-slate-700/60 text-center">
            <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider block mb-1">
              Wedding Countdown
            </span>
            <div className="grid grid-cols-4 gap-1 text-center font-mono">
              <div className="bg-slate-800/80 rounded py-1 px-0.5">
                <span className="block text-xs font-bold text-amber-300">48</span>
                <span className="text-[8px] text-slate-400">Days</span>
              </div>
              <div className="bg-slate-800/80 rounded py-1 px-0.5">
                <span className="block text-xs font-bold text-amber-300">12</span>
                <span className="text-[8px] text-slate-400">Hours</span>
              </div>
              <div className="bg-slate-800/80 rounded py-1 px-0.5">
                <span className="block text-xs font-bold text-amber-300">36</span>
                <span className="text-[8px] text-slate-400">Mins</span>
              </div>
              <div className="bg-slate-800/80 rounded py-1 px-0.5">
                <span className="block text-xs font-bold text-[#00A88F]">{seconds}</span>
                <span className="text-[8px] text-slate-400">Secs</span>
              </div>
            </div>
          </div>

          {/* Background Music Ticker */}
          <div className="relative z-10 flex items-center justify-between text-[10px] text-slate-300 bg-white/5 rounded-xl px-2.5 py-1.5 border border-white/10">
            <div className="flex items-center gap-1.5 overflow-hidden">
              <Music className={`w-3 h-3 text-[#00A88F] shrink-0 ${isPlayingMusic ? "animate-pulse" : ""}`} />
              <span className="truncate font-medium">Teddy Afro - Mar Eske Tuwaf</span>
            </div>
            <span className="text-[9px] text-[#00A88F] font-bold shrink-0">Playing 🎵</span>
          </div>

          {/* Golden Wax Seal Opening Action */}
          <div className="relative z-10 pt-1">
            <div className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-slate-950 font-extrabold text-xs shadow-lg shadow-amber-500/20 flex items-center justify-center gap-1.5 cursor-pointer hover:scale-[1.02] transition-transform">
              <Heart className="w-3.5 h-3.5 fill-slate-950 text-slate-950" />
              <span>Tap to Open Invitation Envelope</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
