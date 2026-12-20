"use client";

import { useState, use, Suspense } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { QrCode, CheckCircle2, AlertTriangle, XCircle, Search, Sparkles, UserCheck } from "lucide-react";

function WeddingScannerContent({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [inputCode, setInputCode] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<any>(null);

  const handleVerifyCode = async (codeToVerify?: string) => {
    const code = codeToVerify || inputCode;
    if (!code.trim()) return;

    setIsScanning(true);
    setScanResult(null);

    try {
      const res = await fetch("/api/guests/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guestCode: code,
          invitationId: id
        })
      });

      const data = await res.json();
      setScanResult(data);
      if (res.ok && data.success) {
        setInputCode("");
      }
    } catch (error) {
      console.error(error);
      setScanResult({
        success: false,
        result: "ERROR",
        message: "Network error processing scan."
      });
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col font-sans selection:bg-amber-500 selection:text-zinc-950">
      <Navbar />

      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-xl mx-auto w-full space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase font-mono">
            <QrCode className="w-4 h-4" /> Wedding Entrance Scanner
          </div>
          <h1 className="font-serif text-3xl font-bold text-white">
            Guest Ticket Verification
          </h1>
          <p className="text-xs text-zinc-400">
            Scan guest QR code or type ticket code to verify door entry.
          </p>
        </div>

        {/* Scanner Simulation Card */}
        <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900 border-2 border-emerald-500/30 shadow-2xl space-y-6 text-center">
          
          <div className="relative aspect-square max-w-xs mx-auto rounded-2xl bg-zinc-950 border-2 border-dashed border-emerald-500/40 flex flex-col items-center justify-center p-6 space-y-4 overflow-hidden group">
            {/* Animated Scanning Bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-300 to-emerald-500 shadow-lg shadow-emerald-500 animate-bounce" />

            <QrCode className="w-20 h-20 text-emerald-400 opacity-60 group-hover:scale-110 transition-transform" />
            <p className="text-xs text-zinc-400 font-mono">
              Ready for Next Guest Ticket Scan
            </p>
          </div>

          {/* Quick Demo Scan Shortcuts */}
          <div className="space-y-2 text-left">
            <label className="block text-[11px] font-mono text-zinc-400 uppercase">
              Quick Test Scanner Codes (Click to scan):
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => {
                  setInputCode("WED-SOPH-ALEX-101");
                  handleVerifyCode("WED-SOPH-ALEX-101");
                }}
                className="px-3 py-1.5 rounded-lg bg-emerald-950 border border-emerald-700 text-emerald-300 text-xs font-mono hover:bg-emerald-900"
              >
                WED-SOPH-ALEX-101 (Valid)
              </button>
              <button
                onClick={() => {
                  setInputCode("WED-SOPH-ALEX-102");
                  handleVerifyCode("WED-SOPH-ALEX-102");
                }}
                className="px-3 py-1.5 rounded-lg bg-amber-950 border border-amber-700 text-amber-300 text-xs font-mono hover:bg-amber-900"
              >
                WED-SOPH-ALEX-102 (Unscanned)
              </button>
            </div>
          </div>

          {/* Manual Code Input Form */}
          <div className="space-y-3 pt-2">
            <div className="relative">
              <input
                type="text"
                placeholder="Enter Ticket Code (e.g. WED-SOPH-ALEX-101)..."
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleVerifyCode()}
                className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-700 text-white font-mono text-sm focus:outline-none focus:border-emerald-400"
              />
              <button
                onClick={() => handleVerifyCode()}
                disabled={isScanning}
                className="absolute right-2 top-2 px-4 py-1.5 rounded-lg bg-emerald-500 text-zinc-950 font-bold text-xs hover:bg-emerald-400 transition-colors"
              >
                {isScanning ? "Scanning..." : "Verify Entry"}
              </button>
            </div>
          </div>
        </div>

        {/* SCAN RESULT DISPLAY BANNER */}
        {scanResult && (
          <div
            className={`p-6 rounded-3xl border-2 space-y-3 animate-in fade-in slide-in-from-bottom-4 duration-300 ${
              scanResult.result === "SUCCESS"
                ? "bg-emerald-950/90 border-emerald-500 text-emerald-100"
                : scanResult.result === "ALREADY_CHECKED_IN"
                ? "bg-amber-950/90 border-amber-500 text-amber-100"
                : "bg-rose-950/90 border-rose-500 text-rose-100"
            }`}
          >
            <div className="flex items-center gap-3">
              {scanResult.result === "SUCCESS" && <CheckCircle2 className="w-8 h-8 text-emerald-400 shrink-0" />}
              {scanResult.result === "ALREADY_CHECKED_IN" && <AlertTriangle className="w-8 h-8 text-amber-400 shrink-0" />}
              {scanResult.result === "INVALID" && <XCircle className="w-8 h-8 text-rose-400 shrink-0" />}

              <div>
                <h3 className="font-serif font-bold text-lg">
                  {scanResult.result === "SUCCESS" && "TICKET VERIFIED - ENTRY ALLOWED!"}
                  {scanResult.result === "ALREADY_CHECKED_IN" && "ALREADY CHECKED IN!"}
                  {scanResult.result === "INVALID" && "INVALID TICKET CODE"}
                </h3>
                <p className="text-xs opacity-90">{scanResult.message}</p>
              </div>
            </div>

            {scanResult.guest && (
              <div className="p-4 rounded-2xl bg-black/40 border border-white/10 text-xs space-y-1 font-mono">
                <div className="font-bold text-white text-sm">{scanResult.guest.name}</div>
                <div>Code: {scanResult.guest.guestCode}</div>
                <div>Seats Reserved: {scanResult.guest.plusOnes} Guest(s)</div>
                <div>Meal Choice: {scanResult.guest.mealPreference || "Standard"}</div>
                {scanResult.guest.dietaryNotes && (
                  <div className="text-amber-300 font-semibold">Dietary Notes: {scanResult.guest.dietaryNotes}</div>
                )}
              </div>
            )}
          </div>
        )}

      </main>

      <Footer />
    </div>
  );
}

export default function WeddingScannerPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center font-mono">
          <div className="text-center space-y-3">
            <Sparkles className="w-8 h-8 text-emerald-500 animate-spin mx-auto" />
            <p className="text-xs text-zinc-400">Loading Scanner...</p>
          </div>
        </div>
      }
    >
      <WeddingScannerContent params={params} />
    </Suspense>
  );
}

