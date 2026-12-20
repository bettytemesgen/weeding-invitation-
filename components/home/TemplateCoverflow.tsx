
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { ArrowUpRight, MapPin, Heart, Timer, QrCode, Navigation } from "lucide-react";

type Look = "photo" | "split-dark" | "split-ivory" | "editorial";

interface FeaturedWork {
  id: string;
  demoSlug: string;
  coupleAmharic: string;
  first: string;
  second: string;
  style: string;
  plan: string;
  blurb: string;
  venue: string;
  dateLabel: string;
  dateISO: string;
  time: string;
  slug: string;
  thumbnail: string;
  look: Look;
}

// Dates are in the future so the countdown is always real.
const WORKS: FeaturedWork[] = [
  {
    id: "royal-gold", demoSlug: "demo-basic", coupleAmharic: "ሰሎሜ እና ዳዊት",
    first: "Salome", second: "Dawit", style: "Cinematic full-photo",
    plan: "Basic · 12,000 ETB",
    blurb: "Full-bleed portrait cover, one event with map, 5 photos, love story and online RSVP.",
    venue: "Sheraton Addis Grand Ballroom", dateLabel: "18 Sept 2027", dateISO: "2027-09-18T17:00:00",
    time: "5:00 PM", slug: "salome-and-dawit",
    thumbnail: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800",
    look: "photo",
  },
  {
    id: "midnight-starry", demoSlug: "demo-midnight-starry", coupleAmharic: "ሜሮን እና አበበ",
    first: "Meron", second: "Abebe", style: "Black and gold night",
    plan: "Luxury",
    blurb: "Obsidian paper, gold serif lettering, a note to family and friends, and a venue link.",
    venue: "Kuriftu Lakefront Amphitheater", dateLabel: "25 Dec 2027", dateISO: "2027-12-25T16:00:00",
    time: "4:00 PM", slug: "meron-and-abebe",
    thumbnail: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=800",
    look: "split-dark",
  },
  {
    id: "boho-botanical", demoSlug: "demo-boho-botanical", coupleAmharic: "ሲሳይ እና ርብቃ",
    first: "Sisay", second: "Rebika", style: "The Narcissus letter",
    plan: "Standard · 16,000 ETB",
    blurb: "Warm ivory and champagne gold, envelope opener, two events, music and entrance QR passes.",
    venue: "Hilton International & Skylight Pavilion", dateLabel: "22 Jan 2027", dateISO: "2027-01-22T11:00:00",
    time: "11:00 AM", slug: "sisay-and-rebika",
    thumbnail: "/weeding.jpg", look: "split-ivory",
  },
  {
    id: "modern-minimal", demoSlug: "demo-modern-minimal", coupleAmharic: "ሀና እና ዮሴፍ",
    first: "Hana", second: "Yosef", style: "Monochrome editorial",
    plan: "Editorial",
    blurb: "Magazine-cover typography, sharp grids and a clean city-chic feel.",
    venue: "Skylight Hotel Sky Lounge", dateLabel: "20 Nov 2027", dateISO: "2027-11-20T17:30:00",
    time: "5:30 PM", slug: "hana-and-yosef",
    thumbnail: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800",
    look: "editorial",
  },
];

function useCountdown(iso: string) {
  const calc = () => {
    const d = Math.max(0, new Date(iso).getTime() - Date.now());
    return {
      d: Math.floor(d / 864e5),
      h: Math.floor((d / 36e5) % 24),
      m: Math.floor((d / 6e4) % 60),
      s: Math.floor((d / 1e3) % 60),
    };
  };
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    setT(calc());
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [iso]);
  return t;
}

const pad = (n: number) => String(n).padStart(2, "0");

/* One data-driven phone screen — four looks, correct names every time. */
function PhoneScreen({ w }: { w: FeaturedWork }) {
  const t = useCountdown(w.dateISO);
  const count = `${t.d}d ${pad(t.h)}h ${pad(t.m)}m ${pad(t.s)}s`;
  const url = `${w.slug}.tiri-events.com`;

  if (w.look === "photo") {
    return (
      <div className="relative h-full w-full bg-black text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={w.thumbnail} alt={`${w.first} and ${w.second}`} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/90" />
        <div className="absolute inset-x-0 bottom-0 space-y-2 p-5 text-center">
          <p className="font-cormorant-garamond text-xs italic text-amber-100/90">{w.coupleAmharic}</p>
          <h3 className="font-italiana text-4xl leading-[1.05] drop-shadow-lg">
            {w.first}<span className="block text-xl text-amber-200">&amp;</span>{w.second}
          </h3>
          <p className="text-[10px] tracking-widest text-white/90">{w.dateLabel} · {w.time}</p>
          <p className="font-mono text-[10px] text-amber-200">{count}</p>
          <div className="mx-auto w-max rounded-full border border-white/20 bg-black/50 px-3 py-0.5 font-mono text-[8px] text-stone-300">{url}</div>
          <div className="flex items-center justify-center gap-1.5 rounded-full bg-[#C9A24B] py-2.5 text-[11px] font-semibold text-black">
            <Heart className="h-3.5 w-3.5 fill-black" /> RSVP and get your pass
          </div>
        </div>
      </div>
    );
  }

  if (w.look === "editorial") {
    return (
      <div className="flex h-full w-full flex-col bg-zinc-950 text-white">
        <div className="relative h-[46%] shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={w.thumbnail} alt="" className="h-full w-full object-cover grayscale" />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent" />
          <p className="absolute inset-x-4 top-4 flex justify-between font-mono text-[8px] text-zinc-300"><span>Issue 07</span><span>The Wedding Issue</span></p>
        </div>
        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <h3 className="font-italiana text-[2.6rem] leading-[0.95] tracking-tight">{w.first}<br />&amp; {w.second}</h3>
            <p className="mt-2 text-[10px] text-zinc-400">{w.dateLabel} · {w.time}</p>
            <p className="text-[10px] text-zinc-500">{w.venue}</p>
          </div>
          <div className="space-y-2">
            <p className="font-mono text-[11px] text-white">{count}</p>
            <div className="bg-white py-2.5 text-center text-[11px] font-semibold tracking-wide text-black">Get your entrance pass</div>
          </div>
        </div>
      </div>
    );
  }

  const dark = w.look === "split-dark";
  return (
    <div className={`flex h-full w-full flex-col ${dark ? "bg-[#141512] text-amber-100" : "bg-[#F6F0E4] text-[#2A2A22]"}`}>
      <div className="relative h-[40%] shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={w.thumbnail} alt="" className="h-full w-full object-cover" />
        <div className={`absolute inset-0 bg-gradient-to-t ${dark ? "from-[#141512]" : "from-[#F6F0E4]"} to-transparent`} />
      </div>
      <div className="flex flex-1 flex-col items-center justify-between p-5 text-center">
        <div>
          <h3 className="font-italiana text-3xl leading-tight">{w.first} &amp; {w.second}</h3>
          <p className="mt-1 text-[10px] font-semibold text-[#B8923A]">{w.dateLabel}</p>
          <p className={`mt-2 text-[10px] leading-snug ${dark ? "text-stone-400" : "text-[#5F6150]"}`}>
            Together with their families, {w.first} and {w.second} invite you to celebrate their wedding.
          </p>
        </div>
        <div className="w-full space-y-2">
          <p className="flex items-center justify-center gap-1 text-[10px]"><MapPin className="h-3 w-3 text-[#B8923A]" />{w.venue}</p>
          <p className="font-mono text-[10px] text-[#B8923A]">{count}</p>
          <div className="rounded-full bg-[#C9A24B] py-2.5 text-[11px] font-semibold text-black">Open invitation and RSVP</div>
        </div>
      </div>
    </div>
  );
}

const CHIPS = [
  { icon: Timer, label: "Live countdown", pos: "left-0 top-[14%] sm:-left-6", delay: "0s" },
  { icon: QrCode, label: "Entrance QR pass", pos: "right-0 top-[44%] sm:-right-8", delay: "1.4s" },
  { icon: Navigation, label: "Map and directions", pos: "left-2 bottom-[10%] sm:-left-4", delay: "2.8s" },
];

const PATTERN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48'%3E%3Cpath d='M24 6l18 18-18 18L6 24z' fill='none' stroke='%23C9A24B' stroke-opacity='.09'/%3E%3C/svg%3E\")";

export default function TemplateCoverflow() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const w = WORKS[active];

  // Auto-advance every 7s; any change restarts the timer, hover pauses it
  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % WORKS.length), 7000);
    return () => clearTimeout(id);
  }, [active, paused]);

  return (
    <section
      id="templates"
      className="relative overflow-hidden bg-[#0D0F0B] px-4 py-24 text-[#F3EBDD] sm:px-6 lg:px-10"
      style={{ backgroundImage: PATTERN }}
    >
      <style>{`
        @keyframes tcFloat { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-12px) } }
        @keyframes tcFade { from { opacity: 0; transform: translateY(18px) scale(.97) } to { opacity: 1; transform: none } }
        @keyframes tcRise { from { opacity: 0; transform: translateY(40px) } to { opacity: 1; transform: none } }
        @keyframes tcBar { from { transform: scaleX(0) } to { transform: scaleX(1) } }
        @keyframes tcPulse { 0%,100% { opacity: .5 } 50% { opacity: 1 } }
        @keyframes tcSpin { to { transform: rotate(360deg) } }
        @keyframes tcTwinkle { 0%,100% { opacity: .15; transform: scale(.6) rotate(0) } 50% { opacity: 1; transform: scale(1.15) rotate(45deg) } }
        @keyframes tcBob { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-5px) } }
        .tc-float { animation: tcFloat 6s ease-in-out infinite }
        .tc-fade { animation: tcFade .8s cubic-bezier(.22,1,.36,1) both }
        .tc-rise { animation: tcRise .9s cubic-bezier(.22,1,.36,1) both }
        .tc-bar { animation: tcBar 7s linear forwards }
        .tc-pulse { animation: tcPulse 5s ease-in-out infinite }
        .tc-spin { animation: tcSpin 4s linear infinite }
        .tc-twinkle { animation: tcTwinkle 2.4s ease-in-out infinite }
        .tc-bob { animation: tcBob 3.5s ease-in-out infinite }
        @media (prefers-reduced-motion: reduce) { .tc-float, .tc-fade, .tc-rise, .tc-bar, .tc-pulse, .tc-spin, .tc-twinkle, .tc-bob { animation: none } }
      `}</style>

      <div aria-hidden className="tc-pulse pointer-events-none absolute right-[8%] top-1/2 h-[600px] w-[600px] -translate-y-1/2 rounded-full bg-[#C9A24B]/15 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">
        <ScrollReveal direction="down" delay={100}>
          <header className="mx-auto max-w-2xl text-center">
            <p className="font-cormorant-garamond text-xl italic text-[#C9A24B]">የሰራናቸው ጥሪዎች</p>
            <h2 className="mt-2 font-italiana text-4xl leading-tight sm:text-5xl">Invitations our couples sent</h2>
            <p className="mt-3 font-cormorant-garamond text-lg italic text-stone-400">Choose a couple to see their invitation on the phone.</p>
          </header>
        </ScrollReveal>

        <div
          className="mt-14 grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => { setPaused(false); setTilt({ x: 0, y: 0 }); }}
        >
          {/* ===== Arch-photo cards ===== */}
          <ScrollReveal direction="left" delay={200}>
            <div>
              <div role="tablist" aria-label="Invitation designs" className="grid grid-cols-2 gap-x-4 gap-y-10 pt-6 sm:grid-cols-4 sm:gap-x-3">
                {WORKS.map((x, i) => {
                  const on = i === active;
                  return (
                    <button
                      key={x.id}
                      type="button"
                      role="tab"
                      aria-selected={on}
                      onClick={() => setActive(i)}
                      className={`tc-rise group relative flex flex-col items-center text-center outline-none transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${on ? "-translate-y-4" : i % 2 ? "translate-y-3 hover:-translate-y-1" : "hover:-translate-y-2"
                        }`}
                      style={{ animationDelay: `${300 + i * 120}ms` }}
                    >
                      {/* Twinkling sparkles above the selected arch */}
                      {on && (
                        <>
                          <span aria-hidden className="tc-twinkle absolute -top-5 left-1/2 text-sm text-[#F2D680]">✦</span>
                          <span aria-hidden className="tc-twinkle absolute -top-2 left-[14%] text-[10px] text-[#C9A24B]" style={{ animationDelay: ".8s" }}>✦</span>
                          <span aria-hidden className="tc-twinkle absolute -top-1 right-[14%] text-[10px] text-[#C9A24B]" style={{ animationDelay: "1.5s" }}>✦</span>
                        </>
                      )}

                      {/* Arch window with a gold light that circles the frame when selected */}
                      <span
                        className={`relative block aspect-[3/4] w-full overflow-hidden rounded-t-[999px] rounded-b-2xl p-[2px] transition-all duration-500 group-focus-visible:ring-2 group-focus-visible:ring-[#C9A24B] ${on
                          ? "bg-[#C9A24B]/40 shadow-[0_25px_60px_-12px_rgba(201,162,75,0.65)]"
                          : "bg-white/15 group-hover:bg-[#C9A24B]/60"
                          }`}
                      >
                        {on && (
                          <span aria-hidden className="absolute inset-0 flex items-center justify-center">
                            <span
                              className="tc-spin h-[240%] w-[240%] flex-none"
                              style={{ background: "conic-gradient(from 0deg, transparent 0 55%, #F2D680 80%, #fff6d6 88%, transparent 100%)" }}
                            />
                          </span>
                        )}
                        <span className="relative block h-full w-full overflow-hidden rounded-t-[999px] rounded-b-[14px] bg-black">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={x.thumbnail}
                            alt=""
                            className={`h-full w-full object-cover transition-all duration-700 ${on ? "scale-105 grayscale-0" : "scale-100 grayscale-[55%] brightness-75 group-hover:grayscale-0 group-hover:brightness-100"
                              }`}
                          />
                          <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                          <span
                            className={`absolute bottom-2 left-1/2 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full bg-[#C9A24B] text-black shadow-lg transition-all duration-500 ${on ? "tc-bob scale-100 opacity-100" : "scale-0 opacity-0"
                              }`}
                          >
                            <Heart className="h-3.5 w-3.5 fill-black" />
                          </span>
                        </span>
                      </span>

                      <span className={`mt-3 block font-italiana text-lg leading-tight transition-colors duration-500 sm:text-xl ${on ? "text-[#F2D680]" : "text-stone-300"}`}>
                        {x.first}
                        <span className="block text-sm text-[#C9A24B]">&amp;</span>
                        {x.second}
                      </span>
                      <span className="mt-1 block text-[11px] text-stone-500">{x.dateLabel}</span>
                      {/* Gold underline grows under the selected couple */}
                      <span aria-hidden className={`mt-2 block h-px bg-gradient-to-r from-transparent via-[#C9A24B] to-transparent transition-all duration-700 ${on ? "w-16 opacity-100" : "w-0 opacity-0"}`} />
                    </button>
                  );
                })}
              </div>

              {/* Timer line to the next design */}
              <div className="mx-auto mt-8 h-px w-full overflow-hidden bg-white/10">
                <span
                  key={`${active}-${paused}`}
                  className={`block h-full origin-left bg-gradient-to-r from-[#C9A24B] to-[#F2D680] ${paused ? "scale-x-100" : "tc-bar"}`}
                />
              </div>

              {/* Details for the selected couple */}
              <div key={w.id} className="tc-fade mt-8 space-y-3 text-center sm:text-left">
                <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
                  <span className="rounded-full border border-[#C9A24B]/50 bg-[#C9A24B]/10 px-3.5 py-1 text-xs font-semibold text-[#E3C673]">{w.plan}</span>
                  <span className="text-xs text-stone-400">{w.style}</span>
                </div>
                <h3 className="font-italiana text-4xl leading-tight sm:text-5xl">
                  {w.first} <span className="text-[#C9A24B]">&amp;</span> {w.second}
                </h3>
                <p className="font-cormorant-garamond text-xl italic text-[#E3C673]">{w.coupleAmharic}</p>
                <p className="max-w-md font-cormorant-garamond text-lg italic leading-snug text-stone-300">{w.blurb}</p>
                <p className="flex items-center justify-center gap-1.5 text-xs text-stone-400 sm:justify-start">
                  <MapPin className="h-3.5 w-3.5 text-[#C9A24B]" /> {w.venue} · {w.dateLabel}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-3 sm:justify-start">
                  <Link
                    href={`/invitation/${w.demoSlug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#C9A24B] px-7 py-3.5 text-sm font-semibold text-black shadow-lg shadow-[#C9A24B]/30 transition hover:scale-105 hover:bg-[#E3C673]"
                  >
                    Open live page <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/create"
                    className="inline-flex items-center rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold transition hover:border-[#C9A24B] hover:text-[#E3C673]"
                  >
                    Create your invitation
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* ===== Phone that tilts toward the cursor (unchanged) ===== */}
          <ScrollReveal direction="right" delay={300}>
            <div
              className="relative mx-auto w-[280px] sm:w-[300px]"
              style={{ perspective: "1200px" }}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                setTilt({
                  x: ((e.clientY - r.top) / r.height - 0.5) * -14,
                  y: ((e.clientX - r.left) / r.width - 0.5) * 18,
                });
              }}
            >
              <div aria-hidden className="absolute -inset-10 rounded-full bg-[#C9A24B]/20 blur-[80px]" />

              <div className="tc-float">
                <div
                  key={w.id}
                  className="tc-fade relative rounded-[46px] border border-[#C9A24B]/60 bg-[#1A1C16] p-2.5 shadow-[0_40px_100px_-20px_rgba(201,162,75,0.5)] transition-transform duration-200 ease-out"
                  style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`, transformStyle: "preserve-3d" }}
                >
                  <div className="absolute left-1/2 top-4 z-20 h-5 w-20 -translate-x-1/2 rounded-full bg-black" />
                  <div className="aspect-[9/19] overflow-hidden rounded-[36px] bg-black">
                    <PhoneScreen w={w} />
                  </div>
                </div>
              </div>

              {CHIPS.map((c) => (
                <div key={c.label} className={`absolute ${c.pos} hidden sm:block`}>
                  <div
                    className="tc-float flex items-center gap-2 rounded-full border border-[#C9A24B]/50 bg-black/70 px-3.5 py-2 text-xs font-semibold text-[#E3C673] shadow-xl backdrop-blur-md"
                    style={{ animationDelay: c.delay }}
                  >
                    <c.icon className="h-4 w-4" /> {c.label}
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}