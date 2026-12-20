"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Heart,
  Phone,
  Mail,
  MapPin,
  Sparkles,
  ArrowUp,
  ShieldCheck,
  MessageCircle,
  QrCode,
  Clock
} from "lucide-react";

export default function Footer() {
  const [currentYear, setCurrentYear] = useState<number>(2026);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="bg-[#181A15] text-stone-300 font-sans relative overflow-hidden border-t border-[#B49A4E]/30 shadow-2xl">
      {/* Subtle Glowing Gradient Divider */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#B49A4E]/60 to-transparent" />

      {/* Ambient background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[250px] bg-[#B49A4E]/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10 space-y-14">
        
        {/* Top Grid: Brand + 3 Structured Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          
          {/* Brand & Concierge Info (Col Span 4) */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="flex items-center gap-3.5 group inline-flex">
              <div className="w-12 h-12 rounded-2xl bg-[#B49A4E] flex items-center justify-center text-white shadow-lg shadow-[#B49A4E]/25 group-hover:scale-105 transition-transform">
                <Heart className="w-6 h-6 fill-white text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-normal text-2xl text-white font-italiana tracking-tight">
                    ጥሪ
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#B49A4E]/20 text-[#D4AF37] text-[10px] font-semibold uppercase tracking-wider border border-[#B49A4E]/40 font-montserrat">
                    Digital
                  </span>
                </div>
                <span className="block text-[11px] tracking-wider text-stone-400 uppercase font-semibold font-montserrat mt-0.5">
                  Wedding Invitations &amp; Events
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed max-w-sm font-cormorant-garamond italic">
              Ethiopia&apos;s premier luxury digital wedding invitation platform. Beautiful animated envelope opening, live guest RSVP tracking, wedding timeline schedules, and venue entrance QR passes.
            </p>

            {/* Quick Contact Action Pills */}
            <div className="pt-1 flex flex-wrap gap-2.5 text-xs font-semibold font-montserrat">
              <a
                href="https://wa.me/251980076100"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl bg-[#242620] hover:bg-[#2D2F28] text-stone-200 border border-[#B49A4E]/30 hover:border-[#B49A4E] transition-all flex items-center gap-2 hover:scale-105 shadow-xs"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp Designer</span>
              </a>

              <a
                href="tel:+251980076100"
                className="px-3.5 py-2 rounded-xl bg-[#242620] hover:bg-[#2D2F28] text-stone-200 border border-[#B49A4E]/30 hover:border-[#B49A4E] transition-all flex items-center gap-2 hover:scale-105 shadow-xs"
              >
                <Phone className="w-4 h-4 text-[#B49A4E]" />
                <span>+251 980 076 100</span>
              </a>
            </div>
          </div>

          {/* Navigation Links (Col Span 2) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-white text-base font-normal font-italiana flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B49A4E]" />
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs font-medium">
              <li>
                <Link href="/" className="text-stone-300 hover:text-[#B49A4E] transition-colors flex items-center gap-1.5 hover:translate-x-1 transition-transform">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#templates" className="text-stone-300 hover:text-[#B49A4E] transition-colors flex items-center gap-1.5 hover:translate-x-1 transition-transform">
                  Curated Themes
                </Link>
              </li>
              <li>
                <Link href="/#roadmap" className="text-stone-300 hover:text-[#B49A4E] transition-colors flex items-center gap-1.5 hover:translate-x-1 transition-transform">
                  How ጥሪ Works
                </Link>
              </li>
              <li>
                <Link href="/#pricing" className="text-stone-300 hover:text-[#B49A4E] transition-colors flex items-center gap-1.5 hover:translate-x-1 transition-transform">
                  Pricing Plans
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="text-stone-300 hover:text-[#B49A4E] transition-colors flex items-center gap-1.5 hover:translate-x-1 transition-transform">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Invitation Suite (Col Span 3) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white text-base font-normal font-italiana flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B49A4E]" />
              Invitation Suite
            </h4>
            <ul className="space-y-2.5 text-xs font-medium">
              <li>
                <Link href="/create" className="text-[#B49A4E] hover:text-[#D4AF37] font-semibold flex items-center gap-1.5 hover:translate-x-1 transition-transform font-montserrat uppercase tracking-wider text-[11px]">
                  <Sparkles className="w-3.5 h-3.5 text-[#B49A4E]" />
                  Create Your Invitation
                </Link>
              </li>
              <li>
                <Link href="/invitation/cmuy2c9fm0000ucqg4b0arzxc" className="text-stone-300 hover:text-[#B49A4E] transition-colors flex items-center gap-1.5 hover:translate-x-1 transition-transform">
                  Interactive RSVP Demo
                </Link>
              </li>
              <li>
                <Link href="/invitation/cmuy2c9fm0000ucqg4b0arzxc/dashboard" className="text-stone-300 hover:text-[#B49A4E] transition-colors flex items-center gap-1.5 hover:translate-x-1 transition-transform">
                  Guest List &amp; Dashboard
                </Link>
              </li>
              <li>
                <Link href="/invitation/cmuy2c9fm0000ucqg4b0arzxc/scanner" className="text-stone-300 hover:text-[#B49A4E] transition-colors flex items-center gap-1.5 hover:translate-x-1 transition-transform">
                  <QrCode className="w-3.5 h-3.5 text-[#B49A4E]" />
                  Entrance Door Scanner
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-stone-300 hover:text-[#B49A4E] transition-colors flex items-center gap-1.5 hover:translate-x-1 transition-transform">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#B49A4E]" />
                  Admin Review Console
                </Link>
              </li>
            </ul>
          </div>

          {/* Trust, Payment & Ethiopian Support (Col Span 3) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white text-base font-normal font-italiana flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B49A4E]" />
              Trusted Service
            </h4>

            <div className="space-y-3 text-xs text-stone-300">
              <div className="p-3.5 rounded-2xl bg-[#242620] border border-[#B49A4E]/30 space-y-1.5 shadow-xs">
                <div className="flex items-center gap-2 text-[#D4AF37] font-semibold text-[11px] font-montserrat uppercase tracking-wider">
                  <Clock className="w-3.5 h-3.5 text-[#B49A4E]" />
                  <span>24-Hour Designer Turnaround</span>
                </div>
                <p className="text-[11px] text-stone-300 leading-relaxed">
                  Our specialists contact you directly on WhatsApp to customize photos, bilingual text, and schedules.
                </p>
              </div>

              {/* Ethiopian Payment Methods Supported */}
              <div className="space-y-1.5 pt-1">
                <span className="text-[10px] uppercase font-semibold text-stone-400 tracking-wider block font-montserrat">
                  Accepted Payments:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2.5 py-1 rounded-lg bg-[#242620] border border-[#B49A4E]/30 text-[10px] font-semibold text-stone-200 shadow-xs">
                    Telebirr
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-[#242620] border border-[#B49A4E]/30 text-[10px] font-semibold text-stone-200 shadow-xs">
                    CBE Birr
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-[#242620] border border-[#B49A4E]/30 text-[10px] font-semibold text-stone-200 shadow-xs">
                    Chapa
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-[#242620] border border-[#B49A4E]/30 text-[10px] font-semibold text-stone-200 shadow-xs">
                    Bank Transfer
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright + Heart + Live Status */}
        <div className="pt-8 border-t border-[#B49A4E]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#B49A4E] animate-pulse" />
            <p>&copy; {currentYear} ጥሪ Digital Invitations &amp; Events. All rights reserved.</p>
          </div>

          <p className="flex items-center gap-1.5 text-stone-400 font-medium">
            Made with <Heart className="w-3.5 h-3.5 text-[#B49A4E] fill-[#B49A4E]" /> for unforgettable wedding celebrations.
          </p>
        </div>

      </div>

      {/* Floating Scroll to Top Button */}
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 p-3.5 rounded-full bg-[#B49A4E] hover:bg-[#9C823B] text-white shadow-xl shadow-[#B49A4E]/40 hover:scale-110 active:scale-95 transition-all flex items-center justify-center group cursor-pointer border-2 border-[#FAF8F5] animate-fade-in-up"
          title="Back to Top"
          aria-label="Back to Top"
        >
          <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
        </button>
      )}
    </footer>
  );
}
