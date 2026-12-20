"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import confetti from "canvas-confetti";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getTemplateById } from "@/lib/templates";
import { PRICING_PACKAGES, getPackageById } from "@/lib/packages";
import {
  Sparkles, CheckCircle2, Phone, Calendar, MapPin, Smartphone, ShieldCheck,
  Check, Clock, ExternalLink, MessageCircle, Camera, Upload, Trash2,
  ChevronDown, QrCode, Download, User, Mail
} from "lucide-react";
import { generateCouplePassCode, generateQrDataUrl } from "@/lib/qr";
import LiveInvitationMockupScreen from "@/components/mockup/LiveInvitationMockupScreen";
import ModernWeddingDatePicker from "@/components/ui/ModernWeddingDatePicker";

const STORAGE_KEY = "eternalvows_simple_request_v1";
const SUPPORT_PHONE = "+251910015422";

const DESTINATIONS = [
  "Addis Ababa, Ethiopia", "Bishoftu / Kuriftu, Ethiopia", "Hawassa, Ethiopia",
  "Bahir Dar, Ethiopia", "Adama / Nazret, Ethiopia", "Gondar, Ethiopia",
  "Dire Dawa, Ethiopia", "Mekelle, Ethiopia", "Jimma, Ethiopia", "Arba Minch, Ethiopia",
  "Dubai / Abu Dhabi, UAE", "Washington DC / Virginia / MD, USA", "Atlanta, Georgia, USA",
  "Dallas / Houston, Texas, USA", "Los Angeles / California, USA", "Seattle, Washington, USA",
  "Minneapolis / St. Paul, USA", "London, United Kingdom", "Toronto / Calgary, Canada",
  "Frankfurt, Germany", "Stockholm, Sweden", "Other Destination / Worldwide"
];

const HIGHLIGHTS: Record<string, string[]> = {
  basic: ["1 event with Google Map", "5 photos and love story", "Online RSVP and countdown"],
  standard: ["2 events with day timeline", "15 photos and slideshow", "Background wedding music"],
  ultimate: ["Up to 4 events and venues", "100 photos and video teaser", "QR tickets and door scanner"]
};

const COMPARE: { label: string; am: string; v: [string, string, string] }[] = [
  { label: "Events", am: "ፕሮግራሞች", v: ["1 event", "2 events", "Up to 4 events"] },
  { label: "Photos", am: "ፎቶዎች", v: ["5", "15 + slideshow", "100 + video teaser"] },
  { label: "Music", am: "ሙዚቃ", v: ["—", "Included", "Any song"] },
  { label: "RSVP", am: "የመገኘት ማረጋገጫ", v: ["Online RSVP", "Dashboard + Excel", "VIP analytics + family groups"] },
  { label: "QR entrance", am: "የበር QR", v: ["—", "—", "Passes + door scanner"] }
];

const CSS = `
@keyframes rise{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
@keyframes spinSlow{to{transform:rotate(360deg)}}
@keyframes floatY{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
@keyframes drift{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(30px,-24px) scale(1.12)}}
@keyframes shimmer{0%{transform:translateX(-120%)}60%,100%{transform:translateX(120%)}}
@keyframes flow{0%{background-position:0% 0}100%{background-position:200% 0}}
@keyframes pop{0%{transform:scale(.4);opacity:0}70%{transform:scale(1.12)}100%{transform:scale(1);opacity:1}}
@keyframes ping2{0%{box-shadow:0 0 0 0 rgba(168,213,186,.55)}100%{box-shadow:0 0 0 12px rgba(168,213,186,0)}}
.rise{opacity:0;animation:rise .8s cubic-bezier(.2,.7,.2,1) forwards}
.d1{animation-delay:.1s}.d2{animation-delay:.28s}.d3{animation-delay:.46s}.d4{animation-delay:.64s}.d5{animation-delay:.8s}
.ring{animation:spinSlow 60s linear infinite}
.ring2{animation:spinSlow 90s linear infinite reverse}
.orb{animation:drift 12s ease-in-out infinite}
.float-y{animation:floatY 6s ease-in-out infinite}
.flow-line{background:linear-gradient(90deg,#14281F,#2E6B4F,#A8D5BA,#2E6B4F,#14281F);background-size:200% 100%;animation:flow 6s linear infinite}
.pop{animation:pop .6s cubic-bezier(.3,1.4,.5,1) both}
.pulse-dot{animation:ping2 1.8s ease-out infinite}
.lift{transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease}
.lift:hover{transform:translateY(-4px)}
.btn-shine{position:relative;overflow:hidden}
.btn-shine::after{content:"";position:absolute;inset:0;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.35),transparent);animation:shimmer 3s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){.rise,.ring,.ring2,.orb,.float-y,.flow-line,.pop,.pulse-dot,.btn-shine::after{animation:none!important;opacity:1!important}}
`;

const field =
  "w-full px-4 py-3 rounded-xl bg-white border border-[#C6D9CC] text-[#1E2A22] text-sm placeholder:text-[#7C9487] transition focus:outline-none focus:border-[#2E6B4F] focus:ring-4 focus:ring-[#2E6B4F]/20";
const label = "flex items-center gap-1.5 text-[13px] font-semibold text-[#1E2A22] mb-1.5 font-montserrat";

function StepHeader({ n, title, hint, aside }: { n: number; title: string; hint: string; aside?: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 pb-5 mb-5 border-b border-[#DEEAE2]">
      <div className="flex items-start gap-4">
        <span className="mt-0.5 w-9 h-9 shrink-0 rounded-full bg-[#14281F] text-[#A8D5BA] font-italiana text-lg flex items-center justify-center ring-4 ring-[#2E6B4F]/20">
          {n}
        </span>
        <div>
          <h2 className="font-italiana text-2xl text-[#14281F] leading-tight">{title}</h2>
          <p className="text-sm text-[#4B6357] mt-0.5">{hint}</p>
        </div>
      </div>
      {aside}
    </div>
  );
}

function CreatePageContent() {
  const searchParams = useSearchParams();
  const templateParam = searchParams.get("template");
  const packageParam = searchParams.get("package");

  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(templateParam || "boho-botanical");
  const [selectedPackageId, setSelectedPackageId] = useState<string>(packageParam ? packageParam.toLowerCase() : "standard");
  const [showComparison, setShowComparison] = useState(false);

  const selectedTemplate = getTemplateById(selectedTemplateId);
  const selectedPackage = getPackageById(selectedPackageId);

  const [brideName, setBrideName] = useState("");
  const [groomName, setGroomName] = useState("");
  const [weddingDate, setWeddingDate] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [contactPreference, setContactPreference] = useState<"whatsapp" | "call">("whatsapp");
  const [notes, setNotes] = useState("");
  const [customPhoto, setCustomPhoto] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedData, setSubmittedData] = useState<any>(null);
  const [successQrCode, setSuccessQrCode] = useState<string>("");
  const [seconds, setSeconds] = useState(48);

  useEffect(() => {
    document.title = "Create Wedding Invitation • ጥሪ Digital";
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setSeconds((p) => (p > 0 ? p - 1 : 59)), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const p = JSON.parse(saved);
        if (p.brideName) setBrideName(p.brideName);
        if (p.groomName) setGroomName(p.groomName);
        if (p.weddingDate) setWeddingDate(p.weddingDate);
        if (p.phone) setPhone(p.phone);
        if (p.email) setEmail(p.email);
        if (p.city) setCity(p.city);
        if (p.contactPreference) setContactPreference(p.contactPreference);
        if (p.notes) setNotes(p.notes);
        if (p.selectedTemplateId && !templateParam) setSelectedTemplateId(p.selectedTemplateId);
        if (p.selectedPackageId && !packageParam) setSelectedPackageId(p.selectedPackageId);
      }
    } catch { }
  }, [templateParam, packageParam]);

  useEffect(() => {
    if (isSuccess) return;
    if (!brideName && !groomName && !weddingDate && !phone && !email && !city && !notes) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        brideName, groomName, weddingDate, phone, email, city,
        contactPreference, notes, selectedTemplateId, selectedPackageId
      }));
    } catch { }
  }, [brideName, groomName, weddingDate, phone, email, city, contactPreference, notes, selectedTemplateId, selectedPackageId, isSuccess]);

  const clearFormState = () => {
    setBrideName(""); setGroomName(""); setWeddingDate(""); setPhone("");
    setEmail(""); setCity(""); setNotes(""); setCustomPhoto(null);
    try { localStorage.removeItem(STORAGE_KEY); } catch { }
  };

  const readPhoto = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => setCustomPhoto(e.target?.result as string);
    reader.readAsDataURL(file);
  };

  const generateWhatsAppUrl = (orderRef?: string) => {
    const message = `👋 Hello EternalVows Team!%0A%0AI would like to create my wedding invitation with your designer assistance.%0A%0A💍 *Couple:* ${brideName || "Bride"} & ${groomName || "Groom"}%0A📅 *Wedding Date:* ${weddingDate}%0A✨ *Selected Package:* ${selectedPackage.name} (${selectedPackage.price})%0A🎨 *Chosen Theme:* ${selectedTemplate.name}%0A📍 *Location:* ${city}%0A📱 *Contact Phone:* ${phone}%0A${orderRef ? `🔖 *Order Ref:* ${orderRef}%0A` : ""}${notes ? `📝 *Notes:* ${encodeURIComponent(notes)}%0A` : ""}%0APlease assist me with designing and creating our invitation!`;
    return `https://wa.me/${SUPPORT_PHONE}?text=${message}`;
  };

  const buildQr = (snap: any) => {
    const pass = generateCouplePassCode(snap.brideName, snap.groomName, snap.weddingDate);
    const origin = typeof window !== "undefined" ? window.location.origin : "https://tiri-events.com";
    generateQrDataUrl(`${origin}/invitation/demo-${selectedTemplate.id}?ref=${snap.orderRef}&pass=${pass}`, { width: 350 }).then(setSuccessQrCode);
  };

  const handleSubmit = async () => {
    if (!phone.trim()) {
      alert("Please enter your Phone or WhatsApp Number so our design team can contact you!");
      return;
    }
    setIsSubmitting(true);
    const orderRef = `REQ-${Date.now().toString().slice(-6)}`;
    const snap = {
      orderRef,
      brideName: brideName.trim() || selectedTemplate.sampleCoupleEnglish.split(" & ")[0] || "Bride",
      groomName: groomName.trim() || selectedTemplate.sampleCoupleEnglish.split(" & ")[1] || "Groom",
      weddingDate: weddingDate || "September 18, 2026",
      weddingTime: "16:00",
      city: city || "Addis Ababa, Ethiopia",
      phone: phone.trim(),
      email: email.trim(),
      contactPreference,
      notes: notes.trim(),
      packageName: selectedPackage.name,
      packagePrice: selectedPackage.price,
      templateName: selectedTemplate.name,
      whatsappUrl: generateWhatsAppUrl(orderRef)
    };

    const finish = () => {
      setSubmittedData(snap);
      setIsSuccess(true);
      buildQr(snap);
      clearFormState();
      if (contactPreference === "whatsapp") window.open(snap.whatsappUrl, "_blank");
    };

    try {
      await fetch("/api/invitations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          templateId: selectedTemplate.id,
          brideName: snap.brideName,
          groomName: snap.groomName,
          weddingDate: weddingDate || "2026-09-18",
          weddingTime: "16:00",
          venueName: "To be finalized with designer",
          venueAddress: city || "Addis Ababa, Ethiopia",
          contactEmail: email.trim() || `${phone.replace(/\s+/g, "")}@eternalvows.et`,
          contactPhone: phone.trim(),
          paymentAmount: selectedPackage.priceAmount,
          customMessage: notes.trim() || `Assisted creation request for ${selectedPackage.name} plan. Preferred contact: ${contactPreference.toUpperCase()}.`,
          heroImageUrl: customPhoto || selectedTemplate.thumbnail
        })
      });
      finish();
      try { confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } }); } catch { }
    } catch (err) {
      console.error("Submission error:", err);
      finish();
    } finally {
      setIsSubmitting(false);
    }
  };

  const card = "rise d4 bg-white rounded-3xl border border-[#D3E2D8] p-6 sm:p-8 shadow-[0_1px_0_#fff_inset,0_18px_40px_-24px_rgba(20,40,31,0.25)]";

  return (
    <div className="min-h-screen bg-[#EEF4F0] text-[#1E2A22] font-sans selection:bg-[#2E6B4F] selection:text-white flex flex-col overflow-x-clip">
      <style>{CSS}</style>
      <Navbar />

      {isSuccess ? (
        <main className="flex-1 w-full max-w-3xl mx-auto px-4 py-12">
          <div className="rise rounded-[32px] overflow-hidden bg-white border border-[#D3E2D8] shadow-2xl">
            <div className="bg-[#14281F] text-center px-6 pt-10 pb-12 relative">
              <div className="flow-line absolute inset-x-0 bottom-0 h-1.5" />
              <div className="pop pulse-dot w-16 h-16 mx-auto rounded-full bg-[#A8D5BA] text-[#14281F] flex items-center justify-center mb-5">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h1 className="font-italiana text-3xl sm:text-5xl text-white leading-tight">
                {submittedData?.brideName} <span className="text-[#A8D5BA]">&amp;</span> {submittedData?.groomName}
              </h1>
              <p className="mt-3 text-[#C9DDD0] max-w-md mx-auto font-cormorant-garamond text-lg">
                Your request is in. Our designer will reach you on{" "}
                {submittedData?.contactPreference === "whatsapp" ? "WhatsApp" : "a phone call"} within 24 hours.
              </p>
            </div>

            <div className="p-6 sm:p-10 space-y-8">
              <dl className="divide-y divide-[#DEEAE2] text-sm border border-[#DEEAE2] rounded-2xl px-5">
                {[
                  ["Plan", `${submittedData?.packageName} (${submittedData?.packagePrice})`],
                  ["Theme", submittedData?.templateName],
                  ["Wedding date", submittedData?.weddingDate],
                  ["Location", submittedData?.city],
                  ["Your contact", submittedData?.phone],
                  ["Reference", submittedData?.orderRef]
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 py-3">
                    <dt className="text-[#4B6357]">{k}</dt>
                    <dd className="font-semibold text-right">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="text-center space-y-3">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2A6347]">
                  <QrCode className="w-4 h-4" /> Your couple pass ·{" "}
                  {generateCouplePassCode(submittedData?.brideName || "Bride", submittedData?.groomName || "Groom", submittedData?.weddingDate)}
                </div>
                <div className="w-48 h-48 mx-auto bg-white p-3 rounded-2xl border-2 border-[#2E6B4F] flex items-center justify-center">
                  {successQrCode ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={successQrCode} alt="Couple wedding QR code" className="w-full h-full object-contain" />
                  ) : (
                    <QrCode className="w-8 h-8 text-[#2E6B4F] animate-pulse" />
                  )}
                </div>
                <p className="text-sm text-[#4B6357] max-w-sm mx-auto">
                  Share this code with guests or print it on your paper invitations.
                </p>
                {successQrCode && (
                  <button
                    type="button"
                    onClick={() => {
                      const a = document.createElement("a");
                      a.download = `Wedding-Pass-${submittedData?.brideName}-and-${submittedData?.groomName}.png`;
                      a.href = successQrCode;
                      a.click();
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#2E6B4F] text-[#2A6347] hover:bg-[#2E6B4F] hover:text-white text-sm font-semibold transition"
                  >
                    <Download className="w-4 h-4" /> Download QR pass (PNG)
                  </button>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={submittedData?.whatsappUrl || generateWhatsAppUrl(submittedData?.orderRef)}
                  target="_blank" rel="noopener noreferrer"
                  className="px-7 py-3.5 rounded-full bg-[#2E6B4F] hover:bg-[#235640] text-white font-semibold text-sm flex items-center justify-center gap-2 transition"
                >
                  <MessageCircle className="w-5 h-5" /> Chat with your designer
                </a>
                <a
                  href={`tel:${SUPPORT_PHONE}`}
                  className="px-7 py-3.5 rounded-full bg-[#14281F] hover:bg-[#0E1D16] text-white font-semibold text-sm flex items-center justify-center gap-2 transition"
                >
                  <Phone className="w-4 h-4" /> Call our office
                </a>
              </div>

              <div className="pt-5 border-t border-[#DEEAE2] flex justify-center gap-5 text-sm">
                <Link href="/" className="text-[#4B6357] hover:text-[#2A6347] font-semibold">Back to home</Link>
                <button
                  type="button"
                  onClick={() => { setIsSuccess(false); setSubmittedData(null); }}
                  className="text-[#4B6357] hover:text-[#2A6347] font-semibold"
                >
                  Start another request
                </button>
              </div>
            </div>
          </div>
        </main>
      ) : (
        <main className="flex-1 w-full">
          {/* Hero band */}
          <section className="bg-[#14281F] relative overflow-hidden">
            <div className="orb absolute -top-20 left-1/3 w-[360px] h-[360px] rounded-full bg-[#2E6B4F]/30 blur-[110px]" />
            <div className="orb absolute bottom-0 right-1/4 w-[280px] h-[280px] rounded-full bg-[#A8D5BA]/10 blur-[100px]" style={{ animationDelay: "-5s" }} />
            <div className="ring absolute -top-32 -right-32 w-[460px] h-[460px] rounded-full border border-dashed border-[#A8D5BA]/30" />
            <div className="ring2 absolute -top-12 -right-12 w-[300px] h-[300px] rounded-full border border-[#A8D5BA]/20" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 relative">
              <h1 className="rise d1 font-italiana text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.1] max-w-3xl">
                Tell us about your day. We build the invitation.
              </h1>
              <p className="rise d2 mt-5 font-cormorant-garamond text-lg sm:text-xl text-[#C9DDD0] max-w-2xl leading-relaxed">
                Pick a plan, share a few details, and an Ethiopian wedding designer will contact you on WhatsApp or by
                phone within 24 hours to finish it with you.
              </p>
              <ul className="rise d3 mt-7 flex flex-wrap gap-x-8 gap-y-2 text-sm text-[#A8D5BA] font-medium">
                <li className="flex items-center gap-2"><Clock className="w-4 h-4" /> Reply within 24 hours</li>
                <li className="flex items-center gap-2"><ShieldCheck className="w-4 h-4" /> You approve before guests see it</li>
                <li className="flex items-center gap-2"><Sparkles className="w-4 h-4" /> Amharic and English text</li>
              </ul>
            </div>
            <div className="flow-line absolute inset-x-0 bottom-0 h-1.5" />
          </section>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
            {/* Form */}
            <div className="lg:col-span-7 space-y-6">
              {/* Step 1 */}
              <section className={card}>
                <StepHeader
                  n={1}
                  title="Choose your package"
                  hint="Not sure yet? Pick one and decide with your designer."
                  aside={
                    <span className="hidden sm:block text-sm font-bold text-[#2A6347] bg-[#E3EEE7] px-3 py-1 rounded-full whitespace-nowrap">
                      {selectedPackage.price}
                    </span>
                  }
                />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {PRICING_PACKAGES.map((pkg) => {
                    const on = selectedPackageId === pkg.id;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setSelectedPackageId(pkg.id)}
                        aria-pressed={on}
                        className={`lift relative text-left p-4 rounded-2xl border-2 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#2E6B4F]/30 ${on ? "bg-[#14281F] border-[#14281F] text-white shadow-xl -translate-y-1" : "bg-white border-[#D3E2D8] hover:border-[#2E6B4F]"
                          }`}
                      >
                        {pkg.popular && (
                          <span className="absolute -top-2.5 right-3 px-2.5 py-0.5 rounded-full bg-[#A8D5BA] text-[#14281F] text-[11px] font-bold">
                            Popular
                          </span>
                        )}
                        <div className="flex items-center justify-between">
                          <span className="font-montserrat font-bold text-sm">{pkg.name}</span>
                          {on && <Check className="w-4 h-4 text-[#A8D5BA]" />}
                        </div>
                        <span className={`block font-italiana text-2xl mt-1 ${on ? "text-[#A8D5BA]" : "text-[#2A6347]"}`}>{pkg.price}</span>
                        <ul className={`mt-3 pt-3 space-y-1.5 text-xs border-t ${on ? "border-white/15 text-[#D5E4DA]" : "border-[#DEEAE2] text-[#4B6357]"}`}>
                          {(HIGHLIGHTS[pkg.id] || []).map((h) => (
                            <li key={h} className="flex gap-1.5"><Check className="w-3.5 h-3.5 shrink-0 mt-px text-[#2E6B4F]" />{h}</li>
                          ))}
                        </ul>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setShowComparison(!showComparison)}
                  aria-expanded={showComparison}
                  className="mt-5 mx-auto flex items-center gap-1.5 text-sm font-semibold text-[#4B6357] hover:text-[#2A6347] transition"
                >
                  Compare plans in detail
                  <ChevronDown className={`w-4 h-4 transition-transform ${showComparison ? "rotate-180" : ""}`} />
                </button>

                {showComparison && (
                  <div className="rise mt-4 overflow-x-auto rounded-2xl border border-[#DEEAE2]">
                    <table className="w-full text-xs min-w-[460px]">
                      <thead>
                        <tr className="bg-[#E3EEE7] text-[#1E2A22]">
                          <th className="text-left p-3 font-semibold">Feature</th>
                          <th className="p-3 font-semibold">Basic<span className="block font-normal text-[#4B6357]">12,000 ETB</span></th>
                          <th className="p-3 font-semibold">Standard<span className="block font-normal text-[#4B6357]">16,000 ETB</span></th>
                          <th className="p-3 font-semibold">Ultimate VIP<span className="block font-normal text-[#4B6357]">28,500 ETB</span></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#DEEAE2]">
                        {COMPARE.map((r) => (
                          <tr key={r.label}>
                            <td className="p-3 font-semibold">{r.label}<span className="block font-normal text-[#4B6357]">{r.am}</span></td>
                            {r.v.map((c, i) => (
                              <td key={i} className={`p-3 text-center ${i === 1 ? "bg-[#F3F8F5] font-semibold" : ""} ${c === "—" ? "text-[#A3B8AB]" : ""}`}>{c}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>

              {/* Step 2 */}
              <section className={`${card} d5 relative z-20`}>
                <StepHeader n={2} title="Couple and contact details" hint="About a minute to fill. Only your phone number is required." />

                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="bride" className={label}><User className="w-4 h-4 text-[#2E6B4F]" /> Bride&apos;s name</label>
                      <input id="bride" className={field} placeholder="e.g., Bethlehem" value={brideName} onChange={(e) => setBrideName(e.target.value)} />
                    </div>
                    <div>
                      <label htmlFor="groom" className={label}><User className="w-4 h-4 text-[#2E6B4F]" /> Groom&apos;s name</label>
                      <input id="groom" className={field} placeholder="e.g., Dawit" value={groomName} onChange={(e) => setGroomName(e.target.value)} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="relative">
                      <span className={label}><Calendar className="w-4 h-4 text-[#2E6B4F]" /> Wedding date</span>
                      <ModernWeddingDatePicker value={weddingDate} onChange={setWeddingDate} placeholder="Select your wedding date" />
                    </div>
                    <div>
                      <label htmlFor="wedding-city-select" className={label}><MapPin className="w-4 h-4 text-[#2E6B4F]" /> City / country</label>
                      <div className="relative">
                        <select
                          id="wedding-city-select"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className={`${field} appearance-none pr-10 cursor-pointer ${city ? "" : "text-[#7C9487]"}`}
                        >
                          <option value="" disabled>Select city or country</option>
                          {DESTINATIONS.map((d) => <option key={d} value={d}>{d}</option>)}
                        </select>
                        <ChevronDown className="w-4 h-4 text-[#4B6357] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="phone" className={label}><Phone className="w-4 h-4 text-[#2E6B4F]" /> Phone / WhatsApp *</label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm pointer-events-none">🇪🇹</span>
                        <input
                          id="phone" type="tel" required placeholder="0911 23 45 67"
                          value={phone} onChange={(e) => setPhone(e.target.value)}
                          className={`${field} pl-11 border-[#2E6B4F]/70`}
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="email" className={label}><Mail className="w-4 h-4 text-[#2E6B4F]" /> Email (optional)</label>
                      <input id="email" type="email" className={field} placeholder="youremail@gmail.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                  </div>

                  <fieldset>
                    <legend className={label}>How should we reach you?</legend>
                    <div className="inline-flex p-1 rounded-full bg-[#E0EBE4]">
                      {([["whatsapp", "WhatsApp"], ["call", "Phone call"]] as const).map(([val, text]) => (
                        <button
                          key={val} type="button" onClick={() => setContactPreference(val)} aria-pressed={contactPreference === val}
                          className={`px-5 py-2 rounded-full text-sm font-semibold transition ${contactPreference === val ? "bg-[#14281F] text-white shadow" : "text-[#4B6357] hover:text-[#14281F]"
                            }`}
                        >
                          {text}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  {/* Photo */}
                  <div>
                    <span className={`${label} justify-between`}>
                      <span className="flex items-center gap-1.5"><Camera className="w-4 h-4 text-[#2E6B4F]" /> Couple photo (optional)</span>
                      <span className="text-[11px] font-medium text-[#2A6347]">Shows in the live preview</span>
                    </span>
                    {customPhoto ? (
                      <div className="p-3 rounded-2xl border border-[#2E6B4F] bg-[#F3F8F5] flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={customPhoto} alt="Uploaded couple" className="w-14 h-14 rounded-xl object-cover border border-[#2E6B4F]" />
                          <span className="text-sm font-semibold flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-[#2E6B4F]" /> Added to preview
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <label className="px-3.5 py-2 rounded-full bg-[#14281F] hover:bg-[#2E6B4F] text-white text-xs font-semibold cursor-pointer transition">
                            Change
                            <input type="file" accept="image/*" className="hidden" onChange={(e) => readPhoto(e.target.files?.[0])} />
                          </label>
                          <button type="button" onClick={() => setCustomPhoto(null)} aria-label="Remove photo" className="p-2 rounded-full text-[#7C9487] hover:text-[#14281F] hover:bg-[#E3EEE7] transition">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div
                        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                        onDragLeave={() => setIsDragging(false)}
                        onDrop={(e) => { e.preventDefault(); setIsDragging(false); readPhoto(e.dataTransfer.files?.[0]); }}
                        className={`rounded-2xl border-2 border-dashed p-5 text-center transition ${isDragging ? "border-[#2E6B4F] bg-[#E3EEE7]" : "border-[#C6D9CC] bg-[#F3F8F5]/60 hover:border-[#2E6B4F]"
                          }`}
                      >
                        <label className="cursor-pointer block">
                          <Upload className="w-5 h-5 mx-auto text-[#2E6B4F] mb-1.5" />
                          <span className="block text-sm font-semibold">
                            Drop a photo here or <span className="text-[#2A6347] underline underline-offset-2">browse</span>
                          </span>
                          <span className="block text-xs text-[#4B6357] mt-0.5">Prefer WhatsApp? Your designer can collect photos there.</span>
                          <input type="file" accept="image/*" className="hidden" onChange={(e) => readPhoto(e.target.files?.[0])} />
                        </label>
                      </div>
                    )}
                  </div>

                  <div>
                    <label htmlFor="notes" className={label}>Special requests (optional)</label>
                    <textarea
                      id="notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g., Church ceremony at 11 AM and Melse on Saturday. Please use Amharic and English text."
                      className={`${field} leading-relaxed`}
                    />
                  </div>
                </div>
              </section>

              <button
                type="button" disabled={isSubmitting} onClick={handleSubmit}
                className="btn-shine w-full py-4 rounded-2xl bg-[#14281F] hover:bg-[#2E6B4F] text-[#A8D5BA] font-montserrat font-bold text-base flex items-center justify-center gap-2.5 shadow-xl shadow-[#14281F]/25 transition-colors disabled:opacity-60 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#2E6B4F]/40"
              >
                <Sparkles className="w-5 h-5" />
                {isSubmitting ? "Sending your request…" : "Send my invitation request"}
              </button>
              <p className="text-center text-xs text-[#4B6357]">No payment now. Your designer confirms everything with you first.</p>
            </div>

            {/* Preview */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
              <div className="rise d5 flex items-center justify-between gap-3 text-sm font-semibold bg-white rounded-full px-4 py-2 shadow-md border border-[#D3E2D8]">
                <span className="flex items-center gap-2 text-[#14281F]"><Smartphone className="w-4 h-4 text-[#2E6B4F]" /> Live preview</span>
                <span className="text-xs text-[#4B6357] bg-white border border-[#D3E2D8] px-3 py-1 rounded-full">{selectedTemplate.name}</span>
              </div>

              <div className="float-y w-full max-w-[320px] mx-auto bg-[#14281F] rounded-[44px] p-3 ring-4 ring-white shadow-[0_30px_60px_-20px_rgba(20,40,31,0.6)]">
                <div className="w-24 h-4 bg-[#0E1D16] rounded-full mx-auto mb-2" />
                <LiveInvitationMockupScreen
                  themeId={selectedTemplateId}
                  packageId={selectedPackageId}
                  brideName={brideName}
                  groomName={groomName}
                  weddingDate={weddingDate}
                  city={city}
                  notes={notes}
                  customPhoto={customPhoto}
                  seconds={seconds}
                />
                <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between">
                  <Link
                    href={`/invitation/demo-${selectedTemplateId}`}
                    target="_blank" rel="noopener noreferrer"
                    className="text-xs text-[#A8D5BA] hover:text-white font-semibold flex items-center gap-1.5 transition"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> Open full page
                  </Link>
                  <span className="text-[11px] text-[#A8D5BA] border border-[#A8D5BA]/40 px-2.5 py-0.5 rounded-full font-semibold">
                    {selectedPackage.name}
                  </span>
                </div>
              </div>

              <div className="max-w-[320px] mx-auto grid grid-cols-2 gap-2">
                <a
                  href={`https://wa.me/${SUPPORT_PHONE.replace("+", "")}`}
                  target="_blank" rel="noopener noreferrer"
                  className="lift flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[#14281F] hover:bg-[#2E6B4F] text-white text-xs font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" /> Ask on WhatsApp
                </a>
                <a
                  href={`tel:${SUPPORT_PHONE}`}
                  className="lift flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-white border border-[#C6D9CC] text-[#14281F] hover:border-[#2E6B4F] text-xs font-semibold transition-colors"
                >
                  <Phone className="w-4 h-4" /> Call us
                </a>
              </div>
              <p className="text-[11px] text-[#4B6357] leading-relaxed max-w-[320px] mx-auto text-center">
                Sample of the <strong className="text-[#14281F]">{selectedPackage.name}</strong> layout. Your designer adds your real photos, text, music and schedule.
              </p>
            </aside>
          </div>


        </main>
      )}

      <Footer />
    </div>
  );
}

export default function CreatePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#EEF4F0] flex items-center justify-center">
          <div className="text-center space-y-2">
            <Sparkles className="w-8 h-8 text-[#2E6B4F] animate-spin mx-auto" />
            <p className="text-sm font-semibold text-[#4B6357]">Loading wedding creator…</p>
          </div>
        </div>
      }
    >
      <CreatePageContent />
    </Suspense>
  );
}