"use client";

import { useState } from "react";
import Link from "next/link";
import { Lock, CreditCard, ShieldAlert, Sparkles, ChevronDown, ChevronUp, Eye, ExternalLink } from "lucide-react";
import { InvitationData } from "@/types/invitation";

interface DraftModeBannerProps {
  invitation: InvitationData;
}

export default function DraftModeBanner({ invitation }: DraftModeBannerProps) {
  const [minimized, setMinimized] = useState(false);
  const [showPayModal, setShowPayModal] = useState(false);

  // If approved, don't show any draft banner or watermarks
  if (invitation.status === "APPROVED") {
    return null;
  }

  const formattedAmount = invitation.paymentAmount 
    ? `${invitation.paymentAmount.toLocaleString()} ETB` 
    : "1,500 ETB";

  return (
    <>
      {/* 1. VISUAL REPEATING DIAGONAL WATERMARK OVERLAY ACROSS THE PAGE */}
      <div 
        aria-hidden="true" 
        className="pointer-events-none fixed inset-0 z-30 overflow-hidden select-none flex flex-col justify-around opacity-[0.05] sm:opacity-[0.06] text-amber-500 font-black tracking-widest uppercase rotate-[-22deg] scale-125"
      >
        <div className="whitespace-nowrap text-lg sm:text-2xl font-mono text-center">
          DRAFT PREVIEW • NOT OFFICIALLY PUBLISHED • SAMPLE ONLY • DRAFT PREVIEW • NOT OFFICIALLY PUBLISHED
        </div>
        <div className="whitespace-nowrap text-lg sm:text-2xl font-mono text-center">
          ETERNALVOWS DIGITAL WEDDING PLATFORM • PAYMENT REQUIRED • SAMPLE PREVIEW • LOCKED GUEST PASSES
        </div>
        <div className="whitespace-nowrap text-lg sm:text-2xl font-mono text-center">
          DRAFT PREVIEW • NOT OFFICIALLY PUBLISHED • SAMPLE ONLY • DRAFT PREVIEW • NOT OFFICIALLY PUBLISHED
        </div>
        <div className="whitespace-nowrap text-lg sm:text-2xl font-mono text-center">
          ETERNALVOWS DIGITAL WEDDING PLATFORM • PAYMENT REQUIRED • SAMPLE PREVIEW • LOCKED GUEST PASSES
        </div>
      </div>

      {/* 2. STICKY TOP WARNING BAR */}
      <aside 
        aria-label="Draft mode banner"
        className="sticky top-0 z-40 w-full bg-gradient-to-r from-zinc-950 via-amber-950 to-zinc-950 border-b-2 border-amber-500/60 shadow-2xl backdrop-blur-md text-white font-sans transition-all"
      >
        <div className="max-w-6xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          
          {/* Status Badge & Summary */}
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 font-mono text-[11px] font-bold border border-amber-500/40 uppercase animate-pulse">
              <Lock className="w-3.5 h-3.5 text-amber-400" /> Draft Preview Mode
            </span>
            <span className="text-zinc-300 text-xs hidden md:inline">
              Guest RSVPs, official HD downloads, and entrance ticketing are <strong className="text-amber-200">locked</strong> until payment is approved.
            </span>
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-2">
            <Link
              href="/create?step=4"
              className="px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-zinc-950 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-md shadow-amber-500/20 transition-all hover:scale-105"
            >
              <CreditCard className="w-3.5 h-3.5" /> Pay &amp; Activate ({formattedAmount})
            </Link>

            <Link
              href="/admin"
              className="px-3 py-1.5 rounded-full bg-zinc-900 border border-amber-500/30 text-amber-300 hover:bg-zinc-800 text-xs font-semibold flex items-center gap-1 transition-colors"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-amber-400" /> Admin Portal
            </Link>

            <button
              onClick={() => setMinimized(!minimized)}
              title={minimized ? "Expand Banner" : "Minimize Banner"}
              className="p-1.5 rounded-full bg-zinc-900 text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              {minimized ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
            </button>
          </div>

        </div>

        {/* Expandable Explanation Details */}
        {!minimized && (
          <div className="bg-black/60 border-t border-amber-500/20 px-4 py-2 text-[11px] text-zinc-400 flex flex-wrap items-center justify-between gap-2 max-w-6xl mx-auto">
            <div className="flex items-center gap-2">
              <span className="text-amber-400 font-bold">Why is this page locked?</span>
              <span>
                To protect against unauthorized sharing before payment, guest registration and high-res card downloads stay locked with draft watermarks. Once approved, all locks vanish instantly!
              </span>
            </div>
            <div className="font-mono text-zinc-400">
              Status: <span className="text-amber-300 font-bold">{invitation.status}</span>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
