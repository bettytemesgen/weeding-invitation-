"use client";

import Link from "next/link";
import { Sparkles, ArrowRight, Smartphone, MessageCircle, QrCode, Check, Clock, ShieldCheck } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const STEPS = [
  {
    step: "01",
    title: "Choose Theme & Package",
    description: "Explore 4 curated luxury Ethiopian themes—Royal Gold, Boho Botanical, Monochrome, or Midnight Starry—and select your package.",
    icon: Sparkles,
    badge: "Step 1",
    highlights: ["4 Luxury themes", "Live preview", "Basic, Standard or VIP"]
  },
  {
    step: "02",
    title: "Submit 1-Minute Request",
    description: "No long complicated forms or photo resizing. Simply submit couple names, wedding date, and phone number in under 60 seconds.",
    icon: Smartphone,
    badge: "Step 2",
    highlights: ["Under 60 seconds", "Couple names & date", "Zero stress for couples"]
  },
  {
    step: "03",
    title: "Designer WhatsApp Chat",
    description: "Our dedicated Ethiopian wedding designer contacts you within 24 hours on WhatsApp to collect your photos, music & venue details.",
    icon: MessageCircle,
    badge: "Step 3",
    highlights: ["Personal human designer", "Contact within 24 hours", "Easy WhatsApp chat"]
  },
  {
    step: "04",
    title: "Approve, Share & Track",
    description: "Review and approve your live invitation link. Share with guests on WhatsApp & Telegram with live RSVP and entrance QR check-in!",
    icon: QrCode,
    badge: "Step 4",
    highlights: ["Interactive envelope", "Live guest RSVP", "Door QR entrance passes"]
  }
];

export default function RoadmapStepSlider() {
  return (
    <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#181A15] text-stone-200 border-y border-[#B49A4E]/30 relative overflow-hidden font-sans">
      {/* Background ambient glowing orbs */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[350px] bg-[#B49A4E]/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#B49A4E]/5 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        {/* Section Header */}
        <ScrollReveal direction="down" delay={100}>
          <div className="text-center space-y-3">
            <span className="px-3.5 py-1.5 rounded-full bg-[#B49A4E]/20 text-[#D4AF37] text-xs font-semibold uppercase tracking-[0.2em] font-montserrat border border-[#B49A4E]/40 inline-flex items-center gap-1.5 shadow-md">
              <ShieldCheck className="w-4 h-4 text-[#B49A4E]" /> Simple 4-Step Process
            </span>
            <h2 className="text-3xl sm:text-5xl font-normal text-white tracking-tight font-italiana">
              How <span className="text-[#D4AF37]">ጥሪ</span> Works
            </h2>
            <p className="text-stone-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed font-cormorant-garamond italic">
              From choosing your dream theme to welcoming guests with QR tickets on your wedding day in 4 effortless steps.
            </p>
          </div>
        </ScrollReveal>

        {/* Desktop Roadmap Progress Connector Bar (Steps 1 to 4) */}
        <div className="hidden lg:block max-w-5xl mx-auto relative px-8">
          <div className="absolute top-1/2 left-16 right-16 -translate-y-1/2 h-0.5 bg-gradient-to-r from-[#B49A4E]/20 via-[#B49A4E] to-[#B49A4E]/20 z-0" />
          <div className="grid grid-cols-4 relative z-10 text-center">
            {STEPS.map((s) => (
              <div key={s.step} className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-[#242620] border-2 border-[#B49A4E] text-[#D4AF37] font-mono font-bold text-sm flex items-center justify-center shadow-lg shadow-[#B49A4E]/20">
                  {s.step}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Cards Grid: Clear, Simple & Visible from 1 to 4 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {STEPS.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <ScrollReveal
                key={item.step}
                direction="up"
                delay={100 + idx * 100}
                duration={700}
                className="h-full"
              >
                <div className="h-full rounded-3xl bg-[#242620]/90 border border-[#B49A4E]/30 hover:border-[#B49A4E] hover:bg-[#2A2E24] p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:shadow-[#B49A4E]/15 hover:-translate-y-1.5 group relative shadow-md">
                  {/* Step Number Top Badge */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-9 h-9 rounded-xl bg-[#B49A4E]/20 border border-[#B49A4E]/40 text-[#D4AF37] font-mono font-bold text-sm flex items-center justify-center group-hover:scale-110 group-hover:bg-[#B49A4E] group-hover:text-white transition-all shadow-xs">
                          {item.step}
                        </span>
                        <span className="text-[11px] font-semibold text-[#D4AF37] font-montserrat uppercase tracking-wider">
                          {item.badge}
                        </span>
                      </div>

                      <div className="w-9 h-9 rounded-xl bg-[#1C1E18] border border-[#B49A4E]/30 text-[#B49A4E] flex items-center justify-center group-hover:text-white group-hover:bg-[#B49A4E] transition-all">
                        <IconComp className="w-4 h-4" />
                      </div>
                    </div>

                    {/* Step Title & Description */}
                    <div>
                      <h3 className="text-xl font-normal text-white group-hover:text-[#D4AF37] transition-colors font-italiana">
                        {item.title}
                      </h3>
                      <p className="text-xs text-stone-300 mt-2 leading-relaxed font-sans">
                        {item.description}
                      </p>
                    </div>

                    {/* Highlights List */}
                    <div className="space-y-2 pt-2 border-t border-stone-700/80">
                      {item.highlights.map((h, i) => (
                        <div key={i} className="flex items-center gap-2 text-[11px] text-stone-200">
                          <Check className="w-3.5 h-3.5 text-[#B49A4E] shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Bottom Indicator */}
                  <div className="pt-5 mt-4 border-t border-stone-700/80 flex items-center justify-between text-[11px] font-medium text-stone-400 font-montserrat uppercase tracking-wider">
                    <span>Step {item.step} of 04</span>
                    <span className="text-[#D4AF37] group-hover:translate-x-1 transition-transform inline-flex items-center gap-1 font-bold">
                      Next <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Bottom Call to Action */}
        <ScrollReveal direction="up" delay={500}>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
            <Link
              href="/create"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#B49A4E] hover:bg-[#9C823B] text-white font-semibold font-montserrat uppercase tracking-widest text-xs shadow-xl shadow-[#B49A4E]/30 flex items-center justify-center gap-2 transition-all hover:scale-105 btn-shimmer group cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-200" />
              Create Your Invitation Now
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <span className="text-xs text-stone-300 flex items-center gap-2 font-sans">
              <Clock className="w-3.5 h-3.5 text-[#B49A4E]" />
              Takes only 1 minute • Designer contacts you within 24 hours
            </span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
