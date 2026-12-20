"use client";

import { useState } from "react";
import { Gift, X, Copy, Check, Heart, Building, Wallet, Sparkles } from "lucide-react";

interface CashBlessingModalProps {
  brideName: string;
  groomName: string;
  isOpen: boolean;
  onClose: () => void;
  giftInfo?: string | null;
}

export default function CashBlessingModal({
  brideName,
  groomName,
  isOpen,
  onClose,
  giftInfo
}: CashBlessingModalProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  if (!isOpen) return null;

  const defaultBlessingDetails = [
    {
      type: "Telebirr Blessing",
      icon: Wallet,
      accountName: `${brideName} & ${groomName}`,
      number: "+251 911 234 567",
      color: "bg-amber-500/10 text-amber-600 border-amber-500/30"
    },
    {
      type: "Commercial Bank of Ethiopia (CBE)",
      icon: Building,
      accountName: `${brideName} & ${groomName} Wedding Account`,
      number: "1000 4892 1092",
      color: "bg-purple-500/10 text-purple-600 border-purple-500/30"
    },
    {
      type: "Bank of Abyssinia",
      icon: Building,
      accountName: `${groomName} & ${brideName}`,
      number: "8472 9012 3341",
      color: "bg-blue-500/10 text-blue-600 border-blue-500/30"
    }
  ];

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-6 text-[#111827] font-sans">
        
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#E6F7F5] text-[#00A88F] flex items-center justify-center border border-[#00A88F]/30">
              <Gift className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-[#111827]">
                Gift & Cash Blessings
              </h3>
              <p className="text-xs text-slate-500">
                Send your digital love & blessings to {brideName} & {groomName}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Custom Host Message */}
        {giftInfo ? (
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs leading-relaxed font-medium">
            <Sparkles className="w-4 h-4 text-amber-600 inline mr-1.5" />
            {giftInfo}
          </div>
        ) : (
          <p className="text-xs text-slate-600 leading-relaxed">
            Your presence at our wedding is the greatest gift of all! However, if you wish to honor us with a cash blessing or gift, you can use any of the accounts below:
          </p>
        )}

        {/* Payment Account Cards */}
        <div className="space-y-3">
          {defaultBlessingDetails.map((acc, idx) => {
            const IconComp = acc.icon;
            const isCopied = copiedField === acc.type;

            return (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3 hover:border-[#00A88F] transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${acc.color}`}>
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-slate-800">
                      {acc.type}
                    </span>
                    <span className="block text-xs font-semibold text-[#00A88F] font-mono mt-0.5">
                      {acc.number}
                    </span>
                    <span className="block text-[10px] text-slate-400">
                      {acc.accountName}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => handleCopy(acc.number, acc.type)}
                  className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-100 transition-colors flex items-center gap-1.5 shrink-0"
                >
                  {isCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-600 text-[11px]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-500" />
                      <span className="text-[11px]">Copy</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Footer Note */}
        <div className="pt-2 text-center text-xs text-slate-400 flex items-center justify-center gap-1">
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          Thank you for being part of our special celebration!
        </div>
      </div>
    </div>
  );
}
