"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Image as ImageIcon, Sparkles, Check, Lock, Maximize2, X, Eye } from "lucide-react";
import { InvitationData } from "@/types/invitation";
import { getTemplateById } from "@/lib/templates";
import { generateQrDataUrl, generateCouplePassCode } from "@/lib/qr";

interface DigitalCardGeneratorProps {
  data: InvitationData;
  onImageGenerated?: (dataUri: string) => void;
  showDownloadButton?: boolean;
  isDownloadDisabled?: boolean;
  disabledTooltip?: string;
  onDisabledClick?: () => void;
  isWatermarked?: boolean;
}

export default function DigitalCardGenerator({
  data,
  onImageGenerated,
  showDownloadButton = true,
  isDownloadDisabled = false,
  disabledTooltip,
  onDisabledClick,
  isWatermarked = false
}: DigitalCardGeneratorProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [dataUrl, setDataUrl] = useState<string | null>(null);
  const [downloaded, setDownloaded] = useState(false);
  const [showZoomModal, setShowZoomModal] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const template = getTemplateById(data.templateId || "royal-gold");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = 1080;
    const height = 1920;
    canvas.width = width;
    canvas.height = height;

    const drawCanvas = (coupleImg?: HTMLImageElement | null, qrImg?: HTMLImageElement | null) => {
      // 1. Draw Background based on template
      if (data.templateId === "royal-gold") {
        const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
        bgGrad.addColorStop(0, "#0F172A");
        bgGrad.addColorStop(0.5, "#1E293B");
        bgGrad.addColorStop(1, "#090D16");
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, width, height);

        // Gold ornate borders
        ctx.strokeStyle = "#D97706";
        ctx.lineWidth = 12;
        ctx.strokeRect(40, 40, width - 80, height - 80);
        ctx.strokeStyle = "#F59E0B";
        ctx.lineWidth = 4;
        ctx.strokeRect(60, 60, width - 120, height - 120);

        ctx.fillStyle = "rgba(217, 119, 6, 0.05)";
        ctx.fillRect(70, 70, width - 140, height - 140);
      } else if (data.templateId === "boho-botanical") {
        const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
        bgGrad.addColorStop(0, "#14532D");
        bgGrad.addColorStop(0.6, "#064E3B");
        bgGrad.addColorStop(1, "#022C22");
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, width, height);

        ctx.strokeStyle = "#D4A373";
        ctx.lineWidth = 8;
        ctx.strokeRect(50, 50, width - 100, height - 100);
      } else if (data.templateId === "modern-minimal") {
        ctx.fillStyle = "#09090B";
        ctx.fillRect(0, 0, width, height);

        ctx.strokeStyle = "#E4E4E7";
        ctx.lineWidth = 6;
        ctx.strokeRect(40, 40, width - 80, height - 80);
      } else {
        // Midnight Starry
        const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
        bgGrad.addColorStop(0, "#1E1B4B");
        bgGrad.addColorStop(0.7, "#0F172A");
        bgGrad.addColorStop(1, "#030712");
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, width, height);

        // Stars
        ctx.fillStyle = "#F59E0B";
        for (let i = 0; i < 70; i++) {
          const sx = (Math.sin(i * 99) * 0.5 + 0.5) * width;
          const sy = (Math.cos(i * 33) * 0.5 + 0.5) * height;
          const sr = (i % 3) + 1;
          ctx.beginPath();
          ctx.arc(sx, sy, sr, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.strokeStyle = "#F59E0B";
        ctx.lineWidth = 6;
        ctx.strokeRect(50, 50, width - 100, height - 100);
      }

      ctx.textAlign = "center";

      // 2. Header text
      ctx.font = "bold 28px Georgia, 'Nyala', serif";
      ctx.fillStyle = "#D4D4D8";
      ctx.fillText("TOGETHER WITH THEIR FAMILIES", width / 2, 190);

      ctx.font = "italic 40px Georgia, 'Nyala', serif";
      ctx.fillStyle = "#F59E0B";
      ctx.fillText("We Are Getting Married", width / 2, 260);

      // Decorative divider
      ctx.beginPath();
      ctx.moveTo(width / 2 - 160, 295);
      ctx.lineTo(width / 2 + 160, 295);
      ctx.strokeStyle = "#D97706";
      ctx.lineWidth = 2;
      ctx.stroke();

      let namesStartY = 470;
      let dateStartY = 850;

      // 3. Draw Couple Photo Cameo if available
      if (coupleImg && coupleImg.width > 0) {
        const photoY = 470;
        const radius = 145;

        ctx.save();
        ctx.beginPath();
        ctx.arc(width / 2, photoY, radius, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();

        // Calculate aspect fill
        const imgRatio = coupleImg.width / coupleImg.height;
        let drawW = radius * 2;
        let drawH = radius * 2;
        let drawX = width / 2 - radius;
        let drawY = photoY - radius;

        if (imgRatio > 1) {
          drawW = drawH * imgRatio;
          drawX = width / 2 - drawW / 2;
        } else {
          drawH = drawW / imgRatio;
          drawY = photoY - drawH / 2;
        }

        ctx.drawImage(coupleImg, drawX, drawY, drawW, drawH);
        ctx.restore();

        // Gold ornate cameo rings
        ctx.beginPath();
        ctx.arc(width / 2, photoY, radius + 6, 0, Math.PI * 2);
        ctx.strokeStyle = "#F59E0B";
        ctx.lineWidth = 6;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(width / 2, photoY, radius + 12, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(217, 119, 6, 0.4)";
        ctx.lineWidth = 2;
        ctx.stroke();

        namesStartY = 700;
        dateStartY = 1000;
      }

      // 4. Bride & Groom Names
      ctx.font = "bold 90px 'Great Vibes', 'Playfair Display', 'Nyala', Georgia, cursive";
      ctx.fillStyle = "#F7E7CE";
      ctx.fillText(data.brideName || "Bride Name", width / 2, namesStartY);

      ctx.font = "italic 44px Georgia, serif";
      ctx.fillStyle = "#F59E0B";
      ctx.fillText("&", width / 2, namesStartY + 75);

      ctx.font = "bold 90px 'Great Vibes', 'Playfair Display', 'Nyala', Georgia, cursive";
      ctx.fillStyle = "#F7E7CE";
      ctx.fillText(data.groomName || "Groom Name", width / 2, namesStartY + 160);

      // Separator
      ctx.font = "28px sans-serif";
      ctx.fillStyle = "#F59E0B";
      ctx.fillText("✦  ✧  ✦", width / 2, namesStartY + 230);

      // 5. Date & Time
      const formattedDate = data.weddingDate
        ? new Date(data.weddingDate).toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })
        : "September 18, 2026";

      ctx.font = "bold 40px Georgia, 'Nyala', serif";
      ctx.fillStyle = "#FEF3C7";
      ctx.fillText(formattedDate.toUpperCase(), width / 2, dateStartY);

      ctx.font = "30px 'Nyala', sans-serif";
      ctx.fillStyle = "#E2E8F0";
      ctx.fillText(`AT ${data.weddingTime || "4:00 PM"}`, width / 2, dateStartY + 60);

      // 6. Venue
      ctx.font = "bold 36px Georgia, 'Nyala', serif";
      ctx.fillStyle = "#F59E0B";
      ctx.fillText(data.venueName || "The Grand Pavilion", width / 2, dateStartY + 150);

      ctx.font = "26px 'Nyala', sans-serif";
      ctx.fillStyle = "#CBD5E1";
      ctx.fillText(data.venueAddress || "Addis Ababa, Ethiopia", width / 2, dateStartY + 200);

      // 7. Custom Message / Story (Supports Amharic and Latin scripts)
      if (data.customMessage) {
        ctx.font = "italic 24px 'Nyala', 'Abyssinica SIL', Georgia, sans-serif";
        ctx.fillStyle = "#94A3B8";
        ctx.fillText(`"${data.customMessage.slice(0, 65)}"`, width / 2, dateStartY + 280);
      }

      // 8. RSVP Callout Footer with Real Embedded Scannable QR Code
      const footerY = 1520;
      const footerH = 220;
      ctx.fillStyle = "rgba(0, 0, 0, 0.65)";
      ctx.fillRect(80, footerY, width - 160, footerH);

      ctx.strokeStyle = "#F59E0B";
      ctx.lineWidth = 3;
      ctx.strokeRect(80, footerY, width - 160, footerH);

      // Draw QR Code White Card on Left
      const qrBoxSize = 170;
      const qrBoxX = 110;
      const qrBoxY = footerY + 25;

      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(qrBoxX, qrBoxY, qrBoxSize, qrBoxSize);
      ctx.strokeStyle = "#D97706";
      ctx.lineWidth = 2;
      ctx.strokeRect(qrBoxX, qrBoxY, qrBoxSize, qrBoxSize);

      if (qrImg) {
        ctx.drawImage(qrImg, qrBoxX + 6, qrBoxY + 6, qrBoxSize - 12, qrBoxSize - 12);
      }

      // Draw RSVP Details on Right Side
      const couplePassCode = generateCouplePassCode(data.brideName || "", data.groomName || "", data.weddingDate);
      const textX = qrBoxX + qrBoxSize + 30;
      ctx.textAlign = "left";

      ctx.font = "bold 26px Georgia, 'Nyala', serif";
      ctx.fillStyle = "#FFFFFF";
      ctx.fillText("SCAN TO VIEW & RSVP ONLINE", textX, footerY + 60);

      ctx.font = "bold 20px monospace";
      ctx.fillStyle = "#F59E0B";
      ctx.fillText(`PASS CODE: ${couplePassCode}`, textX, footerY + 100);

      ctx.font = "18px 'Nyala', sans-serif";
      ctx.fillStyle = "#CBD5E1";
      ctx.fillText("Point your phone camera to open our live digital card", textX, footerY + 138);

      ctx.font = "italic 16px Georgia, serif";
      ctx.fillStyle = "#94A3B8";
      ctx.fillText("ጥሪ (TIRI) LUXURY WEDDINGS • ADDIS ABABA", textX, footerY + 172);

      // Optional Watermark in preview mode
      if (isWatermarked || isDownloadDisabled) {
        ctx.save();
        ctx.translate(width / 2, height / 2);
        ctx.rotate(-Math.PI / 5);
        ctx.font = "bold 60px sans-serif";
        ctx.fillStyle = "rgba(245, 158, 11, 0.12)";
        ctx.textAlign = "center";
        ctx.fillText("SAMPLE DRAFT PREVIEW", 0, -80);
        ctx.fillText("OFFICIAL UNLOCKED AFTER PAYMENT", 0, 80);
        ctx.restore();
      }

      // Export canvas
      try {
        const generatedUrl = canvas.toDataURL("image/png");
        setDataUrl(generatedUrl);
        if (onImageGenerated) {
          onImageGenerated(generatedUrl);
        }
      } catch (err) {
        console.error("Canvas export failed:", err);
      }
    };

    // Asynchronously generate unique QR code and load couple photo
    const renderCard = async () => {
      const targetUrl = typeof window !== "undefined"
        ? `${window.location.origin}/invitation/${data.id || "demo-basic"}`
        : `https://tiri-events.com/invitation/${data.id || "demo-basic"}`;

      let qrImageObj: HTMLImageElement | null = null;
      try {
        const qrDataUri = await generateQrDataUrl(targetUrl, { width: 300 });
        qrImageObj = new Image();
        await new Promise((resolve) => {
          qrImageObj!.onload = resolve;
          qrImageObj!.onerror = resolve;
          qrImageObj!.src = qrDataUri;
        });
      } catch (e) {
        console.error("Failed to generate QR for card canvas:", e);
      }

      if (data.heroImageUrl) {
        const img = new Image();
        if (!data.heroImageUrl.startsWith("/")) {
          img.crossOrigin = "anonymous";
        }
        img.onload = () => {
          drawCanvas(img, qrImageObj);
        };
        img.onerror = () => {
          drawCanvas(null, qrImageObj);
        };
        img.src = data.heroImageUrl;
      } else {
        drawCanvas(null, qrImageObj);
      }
    };

    renderCard();
  }, [data, onImageGenerated, isWatermarked, isDownloadDisabled]);

  const handleDownload = () => {
    if (isDownloadDisabled) {
      onDisabledClick?.();
      return;
    }
    if (!dataUrl) return;
    const link = document.createElement("a");
    link.download = `Wedding-Invitation-${data.brideName || "Bride"}-${data.groomName || "Groom"}.png`;
    link.href = dataUrl;
    link.click();
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      {/* Hidden processing canvas */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Rendered Card Preview Box */}
      <div className="relative group max-w-sm w-full aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl border-2 border-amber-500/40 bg-zinc-950 p-2 transition-transform duration-300 hover:shadow-amber-500/10">
        {dataUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={dataUrl}
            alt="Generated Digital Wedding Invitation Card"
            className="w-full h-full object-contain rounded-xl shadow-inner cursor-pointer"
            onClick={() => setShowZoomModal(true)}
            title="Click to zoom & inspect full card"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-zinc-500 gap-2">
            <ImageIcon className="w-8 h-8 animate-pulse text-amber-500" />
            <span className="text-xs font-medium">Generating HD Invitation Card...</span>
          </div>
        )}

        {/* Top Badges */}
        <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-zinc-950/80 backdrop-blur-md border border-amber-500/40 text-[10px] text-amber-300 font-semibold uppercase tracking-wider flex items-center gap-1 shadow-md">
          <Sparkles className="w-3 h-3 text-amber-400" />
          {template.name}
        </div>

        {isDownloadDisabled && (
          <div className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-amber-500/20 backdrop-blur-md border border-amber-500/50 text-[10px] text-amber-300 font-bold uppercase tracking-wider flex items-center gap-1 shadow-md">
            <Lock className="w-3 h-3 text-amber-400" /> Draft Preview
          </div>
        )}

        {/* Zoom Inspection Overlay Button */}
        {dataUrl && (
          <button
            type="button"
            onClick={() => setShowZoomModal(true)}
            className="absolute bottom-4 right-4 p-2 rounded-xl bg-zinc-900/80 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-700 backdrop-blur-md transition-all flex items-center gap-1 text-[11px] font-semibold shadow-lg group-hover:scale-105"
            title="Inspect in full size"
          >
            <Maximize2 className="w-3.5 h-3.5 text-amber-400" /> Zoom
          </button>
        )}
      </div>

      {/* Download Action Section */}
      {showDownloadButton && dataUrl && (
        <div className="relative flex flex-col items-center gap-2 group w-full max-w-sm">
          {isDownloadDisabled ? (
            /* DISABLED / LOCKED BUTTON (BEFORE PAYMENT) */
            <div
              className="relative w-full"
              onMouseEnter={() => setShowTooltip(true)}
              onMouseLeave={() => setShowTooltip(false)}
            >
              <button
                type="button"
                onClick={onDisabledClick}
                className="w-full py-3.5 px-4 rounded-2xl bg-zinc-900/90 hover:bg-zinc-800 border-2 border-amber-500/30 hover:border-amber-500/60 text-zinc-300 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all shadow-lg group/btn"
              >
                <div className="w-5 h-5 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0">
                  <Lock className="w-3 h-3 text-amber-400 group-hover/btn:scale-110 transition-transform" />
                </div>
                <span>Download Official Card (Locked)</span>
              </button>

              {/* Floating Tooltip Alert on Hover */}
              <div
                className={`absolute -top-16 left-1/2 -translate-x-1/2 transition-all duration-300 z-40 w-72 pointer-events-none ${
                  showTooltip
                    ? "opacity-100 transform -translate-y-1"
                    : "opacity-0 transform translate-y-1"
                }`}
              >
                <div className="px-3.5 py-2.5 rounded-2xl bg-zinc-950 text-white border-2 border-amber-500 shadow-2xl text-[11px] text-center font-sans space-y-1 backdrop-blur-md">
                  <p className="font-bold text-amber-300 flex items-center justify-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-amber-400" /> Make Payment to Unlock Card
                  </p>
                  <p className="text-zinc-300 text-[10px] leading-tight">
                    {disabledTooltip ||
                      "Make payment (1,500 ETB) and see what the card looks like in full HD without watermark!"}
                  </p>
                </div>
                <div className="w-2.5 h-2.5 bg-zinc-950 border-r-2 border-b-2 border-amber-500 rotate-45 mx-auto -mt-1.5" />
              </div>
            </div>
          ) : (
            /* ENABLED / UNLOCKED BUTTON (AFTER PAYMENT) */
            <button
              type="button"
              onClick={handleDownload}
              className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-zinc-950 font-bold text-xs shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2 uppercase tracking-wider font-mono cursor-pointer"
            >
              {downloaded ? (
                <>
                  <Check className="w-4 h-4 text-zinc-950" />
                  <span>Card Downloaded!</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 text-zinc-950" />
                  <span>Download Official HD Card (PNG)</span>
                </>
              )}
            </button>
          )}

          {isDownloadDisabled && (
            <p className="text-[11px] text-slate-500 text-center font-sans flex items-center justify-center gap-1">
              <Lock className="w-3 h-3 text-amber-500" /> Hover or click to see how to unlock & download
            </p>
          )}
        </div>
      )}

      {/* FULLSCREEN ZOOM INSPECTION MODAL */}
      {showZoomModal && dataUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/90 backdrop-blur-md">
          <div className="relative max-w-xl w-full max-h-[92vh] flex flex-col items-center bg-zinc-900 border border-amber-500/40 rounded-3xl p-4 shadow-2xl">
            <div className="w-full flex items-center justify-between pb-3 border-b border-zinc-800 text-xs">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span className="font-bold text-white">Full HD Card Inspection</span>
                {isDownloadDisabled && (
                  <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 text-[10px] font-mono uppercase font-bold">
                    Draft Preview
                  </span>
                )}
              </div>
              <button
                onClick={() => setShowZoomModal(false)}
                className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-3 w-full flex justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={dataUrl}
                alt="Full HD Invitation Card"
                className="max-h-[75vh] w-auto object-contain rounded-xl shadow-2xl border border-zinc-700"
              />
            </div>

            <div className="w-full pt-3 border-t border-zinc-800 flex justify-between items-center text-xs">
              <span className="text-zinc-400 text-[11px]">
                {isDownloadDisabled
                  ? "🔒 Full high-resolution unlocked upon payment submission"
                  : "✅ High-resolution PNG format ready for download"}
              </span>
              <button
                onClick={() => setShowZoomModal(false)}
                className="px-4 py-1.5 rounded-xl bg-zinc-800 text-white font-semibold hover:bg-zinc-700 text-xs"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
