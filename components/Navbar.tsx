"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, Heart, Globe, Menu, X, Phone, Mail } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [lang, setLang] = useState<"EN" | "AM">("EN");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleLanguage = () => {
    setLang((prev) => (prev === "EN" ? "AM" : "EN"));
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[#FAF8F5]/95 border-b border-[#E5DEC9] text-[#2D2F28] shadow-xs font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">

        {/* Brand Logo: ጥሪ Digital Invitations & Events */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-2xl bg-[#B49A4E] flex items-center justify-center text-white shadow-md shadow-amber-500/20 group-hover:scale-105 transition-transform">
            <Heart className="w-5 h-5 fill-white text-white" />
          </div>
          <div>
            <span className="font-italiana text-2xl tracking-wide text-[#2D2F28] flex items-center gap-1.5">
              ጥሪ <span className="text-[#B49A4E] font-montserrat text-xs font-bold uppercase tracking-wider">Digital</span>
            </span>
            <span className="block text-[9px] tracking-[0.2em] text-[#5F6150] uppercase -mt-0.5 font-montserrat font-bold">
              Digital Invitations & Events
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links: Home, Category, Services, Pricing, Contact Us */}
        <nav className="hidden lg:flex items-center gap-8 font-montserrat text-xs font-bold uppercase tracking-wider text-[#5F6150]">
          <Link
            href="/"
            className={`transition-colors ${pathname === "/" ? "text-[#B49A4E]" : "hover:text-[#B49A4E]"}`}
          >
            {lang === "EN" ? "Home" : "መነሻ"}
          </Link>

          <Link
            href="/#templates"
            className="hover:text-[#B49A4E] transition-colors"
          >
            {lang === "EN" ? "Our Works" : "የሰራናቸው ጥሪዎች"}
          </Link>

          <Link
            href="/#services"
            className="hover:text-[#B49A4E] transition-colors"
          >
            {lang === "EN" ? "Services" : "አገልግሎቶች"}
          </Link>

          <Link
            href="/#pricing"
            className="hover:text-[#B49A4E] transition-colors"
          >
            {lang === "EN" ? "Pricing" : "ዋጋዎች"}
          </Link>

          <Link
            href="/#contact"
            className="hover:text-[#B49A4E] transition-colors"
          >
            {lang === "EN" ? "Contact Us" : "አግኙን"}
          </Link>
        </nav>

        {/* Right Action Controls & CTA */}
        <div className="flex items-center gap-3">
          {/* Start Now Pill CTA Button */}
          <Link
            href="/create"
            className="hidden sm:flex px-6 py-2.5 rounded-full bg-[#B49A4E] hover:bg-[#9C823B] text-white text-xs font-montserrat uppercase tracking-widest font-bold shadow-md shadow-amber-500/20 hover:scale-105 transition-all items-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-200" />
            {lang === "EN" ? "Start Now" : "አሁኑኑ ጀምር"}
          </Link>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-[#F4EFE6] text-[#2D2F28] hover:text-[#B49A4E]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF8F5] border-b border-[#E5DEC9] px-6 py-4 space-y-3 font-montserrat text-xs uppercase tracking-wider font-bold">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-xs font-bold text-[#2D2F28] hover:text-[#B49A4E]"
          >
            {lang === "EN" ? "Home" : "መነሻ"}
          </Link>
          <Link
            href="/#templates"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-xs font-bold text-[#2D2F28] hover:text-[#B49A4E]"
          >
            {lang === "EN" ? "Our Works" : "የሰራናቸው ጥሪዎች"}
          </Link>
          <Link
            href="/#services"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-xs font-bold text-[#2D2F28] hover:text-[#B49A4E]"
          >
            {lang === "EN" ? "Services" : "አገልግሎቶች"}
          </Link>
          <Link
            href="/#pricing"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-xs font-bold text-[#2D2F28] hover:text-[#B49A4E]"
          >
            {lang === "EN" ? "Pricing Plans" : "የጥሪ ዋጋዎች"}
          </Link>
          <Link
            href="/#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-xs font-bold text-[#2D2F28] hover:text-[#B49A4E]"
          >
            {lang === "EN" ? "Contact Us" : "አግኙን"}
          </Link>
          <div className="pt-2">
            <Link
              href="/create"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 rounded-full bg-[#B49A4E] text-white text-xs font-bold text-center flex items-center justify-center gap-2 shadow-md shadow-amber-500/20"
            >
              <Sparkles className="w-4 h-4 text-white" />
              {lang === "EN" ? "Start Now" : "አሁኑኑ ጀምር"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
