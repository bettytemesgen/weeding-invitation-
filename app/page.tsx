"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroTypingText from "@/components/home/HeroTypingText";
import TemplateCoverflow from "@/components/home/TemplateCoverflow";
import RoadmapStepSlider from "@/components/home/RoadmapStepSlider";
import PricingSection from "@/components/home/PricingSection";
import ScrollReveal from "@/components/ui/ScrollReveal";
import {
  Sparkles, QrCode, ArrowRight, ShieldCheck, Gift, Camera, Music, MapPin,
  Phone, Mail, Send, MessageCircle, Heart, Check, Download,
} from "lucide-react";

const PATTERN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56'%3E%3Cpath d='M28 7l21 21-21 21L7 28z' fill='none' stroke='%23B49A4E' stroke-opacity='.13'/%3E%3C/svg%3E\")";

const PILLS = [
  { icon: ShieldCheck, label: "No login needed" },
  { icon: QrCode, label: "QR entrance pass" },
  { icon: Music, label: "Background music" },
  { icon: Download, label: "HD card export" },
];

const RIBBON = [
  "Live RSVP", "ሰርግ ጥሪ", "QR entrance pass", "Background music", "ቴሌብር እና CBE ስጦታ",
  "Google Maps directions", "English and አማርኛ", "Guest wishbook",
];

const SERVICES = [
  {
    icon: QrCode,
    title: "Guest check-in",
    am: "የእንግዳ መግቢያ",
    text: "Every guest gets a QR pass. Scan it at the door and watch arrivals update in real time.",
    cta: "Try the door scanner",
    href: "/invitation/cmuy2c9fm0000ucqg4b0arzxc/scanner",
  },
  {
    icon: Camera,
    title: "Share memories",
    am: "ትዝታ",
    text: "A wishbook wall and photo sharing, so guests can leave notes and pictures for the newlyweds.",
    cta: "See a sample wishbook",
    href: "/invitation/cmuy2c9fm0000ucqg4b0arzxc",
  },
  {
    icon: Gift,
    title: "RSVP and cash blessings",
    am: "ስጦታ እና ምላሽ",
    text: "Track replies, plus-ones and meals, and add Telebirr or CBE gift options for the couple.",
    cta: "Create your invitation",
    href: "/create",
  },
];

export default function Home() {
  const [sent, setSent] = useState(false);

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#FAF8F5] font-sans text-[#2D2F28] selection:bg-[#B49A4E] selection:text-white">
      <style>{`
        @keyframes hmMarquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }
        @keyframes hmSpin { to { transform: rotate(360deg) } }
        @keyframes hmTwinkle { 0%,100% { opacity: .2; transform: scale(.6) rotate(0) } 50% { opacity: 1; transform: scale(1.15) rotate(45deg) } }
        @keyframes hmRise { from { opacity: 0; transform: translateY(36px) } to { opacity: 1; transform: none } }
        @keyframes hmFloat { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-10px) } }
        .hm-marquee { animation: hmMarquee 38s linear infinite }
        .hm-ribbon:hover .hm-marquee { animation-play-state: paused }
        .hm-spin { animation: hmSpin 50s linear infinite }
        .hm-twinkle { animation: hmTwinkle 2.6s ease-in-out infinite }
        .hm-rise { animation: hmRise .9s cubic-bezier(.22,1,.36,1) both }
        .hm-float { animation: hmFloat 6s ease-in-out infinite }
        @media (prefers-reduced-motion: reduce) { .hm-marquee, .hm-spin, .hm-twinkle, .hm-rise, .hm-float { animation: none } }
      `}</style>

      <Navbar />

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden px-4 py-14 sm:px-6 lg:px-8 lg:py-20" style={{ backgroundImage: PATTERN }}>
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F4EFE6]/80 via-[#FAF8F5]/90 to-[#FAF8F5]" />
        <div aria-hidden className="animate-orb-glow pointer-events-none absolute left-[62%] top-1/3 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B49A4E]/20 blur-[140px]" />

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-12">
          {/* Copy */}
          <div className="text-center lg:col-span-6 lg:text-left">
            <ScrollReveal direction="left" delay={100} duration={850}>
              <div className="space-y-6">
                <p className="inline-flex items-center gap-2 rounded-full border border-[#B49A4E]/40 bg-white/70 px-4 py-1.5 text-xs font-semibold text-[#8A7230] shadow-sm backdrop-blur">
                  <span className="h-2 w-2 animate-ping rounded-full bg-[#B49A4E]" />
                  ጥሪ · Digital wedding invitations
                </p>

                <h1 className="font-italiana text-4xl leading-[1.12] tracking-wide sm:text-5xl lg:text-[3.4rem]">
                  Digital wedding invitations,
                  <br className="hidden sm:inline" /> made <HeroTypingText />
                </h1>

                <p className="mx-auto max-w-xl font-cormorant-garamond text-lg italic leading-relaxed text-[#5F6150] lg:mx-0">
                  An envelope that opens, music, live RSVPs and a QR pass for the door.
                  Every invitation is designed by hand for your wedding.
                </p>

                <div className="flex flex-col items-center gap-3.5 pt-1 sm:flex-row lg:justify-start sm:justify-center">
                  <Link
                    href="/create"
                    className="btn-shimmer group flex w-full items-center justify-center gap-2 rounded-full bg-[#B49A4E] px-8 py-4 text-sm font-bold text-white shadow-xl shadow-[#B49A4E]/30 transition-all hover:scale-105 hover:bg-[#9C823B] sm:w-auto"
                  >
                    <Sparkles className="h-4 w-4 text-amber-100" />
                    Create your invitation
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <a
                    href="https://wa.me/251980076100"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-[#E5DEC9] bg-white px-7 py-4 text-sm font-bold transition-all hover:scale-105 hover:border-[#B49A4E] sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-600" />
                    Chat with a designer
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs text-[#5F6150] lg:justify-start">
                  <span className="text-sm tracking-tight text-[#B49A4E]">★★★★★</span>
                  <span className="font-bold text-[#2D2F28]">4.9 / 5</span>
                  <span>Loved by 350+ Ethiopian couples worldwide</span>
                </div>

                <ul className="grid grid-cols-2 gap-2.5 pt-1 sm:flex sm:flex-wrap sm:justify-center lg:justify-start">
                  {PILLS.map((p) => (
                    <li key={p.label} className="flex items-center justify-center gap-1.5 rounded-xl border border-[#E5DEC9] bg-white/90 px-3 py-2 text-xs font-semibold text-[#5F6150] transition hover:border-[#B49A4E]/60">
                      <p.icon className="h-4 w-4 shrink-0 text-[#B49A4E]" /> {p.label}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>

          {/* Arch collage */}
          <div className="relative lg:col-span-6">
            <ScrollReveal direction="right" delay={250} duration={850}>
              <div className="relative mx-auto h-[540px] w-full max-w-[520px] sm:h-[600px]">
                {/* Rotating gold ring */}
                <div aria-hidden className="absolute left-1/2 top-1/2 h-[92%] w-[92%] -translate-x-1/2 -translate-y-1/2">
                  <div className="hm-spin h-full w-full rounded-full border border-dashed border-[#B49A4E]/50" />
                </div>

                {/* Big arch */}
                <figure className="hm-rise group absolute left-[4%] top-0 h-[74%] w-[56%] overflow-hidden rounded-t-[999px] rounded-b-3xl border-[5px] border-white shadow-2xl shadow-[#B49A4E]/25" style={{ animationDelay: "150ms" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800" alt="ሰሎሜ እና ዳዊት (Salome and Dawit)" className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-4 pt-12 text-center text-white">
                    <span className="block text-[11px] text-[#E3C673]">ሰሎሜ እና ዳዊት</span>
                    <span className="font-italiana text-xl">Salome &amp; Dawit</span>
                  </figcaption>
                </figure>

                {/* Right arch */}
                <figure className="hm-rise group absolute right-[2%] top-[12%] h-[52%] w-[38%] overflow-hidden rounded-t-[999px] rounded-b-3xl border-[5px] border-white shadow-xl" style={{ animationDelay: "350ms" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=800" alt="ሜሮን እና አበበ (Meron and Abebe)" className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
                </figure>

                {/* Lower arch */}
                <figure className="hm-rise group absolute bottom-0 right-[10%] h-[42%] w-[34%] overflow-hidden rounded-t-[999px] rounded-b-3xl border-[5px] border-white shadow-xl" style={{ animationDelay: "550ms" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800" alt="ሀና እና ዮሴፍ (Hana and Yosef)" className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
                </figure>

                {/* Small round photo */}
                <figure className="hm-rise group absolute bottom-[6%] left-[2%] h-[26%] w-[30%] overflow-hidden rounded-full border-[5px] border-white shadow-xl" style={{ animationDelay: "750ms" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800" alt="አልማዝ እና ዮናስ (Almaz and Yonas)" className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
                </figure>

                {/* Sparkles */}
                <span aria-hidden className="hm-twinkle absolute left-[2%] top-[6%] text-xl text-[#B49A4E]">✦</span>
                <span aria-hidden className="hm-twinkle absolute right-[4%] top-[2%] text-sm text-[#B49A4E]" style={{ animationDelay: "1s" }}>✦</span>
                <span aria-hidden className="hm-twinkle absolute bottom-[34%] left-0 text-sm text-[#B49A4E]" style={{ animationDelay: "1.8s" }}>✦</span>

                {/* Floating badges */}
                <div className="hm-float absolute -left-1 top-[44%] z-20 flex items-center gap-2.5 rounded-2xl border border-[#E5DEC9] bg-white/95 px-3.5 py-2 shadow-xl backdrop-blur-md sm:-left-5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#B49A4E]/15 text-[#B49A4E]"><Check className="h-4 w-4" /></span>
                  <span>
                    <span className="block text-xs font-extrabold">Live RSVP</span>
                    <span className="text-[11px] text-[#5F6150]">142 guests confirmed</span>
                  </span>
                </div>
                <div className="hm-float absolute bottom-[20%] right-0 z-20 flex items-center gap-2.5 rounded-2xl border border-[#B49A4E]/30 bg-[#1C1E18]/95 px-3.5 py-2 text-white shadow-2xl backdrop-blur-md sm:-right-4" style={{ animationDelay: "2s" }}>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#B49A4E]"><QrCode className="h-4 w-4" /></span>
                  <span>
                    <span className="block text-xs font-extrabold text-[#E3C673]">Door scanner</span>
                    <span className="text-[11px] text-stone-300">Instant entrance pass</span>
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ================= FEATURE RIBBON ================= */}
      <div className="hm-ribbon overflow-hidden border-y border-[#B49A4E]/40 bg-[#1C1E18] py-4">
        <div className="hm-marquee flex w-max items-center">
          {[...RIBBON, ...RIBBON].map((t, i) => (
            <span key={i} className="flex items-center whitespace-nowrap font-italiana text-xl text-[#E3C673] sm:text-2xl">
              <span className="px-8">{t}</span>
              <span aria-hidden className="text-sm text-[#B49A4E]">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ================= TEMPLATES ================= */}
      <TemplateCoverflow />

      {/* ================= SERVICES ================= */}
      <section id="services" className="relative mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" delay={100}>
          <div className="mx-auto mb-16 max-w-2xl space-y-3 text-center">
            <p className="font-cormorant-garamond text-xl italic text-[#B49A4E]">ልዩ አገልግሎቶች</p>
            <h2 className="font-italiana text-4xl tracking-tight sm:text-5xl">More than an invitation</h2>
            <p className="font-cormorant-garamond text-lg italic text-[#5F6150]">
              Everything your guests and your family need, from the first message to the last dance.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid gap-8 md:grid-cols-3">
          {SERVICES.map((s, i) => (
            <ScrollReveal key={s.title} direction={i === 0 ? "left" : i === 2 ? "right" : "up"} delay={150 + i * 150} duration={800}>
              <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] border border-[#E5DEC9] bg-white p-8 pt-24 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#B49A4E] hover:shadow-2xl hover:shadow-[#B49A4E]/15">
                {/* Arch icon window */}
                <span className="absolute left-1/2 top-0 flex h-24 w-20 -translate-x-1/2 items-end justify-center rounded-b-[2rem] bg-gradient-to-b from-[#F4EFE6] to-[#EADFC2] pb-5 text-[#B49A4E] transition-all duration-500 group-hover:h-28 group-hover:from-[#B49A4E] group-hover:to-[#8A7230] group-hover:text-white">
                  <s.icon className="h-7 w-7" />
                </span>

                <div className="space-y-3 text-center">
                  <p className="font-cormorant-garamond text-lg italic text-[#B49A4E]">{s.am}</p>
                  <h3 className="font-italiana text-3xl">{s.title}</h3>
                  <p className="text-sm leading-relaxed text-[#5F6150]">{s.text}</p>
                </div>

                <Link href={s.href} className="mt-7 flex items-center justify-center gap-1.5 text-sm font-semibold text-[#8A7230] transition-colors hover:text-[#B49A4E]">
                  {s.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
                </Link>

                <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#B49A4E] to-[#F2D680] transition-transform duration-700 group-hover:scale-x-100" />
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <RoadmapStepSlider />
      <PricingSection />

      {/* ================= CONTACT ================= */}
      <section id="contact" className="relative overflow-hidden bg-[#0D0F0B] px-4 py-24 text-[#F3EBDD] sm:px-6 lg:px-8" style={{ backgroundImage: PATTERN.replace(".13", ".10") }}>
        <div aria-hidden className="pointer-events-none absolute right-[10%] top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-[#B49A4E]/15 blur-[140px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <ScrollReveal direction="left" delay={150} duration={800}>
            <div className="space-y-7">
              <p className="font-cormorant-garamond text-xl italic text-[#B49A4E]">ያግኙን</p>
              <h2 className="font-italiana text-4xl tracking-tight sm:text-5xl">Let’s plan your invitation</h2>
              <p className="max-w-lg font-cormorant-garamond text-lg italic leading-relaxed text-stone-400">
                Ask about designs, Ethiopian themes, Telebirr blessings or door check-in. We reply fast.
              </p>

              <ul className="space-y-4">
                {[
                  { icon: Phone, label: "Phone", value: "+251 980 076 100", href: "tel:+251980076100" },
                  { icon: Mail, label: "Email", value: "info@tiri-events.com", href: "mailto:info@tiri-events.com" },
                  { icon: MapPin, label: "Office", value: "Addis Ababa, Ethiopia" },
                ].map((c) => (
                  <li key={c.label} className="group flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-t-full rounded-b-xl border border-[#B49A4E]/50 text-[#E3C673] transition-all group-hover:bg-[#B49A4E] group-hover:text-black">
                      <c.icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-xs text-stone-500">{c.label}</span>
                      {c.href ? (
                        <a href={c.href} className="font-semibold transition-colors hover:text-[#E3C673]">{c.value}</a>
                      ) : (
                        <span className="font-semibold">{c.value}</span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={300} duration={800}>
            <div className="rounded-[2rem] border border-[#B49A4E]/40 bg-[#FAF8F5] p-8 text-[#2D2F28] shadow-[0_30px_80px_-20px_rgba(180,154,78,0.45)] sm:p-10">
              {sent ? (
                <div className="space-y-4 py-10 text-center">
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#B49A4E]/20 text-[#8A7230]"><Heart className="h-7 w-7 fill-[#B49A4E]" /></span>
                  <h3 className="font-italiana text-3xl">Thank you</h3>
                  <p className="text-sm text-[#5F6150]">We got your message and will reply soon.</p>
                  <button type="button" onClick={() => setSent(false)} className="text-sm font-semibold text-[#8A7230] underline">Send another message</button>
                </div>
              ) : (
                <>
                  <h3 className="mb-6 font-italiana text-3xl">Send us a message</h3>
                  <form className="space-y-4 text-sm" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                    {[
                      { label: "Your name", ph: "e.g. Almaz & Dawit" },
                      { label: "Email or phone", ph: "e.g. +251 911 000 000" },
                    ].map((f) => (
                      <label key={f.label} className="block space-y-1.5">
                        <span className="font-semibold">{f.label}</span>
                        <input required placeholder={f.ph} className="w-full rounded-xl border border-[#E5DEC9] bg-white px-4 py-3 placeholder:text-[#5F6150]/50 focus:border-[#B49A4E] focus:outline-none focus:ring-2 focus:ring-[#B49A4E]/30" />
                      </label>
                    ))}
                    <label className="block space-y-1.5">
                      <span className="font-semibold">Message</span>
                      <textarea required rows={3} placeholder="How can we help with your invitation?" className="w-full resize-none rounded-xl border border-[#E5DEC9] bg-white px-4 py-3 placeholder:text-[#5F6150]/50 focus:border-[#B49A4E] focus:outline-none focus:ring-2 focus:ring-[#B49A4E]/30" />
                    </label>
                    <button type="submit" className="btn-shimmer flex w-full items-center justify-center gap-2 rounded-xl bg-[#B49A4E] py-4 text-sm font-semibold text-white shadow-lg shadow-[#B49A4E]/30 transition-all hover:scale-[1.01] hover:bg-[#9C823B]">
                      <Send className="h-4 w-4" /> Send message
                    </button>
                  </form>
                </>
              )}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}