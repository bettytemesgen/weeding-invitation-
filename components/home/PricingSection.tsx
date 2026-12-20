"use client";

import { useState } from "react";
import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";
import {
  Check, Sparkles, HelpCircle, ArrowRight, Clock, ShieldCheck, CreditCard,
  ChevronDown, Eye, ExternalLink, Crown,
} from "lucide-react";
import { PRICING_PACKAGES } from "@/lib/packages";

const PATTERN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56'%3E%3Cpath d='M28 7l21 21-21 21L7 28z' fill='none' stroke='%23B49A4E' stroke-opacity='.12'/%3E%3C/svg%3E\")";

/* [main text, small text, included?] for Basic / Standard / Ultimate */
type Cell = [string, string?, boolean?];
const ROWS: { label: string; am: string; cells: [Cell, Cell, Cell] }[] = [
  { label: "Events and venues", am: "ፕሮግራሞች", cells: [["1 event", "ሰርግ"], ["2 events", "ሰርግ + መልስ"], ["Up to 4 events", "ሰርግ፣ መልስ…"]] },
  { label: "Couple photos", am: "ፎቶዎች", cells: [["5 photos"], ["15 photos", "+ slideshow"], ["Up to 100 photos", "+ video teaser"]] },
  { label: "Background music", am: "የሰርግ ሙዚቃ", cells: [["No music", "", false], ["Included", "ሙዚቃ ያለው"], ["Included", "any song"]] },
  { label: "Couple monogram", am: "የጥንዶች አርማ", cells: [["Not included", "", false], ["Included"], ["Premium monogram"]] },
  { label: "Online RSVP", am: "የመገኘት ማረጋገጫ", cells: [["Online RSVP", "yes / no"], ["Full dashboard", "+ Excel export"], ["VIP analytics", "+ family groups"]] },
  { label: "QR entrance pass", am: "የበር QR ኮድ", cells: [["Not included", "", false], ["Not included", "", false], ["Included", "QR passes + door scanner"]] },
  { label: "Languages", am: "ቋንቋ", cells: [["English or Amharic"], ["English + Amharic", "dual"], ["4 languages", "English, Amharic, Oromo, Tigrinya"]] },
];

const demoHref = (id: string) =>
  id === "basic"
    ? "/invitation/demo-basic"
    : id === "standard"
      ? "/invitation/demo-boho-botanical?package=standard"
      : "/invitation/demo-ultimate";

export default function PricingSection() {
  const [showTable, setShowTable] = useState(false);

  return (
    <section
      id="pricing"
      className="relative overflow-hidden border-y border-[#E5DEC9] bg-[#FAF8F5] px-4 py-24 font-sans sm:px-6 lg:px-8 lg:py-28"
      style={{ backgroundImage: PATTERN }}
    >
      <style>{`
        @keyframes prSpin { to { transform: rotate(360deg) } }
        @keyframes prTwinkle { 0%,100% { opacity: .2; transform: scale(.6) rotate(0) } 50% { opacity: 1; transform: scale(1.15) rotate(45deg) } }
        .pr-spin { animation: prSpin 5s linear infinite }
        .pr-twinkle { animation: prTwinkle 2.6s ease-in-out infinite }
        @media (prefers-reduced-motion: reduce) { .pr-spin, .pr-twinkle { animation: none } }
      `}</style>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FAF8F5] via-[#FAF8F5]/80 to-[#FAF8F5]" />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[860px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B49A4E]/12 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl space-y-16">
        <ScrollReveal direction="down" delay={100}>
          <header className="mx-auto max-w-2xl space-y-3 text-center">
            <p className="font-cormorant-garamond text-xl italic text-[#B49A4E]">ግልጽ ዋጋ</p>
            <h2 className="font-italiana text-4xl tracking-tight sm:text-5xl">Choose your wedding package</h2>
            <p className="font-cormorant-garamond text-lg italic leading-relaxed text-[#5F6150]">
              Pay once, with no subscriptions or hidden fees. Your designer builds and launches everything for you.
            </p>
          </header>
        </ScrollReveal>

        {/* ===== Cards ===== */}
        <div className="grid items-stretch gap-10 pt-4 lg:grid-cols-3 lg:gap-8">
          {PRICING_PACKAGES.map((pkg, idx) => {
            const pop = !!pkg.popular;
            const ult = pkg.id === "ultimate";

            const headerBg = pop
              ? "bg-gradient-to-b from-[#34362B] to-[#1C1E18] text-white"
              : ult
                ? "bg-gradient-to-b from-[#F2D680] to-[#C9A24B] text-[#2D2F28]"
                : "bg-gradient-to-b from-[#F4EFE6] to-[#EADFC2] text-[#2D2F28]";

            return (
              <ScrollReveal key={pkg.id} direction="up" delay={100 + idx * 120} duration={750} className="h-full">
                <div className={`group relative h-full ${pop ? "lg:-mt-4 lg:mb-4" : ""}`}>
                  {/* Floating badge */}
                  {(pop || ult) && (
                    <span className="absolute -top-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#B49A4E] to-[#8A7230] px-4 py-1.5 text-[11px] font-bold text-white shadow-lg">
                      {pop ? <Sparkles className="h-3.5 w-3.5 fill-amber-200 text-amber-200" /> : <Crown className="h-3.5 w-3.5" />}
                      {pop ? "Most popular · 85% of couples" : "All-inclusive VIP suite"}
                    </span>
                  )}

                  {/* Frame (gold light circles the popular card) */}
                  <div
                    className={`relative h-full overflow-hidden rounded-[2rem] p-[2px] transition-all duration-500 group-hover:-translate-y-2 ${pop
                      ? "bg-[#B49A4E]/50 shadow-2xl shadow-[#B49A4E]/40"
                      : "bg-[#E5DEC9] shadow-md group-hover:bg-[#B49A4E]/70 group-hover:shadow-2xl group-hover:shadow-[#B49A4E]/20"
                      }`}
                  >
                    {pop && (
                      <span aria-hidden className="absolute inset-0 flex items-center justify-center">
                        <span
                          className="pr-spin h-[260%] w-[260%] flex-none"
                          style={{ background: "conic-gradient(from 0deg, transparent 0 55%, #F2D680 80%, #fff6d6 88%, transparent 100%)" }}
                        />
                      </span>
                    )}

                    <div className={`relative flex h-full flex-col overflow-hidden rounded-[calc(2rem-2px)] ${pop ? "bg-[#1C1E18] text-white" : "bg-white text-[#2D2F28]"}`}>
                      {/* Arch crown */}
                      <div className={`relative rounded-t-[999px] px-8 pb-8 pt-16 text-center ${headerBg}`}>
                        {pop && <span aria-hidden className="pr-twinkle absolute left-[18%] top-8 text-sm text-[#F2D680]">✦</span>}
                        {pop && <span aria-hidden className="pr-twinkle absolute right-[18%] top-12 text-xs text-[#E3C673]" style={{ animationDelay: "1.2s" }}>✦</span>}

                        <h3 className="font-italiana text-3xl">{pkg.name}</h3>
                        {!pop && (
                          <span className="mt-2 inline-block rounded-full border border-current/30 bg-white/40 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                            {pkg.badge}
                          </span>
                        )}

                        <p className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">{pkg.price}</p>
                        <p className={`mt-1 text-xs ${pop ? "text-stone-300" : "opacity-80"}`}>one-time payment · no recurring fees</p>
                        <p className={`mt-0.5 font-mono text-[11px] ${pop ? "text-[#E3C673]" : "opacity-80"}`}>{pkg.usdPrice} for guests abroad</p>
                      </div>

                      {/* Body */}
                      <div className="flex flex-1 flex-col justify-between gap-6 p-7 sm:p-8">
                        <div className="space-y-5">
                          <p className={`text-center font-cormorant-garamond text-lg italic leading-snug ${pop ? "text-stone-300" : "text-[#5F6150]"}`}>
                            {pkg.description}
                          </p>

                          {pkg.subhead && (
                            <p className={`text-center text-xs font-bold uppercase tracking-wider ${pop ? "text-[#E3C673]" : "text-[#B49A4E]"}`}>
                              ✦ {pkg.subhead} ✦
                            </p>
                          )}

                          <ul className="space-y-3 text-sm">
                            {pkg.clearFeatures.map((feat: string, i: number) => (
                              <li key={i} className="flex items-start gap-3">
                                <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${pop ? "bg-[#B49A4E] text-white" : "border border-[#E5DEC9] bg-[#FAF6EE] text-[#B49A4E]"}`}>
                                  <Check className="h-3 w-3 stroke-[3]" />
                                </span>
                                <span className={`leading-relaxed ${pop ? "text-stone-200" : "text-[#2D2F28]"}`}>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="space-y-4">
                          <p className={`rounded-xl border px-3 py-2 text-center text-xs font-medium ${pop ? "border-[#B49A4E]/30 bg-black/30 text-[#E3C673]" : "border-[#E5DEC9] bg-[#FAF6EE] text-[#5F6150]"}`}>
                            {pkg.idealFor}
                          </p>

                          <Link
                            href={`/create?package=${pkg.id}`}
                            className={`flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-sm font-semibold shadow-lg transition-all hover:scale-[1.02] ${pop
                              ? "btn-shimmer bg-[#B49A4E] text-white shadow-[#B49A4E]/30 hover:bg-[#9C823B]"
                              : "bg-[#242620] text-white hover:bg-[#B49A4E]"
                              }`}
                          >
                            Choose {pkg.name}
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </Link>

                          <Link
                            href={demoHref(pkg.id)}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={`Open the live ${pkg.name} invitation`}
                            className={`flex w-full items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-medium transition-all ${pop
                              ? "border-[#B49A4E]/40 text-[#E3C673] hover:bg-[#B49A4E]/10"
                              : "border-[#E5DEC9] text-[#5F6150] hover:border-[#B49A4E] hover:bg-[#FAF6EE] hover:text-[#8A7230]"
                              }`}
                          >
                            <Eye className="h-3.5 w-3.5" />
                            Live page preview (የቀጥታ ማሳያ)
                            <ExternalLink className="h-3 w-3 opacity-60" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* ===== Comparison ===== */}
        <div className="text-center">
          <button
            type="button"
            onClick={() => setShowTable((v) => !v)}
            aria-expanded={showTable}
            className="inline-flex items-center gap-2 rounded-full border border-[#E5DEC9] bg-white px-7 py-3.5 text-sm font-semibold shadow-sm transition-all hover:border-[#B49A4E] hover:text-[#8A7230]"
          >
            <HelpCircle className="h-4 w-4 text-[#B49A4E]" />
            {showTable ? "Hide the comparison" : "Compare all features (የፓኬጆች ንጽጽር)"}
            <ChevronDown className={`h-4 w-4 text-stone-400 transition-transform duration-500 ${showTable ? "rotate-180" : ""}`} />
          </button>

          <div className={`grid text-left transition-[grid-template-rows,opacity] duration-700 ease-out ${showTable ? "mt-8 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
            <div className="overflow-hidden">
              <div className="overflow-x-auto rounded-[2rem] border border-[#E5DEC9] bg-white p-4 shadow-xl sm:p-8">
                <table className="w-full min-w-[640px] border-collapse text-sm">
                  <thead>
                    <tr>
                      <th className="pb-5 pr-4 text-left font-italiana text-xl font-normal">What’s included</th>
                      {PRICING_PACKAGES.map((p) => {
                        const pop = !!p.popular;
                        return (
                          <th key={p.id} className={`px-4 pb-5 text-center align-bottom ${pop ? "rounded-t-2xl bg-[#FAF6EE]" : ""}`}>
                            {pop && <span className="mb-1 inline-block rounded-full bg-[#B49A4E] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">Most popular</span>}
                            <span className={`block font-italiana text-xl font-normal ${pop ? "text-[#8A7230]" : ""}`}>{p.name}</span>
                            <span className="block font-mono text-xs font-normal text-[#5F6150]">{p.price}</span>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody>
                    {ROWS.map((r) => (
                      <tr key={r.label} className="border-t border-[#E5DEC9] transition-colors hover:bg-[#FAF8F5]">
                        <td className="py-4 pr-4">
                          <span className="block font-semibold">{r.label}</span>
                          <span className="text-[11px] text-[#5F6150]">{r.am}</span>
                        </td>
                        {r.cells.map(([main, small, ok], i) => {
                          const no = ok === false;
                          return (
                            <td key={i} className={`px-4 py-4 text-center ${i === 1 ? "bg-[#FAF6EE]" : ""}`}>
                              <span className={`inline-flex items-center gap-1 font-semibold ${no ? "text-stone-400" : i === 1 ? "text-[#8A7230]" : "text-[#2D2F28]"}`}>
                                {no ? "—" : <Check className="h-3.5 w-3.5 text-[#B49A4E]" />} {main}
                              </span>
                              {small && <span className="block text-[11px] text-[#5F6150]">{small}</span>}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                    <tr className="border-t-2 border-[#B49A4E]/40">
                      <td className="py-4 pr-4 font-semibold">Payment <span className="block text-[11px] font-normal text-[#5F6150]">ክፍያ · one time</span></td>
                      {PRICING_PACKAGES.map((p, i) => (
                        <td key={p.id} className={`px-4 py-4 text-center font-mono font-extrabold ${i === 1 ? "rounded-b-2xl bg-[#FAF6EE] text-[#8A7230]" : ""}`}>{p.price}</td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* ===== Trust strip ===== */}
        <ScrollReveal direction="up" delay={300}>
          <ul className="grid gap-4 border-t border-[#E5DEC9] pt-10 text-sm font-semibold text-[#5F6150] sm:grid-cols-3">
            {[
              { icon: Clock, label: "24-hour designer turnaround" },
              { icon: ShieldCheck, label: "Done for you, start to finish" },
              { icon: CreditCard, label: "Pay with Telebirr or CBE" },
            ].map((t) => (
              <li key={t.label} className="flex items-center justify-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-t-full rounded-b-xl border border-[#B49A4E]/40 bg-white text-[#B49A4E]">
                  <t.icon className="h-5 w-5" />
                </span>
                {t.label}
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>
    </section>
  );
}