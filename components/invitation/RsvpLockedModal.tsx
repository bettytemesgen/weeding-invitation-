"use client";

import { useState } from "react";
import Link from "next/link";
import { Lock, AlertCircle, Heart, X, CreditCard, ShieldAlert, Sparkles, CheckCircle2 } from "lucide-react";
import { InvitationData } from "@/types/invitation";

interface RsvpLockedModalProps {
  invitation: InvitationData;
  onClose: () => void;
}

export default function RsvpLockedModal({ invitation, onClose }: RsvpLockedModalProps) {
  const [showPaymentInfo, setShowPaymentInfo] = useState(false);

  const formattedAmount = invitation.paymentAmount 
    ? `${invitation.paymentAmount.toLocaleString()} ETB` 
    : "1,500 ETB";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in font-sans">
      <div className="relative w-full max-w-lg bg-zinc-950 border-2 border-amber-500/50 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-amber-500/10 text-white space-y-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Icon */}
        <div className="text-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-amber-500/15 border-2 border-amber-500/40 text-amber-400 flex items-center justify-center mx-auto shadow-lg shadow-amber-500/20">
            <Lock className="w-8 h-8 text-amber-400 animate-pulse" />
          </div>
          
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 text-[11px] font-mono uppercase font-bold border border-amber-500/30">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-400" /> Draft Preview Mode
            </span>
            <h2 className="text-2xl font-bold text-amber-200">
              RSVP Registration Is Locked
            </h2>
          </div>
        </div>

        {/* Explanation Body */}
        <div className="p-4 rounded-2xl bg-zinc-900/90 border border-amber-500/20 space-y-3 text-xs sm:text-sm text-zinc-300 leading-relaxed">
          <p>
            This wedding invitation for <strong className="text-amber-300">{invitation.brideName} & {invitation.groomName}</strong> is currently in <strong className="text-white">Private Preview Mode</strong>.
          </p>
          <p className="text-zinc-400 text-xs">
            The couple has not yet completed payment and official publication. As a result, guest RSVPs, meal selections, and QR entrance admission passes cannot be issued at this time.
          </p>
        </div>

        {/* Couple Payment Unlock Box */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-950/60 to-zinc-900 border border-amber-500/40 space-y-3 text-xs">
          <div className="flex items-center gap-2 text-amber-300 font-bold">
            <Heart className="w-4 h-4 text-amber-400 fill-amber-400" /> Are You the Bride or Groom?
          </div>
          <p className="text-zinc-300 text-[11px] leading-relaxed">
            To activate guest RSVPs, remove all watermarks, unlock official high-definition card downloads, and enable the QR entrance ticket scanner, complete your <strong>{formattedAmount}</strong> payment.
          </p>

          {!showPaymentInfo ? (
            <button
              onClick={() => setShowPaymentInfo(true)}
              className="w-full py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-zinc-950 font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 cursor-pointer"
            >
              <CreditCard className="w-4 h-4" /> View Payment Instructions ({formattedAmount})
            </button>
          ) : (
            <div className="space-y-2 pt-2 border-t border-amber-500/20 animate-fade-in font-mono text-[11px]">
              <div className="p-2.5 rounded-xl bg-zinc-950/80 border border-amber-500/30 flex justify-between items-center">
                <span>📱 Telebirr:</span>
                <span className="font-bold text-amber-300">0911 23 45 67 (Tadesse M.)</span>
              </div>
              <div className="p-2.5 rounded-xl bg-zinc-950/80 border border-amber-500/30 flex justify-between items-center">
                <span>🏦 CBE Bank:</span>
                <span className="font-bold text-amber-300">1000 4567 8901 2</span>
              </div>
              <p className="text-[10px] text-zinc-400 font-sans pt-1">
                Upload your transfer screenshot at <Link href="/create?step=4" className="text-amber-400 underline hover:text-amber-200">the checkout page</Link> or send to our admin for instant activation.
              </p>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-semibold transition-colors cursor-pointer"
          >
            Close
          </button>
          <Link
            href="/create?step=4"
            className="px-5 py-2.5 rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs transition-colors flex items-center gap-1.5 cursor-pointer shadow-md"
          >
            <CreditCard className="w-3.5 h-3.5" /> Complete Payment
          </Link>
        </div>

      </div>
    </div>
  );
}
