"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DigitalCardGenerator from "@/components/invitation/DigitalCardGenerator";
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Clock,
  Mail,
  ExternalLink,
  Eye,
  Send,
  Sparkles,
  Inbox,
  QrCode,
  Copy,
  Check,
  Share2,
  Smartphone,
  PhoneCall,
  MessageSquare,
  LogOut
} from "lucide-react";

// WhatsApp Logo SVG
function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-5.805 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
    </svg>
  );
}

// Telegram Logo SVG
function TelegramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

// Clean phone helper for WhatsApp
function cleanPhoneNumber(phone?: string): string {
  if (!phone) return "";
  let digits = phone.replace(/[^0-9]/g, "");
  if (digits.startsWith("0")) {
    digits = "251" + digits.slice(1);
  }
  return digits;
}

// Format message for WhatsApp, Telegram, Email, and Copy
function buildApprovalMessage(inv: any, origin: string): string {
  const shareableUrl = `${origin}/invitation/${inv.id}`;
  const dashboardUrl = `${origin}/invitation/${inv.id}/dashboard`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(shareableUrl)}`;

  return `🎉 *Your Wedding Invitation is Approved & Live!*

Dear *${inv.brideName} & ${inv.groomName}*,

Great news! Our design team has reviewed and approved your digital wedding invitation card platform order.

🔗 *Shareable Invitation Web Link:*
${shareableUrl}

📊 *Guest Dashboard & Entrance Scanner:*
${dashboardUrl}

📱 *Your Shareable Invitation QR Code:*
${qrUrl}

(Guests can view the wedding itinerary, RSVP with their menu preference, and get directions directly from your invitation link!)

Best Wishes for your Beautiful Wedding Celebration! 💍✨`;
}

export default function AdminConsolePage() {
  const router = useRouter();
  const [authChecking, setAuthChecking] = useState(true);
  const [adminUser, setAdminUser] = useState("admin");

  const [invitations, setInvitations] = useState<any[]>([]);
  const [emailLogs, setEmailLogs] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<"orders" | "emails">("orders");
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [selectedInvitation, setSelectedInvitation] = useState<any>(null);
  const [notifyInvitation, setNotifyInvitation] = useState<any>(null);
  const [customMessage, setCustomMessage] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState("http://localhost:3000");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setOrigin(window.location.origin);
    }
  }, []);

  const fetchData = async () => {
    try {
      const [invRes, emailRes] = await Promise.all([
        fetch("/api/invitations"),
        fetch("/api/emails")
      ]);

      if (invRes.ok) {
        const invs = await invRes.json();
        setInvitations(invs);
      }
      if (emailRes.ok) {
        const emails = await emailRes.json();
        setEmailLogs(emails);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Auth gate check
  useEffect(() => {
    const verifyAuth = async () => {
      try {
        const res = await fetch("/api/admin/login");
        const localAuth = typeof window !== "undefined" ? localStorage.getItem("tiri_admin_auth") : null;

        if (!res.ok && localAuth !== "true") {
          router.replace("/admin/login");
          return;
        }

        const storedUser = localStorage.getItem("tiri_admin_user");
        if (storedUser) setAdminUser(storedUser);

        setAuthChecking(false);
        fetchData();
      } catch {
        router.replace("/admin/login");
      }
    };

    verifyAuth();
  }, [router]);

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } catch (err) {
      console.error(err);
    }
    if (typeof window !== "undefined") {
      localStorage.removeItem("tiri_admin_auth");
      localStorage.removeItem("tiri_admin_user");
    }
    router.replace("/admin/login");
  };

  // When opening notify modal, prepopulate message
  const openNotifyModal = (inv: any) => {
    setNotifyInvitation(inv);
    setCustomMessage(buildApprovalMessage(inv, origin));
    setCopied(false);
  };

  const handleApproveOrReject = async (id: string, action: "APPROVE" | "REJECT") => {
    setIsProcessing(true);
    try {
      const res = await fetch(`/api/invitations/${id}/approve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action })
      });

      if (res.ok) {
        const currentInv = invitations.find((i) => i.id === id) || selectedInvitation;
        setSelectedInvitation(null);
        await fetchData();

        if (action === "APPROVE" && currentInv) {
          // Immediately prompt delivery options: Telegram, WhatsApp, Email, Copy
          openNotifyModal({ ...currentInv, status: "APPROVED" });
        }
      } else {
        alert("Failed to update status");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSendWhatsApp = (inv: any) => {
    const phone = cleanPhoneNumber(inv.contactPhone);
    const text = customMessage || buildApprovalMessage(inv, origin);
    const url = phone
      ? `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
      : `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  const handleSendTelegram = (inv: any) => {
    const text = customMessage || buildApprovalMessage(inv, origin);
    const shareableUrl = `${origin}/invitation/${inv.id}`;
    const url = `https://t.me/share/url?url=${encodeURIComponent(shareableUrl)}&text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  const handleSendEmail = (inv: any) => {
    const subject = `Your Wedding Invitation is Approved & Live! - ${inv.brideName} & ${inv.groomName}`;
    const text = customMessage || buildApprovalMessage(inv, origin);
    const mailto = `mailto:${inv.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    window.location.href = mailto;
  };

  const handleCopyMessage = () => {
    if (!notifyInvitation) return;
    const text = customMessage || buildApprovalMessage(notifyInvitation, origin);
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const filteredInvitations = invitations.filter((inv) => {
    if (filterStatus === "ALL") return true;
    return inv.status === filterStatus;
  });

  if (authChecking) {
    return (
      <div className="min-h-screen bg-[#0E0F0D] flex flex-col items-center justify-center text-white font-sans">
        <div className="w-10 h-10 border-2 border-amber-400 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-xs text-zinc-400 font-mono tracking-wider">Verifying Admin Session...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col font-sans selection:bg-amber-500 selection:text-zinc-950">
      <Navbar />

      <main className="flex-1 py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-8">
        
        {/* Header */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-950 via-zinc-900 to-zinc-950 border border-amber-500/30 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-semibold uppercase">
              <ShieldCheck className="w-4 h-4" /> Platform Admin Review Console
            </div>
            <h1 className="font-serif text-3xl font-bold text-white">
              Invitation Submissions & Dispatch Center
            </h1>
            <p className="text-xs text-zinc-400">
              Review couple orders, verify payment receipts, approve invitations, and notify clients via Telegram, WhatsApp, or Email.
            </p>
          </div>

          {/* Action / Auth Controls & Tab Navigation */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            {/* Tab Navigation */}
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab("orders")}
                className={`px-4 py-2.5 rounded-xl font-semibold text-xs transition-all flex items-center gap-2 ${
                  activeTab === "orders"
                    ? "bg-amber-500 text-zinc-950 shadow-md"
                    : "bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white"
                }`}
              >
                <Clock className="w-4 h-4" /> Invitation Queue ({invitations.length})
              </button>
              <button
                onClick={() => setActiveTab("emails")}
                className={`px-4 py-2.5 rounded-xl font-semibold text-xs transition-all flex items-center gap-2 ${
                  activeTab === "emails"
                    ? "bg-amber-500 text-zinc-950 shadow-md"
                    : "bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white"
                }`}
              >
                <Inbox className="w-4 h-4" /> Email Logs ({emailLogs.length})
              </button>
            </div>

            {/* Admin User Info & Sign Out */}
            <div className="flex items-center gap-3 pl-0 sm:pl-4 sm:border-l border-zinc-800">
              <div className="text-right hidden md:block">
                <div className="text-xs font-bold text-white font-mono">{adminUser}</div>
                <div className="text-[10px] text-emerald-400 flex items-center justify-end gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse" />
                  Super Admin
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="px-3.5 py-2.5 rounded-xl bg-rose-950/70 hover:bg-rose-900 border border-rose-500/30 text-rose-300 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm hover:scale-105"
                title="Sign out of Admin Console"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>

        {/* ORDERS TAB CONTENT */}
        {activeTab === "orders" && (
          <div className="p-6 rounded-3xl bg-zinc-900 border border-amber-500/20 space-y-6">
            
            {/* Filter Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
              <span className="font-serif font-bold text-lg text-white">
                Orders & Submissions
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setFilterStatus("ALL")}
                  className={`px-3 py-1.5 rounded-lg border transition-all ${
                    filterStatus === "ALL" ? "bg-amber-500 text-zinc-950 font-bold" : "bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-white"
                  }`}
                >
                  All ({invitations.length})
                </button>
                <button
                  onClick={() => setFilterStatus("PENDING_REVIEW")}
                  className={`px-3 py-1.5 rounded-lg border transition-all ${
                    filterStatus === "PENDING_REVIEW" ? "bg-amber-500 text-zinc-950 font-bold" : "bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-white"
                  }`}
                >
                  Pending Review ({invitations.filter((i) => i.status === "PENDING_REVIEW").length})
                </button>
                <button
                  onClick={() => setFilterStatus("APPROVED")}
                  className={`px-3 py-1.5 rounded-lg border transition-all ${
                    filterStatus === "APPROVED" ? "bg-amber-500 text-zinc-950 font-bold" : "bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-white"
                  }`}
                >
                  Approved ({invitations.filter((i) => i.status === "APPROVED").length})
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-950">
              <table className="w-full text-left text-xs text-zinc-300">
                <thead className="bg-zinc-900 border-b border-zinc-800 text-amber-300 font-mono uppercase text-[10px]">
                  <tr>
                    <th className="p-4">Couple Names</th>
                    <th className="p-4">Template</th>
                    <th className="p-4">Wedding Date</th>
                    <th className="p-4">Client Contact</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions & Delivery</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800">
                  {filteredInvitations.map((inv) => (
                    <tr key={inv.id} className="hover:bg-zinc-900/50 transition-colors">
                      <td className="p-4 font-bold text-white">
                        <div>{inv.brideName} & {inv.groomName}</div>
                        <span className="text-[10px] font-mono text-zinc-500">ID: {inv.id}</span>
                      </td>
                      <td className="p-4 font-mono text-amber-400">
                        {inv.templateId}
                      </td>
                      <td className="p-4 text-zinc-300">
                        {inv.weddingDate}
                      </td>
                      <td className="p-4 space-y-0.5">
                        <div className="text-zinc-300 flex items-center gap-1">
                          <Mail className="w-3 h-3 text-amber-400" /> {inv.contactEmail}
                        </div>
                        {inv.contactPhone && (
                          <div className="text-zinc-400 text-[11px] flex items-center gap-1">
                            <PhoneCall className="w-3 h-3 text-emerald-400" /> {inv.contactPhone}
                          </div>
                        )}
                      </td>
                      <td className="p-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            inv.status === "APPROVED"
                              ? "bg-emerald-950 text-emerald-400 border border-emerald-800"
                              : inv.status === "PENDING_REVIEW"
                              ? "bg-amber-950 text-amber-400 border border-amber-800"
                              : "bg-rose-950 text-rose-400 border border-rose-800"
                          }`}
                        >
                          {inv.status}
                        </span>
                      </td>
                      <td className="p-4 text-right space-x-2 whitespace-nowrap">
                        <button
                          onClick={() => setSelectedInvitation(inv)}
                          className="px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 font-semibold hover:bg-amber-500 hover:text-zinc-950 transition-all inline-flex items-center gap-1"
                        >
                          <Eye className="w-3.5 h-3.5" /> Review
                        </button>
                        
                        {/* Notify / Send via Telegram or WhatsApp */}
                        <button
                          onClick={() => openNotifyModal(inv)}
                          className="px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-semibold hover:bg-emerald-500 hover:text-zinc-950 transition-all inline-flex items-center gap-1.5 shadow-sm"
                          title="Send to client via WhatsApp, Telegram, or Email"
                        >
                          <Share2 className="w-3.5 h-3.5 text-emerald-400" /> Send Link
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredInvitations.length === 0 && (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-zinc-500">
                        No invitations found in queue.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* EMAILS TAB CONTENT */}
        {activeTab === "emails" && (
          <div className="p-6 rounded-3xl bg-zinc-900 border border-amber-500/20 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h2 className="font-serif font-bold text-xl text-white">Outbox Email & Notification History</h2>
              <p className="text-xs text-zinc-400">All automated approval messages recorded by the platform.</p>
            </div>
            
            <div className="space-y-4">
              {emailLogs.map((log) => {
                const linkedInv = invitations.find((i) => i.id === log.invitationId);
                return (
                  <div
                    key={log.id}
                    className="p-5 rounded-2xl bg-zinc-950 border border-amber-500/30 space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-2 border-b border-zinc-800 pb-3">
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-amber-400" />
                        <span className="font-bold text-white">To: {log.recipientEmail}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] font-mono text-zinc-500">
                          Sent: {new Date(log.sentAt).toLocaleString()}
                        </span>
                        {linkedInv && (
                          <button
                            onClick={() => openNotifyModal(linkedInv)}
                            className="px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500 hover:text-zinc-950 text-[11px] font-bold flex items-center gap-1 transition-all"
                          >
                            <Share2 className="w-3 h-3" /> Push to Telegram/WhatsApp
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="text-sm font-semibold text-amber-300">
                      Subject: {log.subject}
                    </div>

                    {/* Render HTML preview */}
                    <div
                      className="p-4 rounded-xl bg-white text-zinc-950 text-xs overflow-x-auto max-h-60"
                      dangerouslySetInnerHTML={{ __html: log.bodyHtml }}
                    />
                  </div>
                );
              })}
              {emailLogs.length === 0 && (
                <div className="p-8 text-center text-zinc-500 text-xs">
                  No approval emails sent yet. Approve a pending invitation to test automated email delivery!
                </div>
              )}
            </div>
          </div>
        )}

      </main>

      {/* REVIEW & APPROVE MODAL */}
      {selectedInvitation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/85 backdrop-blur-md">
          <div className="relative w-full max-w-3xl bg-zinc-900 border border-amber-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl text-xs space-y-6 max-h-[90vh] overflow-y-auto">
            
            <div className="flex justify-between items-start border-b border-zinc-800 pb-4">
              <div>
                <span className="px-2.5 py-0.5 rounded bg-amber-500/10 text-amber-400 font-mono text-[10px] uppercase font-bold">
                  Order Review Mode
                </span>
                <h3 className="font-serif text-2xl font-bold text-white mt-1">
                  {selectedInvitation.brideName} & {selectedInvitation.groomName}
                </h3>
              </div>
              <button
                onClick={() => setSelectedInvitation(null)}
                className="px-3 py-1 rounded-lg bg-zinc-800 text-zinc-400 hover:text-white"
              >
                Close
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              <div className="space-y-3">
                <h4 className="font-bold text-amber-300 text-sm">Order & Contact Info</h4>
                <div className="space-y-1.5 text-zinc-300">
                  <p><strong>Contact Email:</strong> {selectedInvitation.contactEmail}</p>
                  <p><strong>Contact Phone:</strong> {selectedInvitation.contactPhone || "N/A"}</p>
                  <p><strong>Wedding Date & Time:</strong> {selectedInvitation.weddingDate} at {selectedInvitation.weddingTime}</p>
                  <p><strong>Venue Name:</strong> {selectedInvitation.venueName}</p>
                  <p><strong>Venue Address:</strong> {selectedInvitation.venueAddress}</p>
                  <p><strong>Template Choice:</strong> {selectedInvitation.templateId}</p>
                  <p><strong>Custom Message:</strong> &quot;{selectedInvitation.customMessage}&quot;</p>
                  
                  {selectedInvitation.paymentScreenshotUrl && (
                    <div className="pt-3 border-t border-zinc-800 space-y-1.5">
                      <span className="text-emerald-400 font-bold block text-xs">Customer Payment Screenshot:</span>
                      <a href={selectedInvitation.paymentScreenshotUrl} target="_blank" rel="noreferrer" className="block group">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={selectedInvitation.paymentScreenshotUrl}
                          alt="Customer Payment Receipt"
                          className="max-h-48 rounded-xl border border-zinc-700 object-contain bg-zinc-950 p-1 group-hover:border-emerald-400 transition-colors"
                        />
                        <span className="text-[10px] text-zinc-400 group-hover:text-emerald-300">Click to open full receipt ↗</span>
                      </a>
                    </div>
                  )}

                  {selectedInvitation.heroImageUrl && (
                    <div className="pt-3 border-t border-zinc-800 space-y-1.5">
                      <span className="text-amber-400 font-bold block text-xs">Couple Portrait (From Relationship to Marriage):</span>
                      <a href={selectedInvitation.heroImageUrl} target="_blank" rel="noreferrer" className="block group">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={selectedInvitation.heroImageUrl}
                          alt="Couple Portrait"
                          className="max-h-48 rounded-xl border border-zinc-700 object-cover bg-zinc-950 p-1 group-hover:border-amber-400 transition-colors"
                        />
                        <span className="text-[10px] text-zinc-400 group-hover:text-amber-300">Click to view full photo ↗</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {/* Live PNG Card Renderer */}
              <div className="space-y-2">
                <h4 className="font-bold text-amber-300 text-sm">Generated PNG Card Asset</h4>
                <DigitalCardGenerator data={selectedInvitation} showDownloadButton={false} />
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-800 flex flex-wrap justify-between gap-4">
              <div className="flex gap-2">
                <Link
                  href={`/invitation/${selectedInvitation.id}`}
                  target="_blank"
                  className="px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-700 text-zinc-300 hover:text-white flex items-center gap-1.5 font-semibold"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> Preview Public Web Page
                </Link>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => handleApproveOrReject(selectedInvitation.id, "REJECT")}
                  disabled={isProcessing}
                  className="px-4 py-2.5 rounded-xl bg-rose-950 border border-rose-700 text-rose-300 font-bold hover:bg-rose-900"
                >
                  Reject Order
                </button>
                <button
                  onClick={() => handleApproveOrReject(selectedInvitation.id, "APPROVE")}
                  disabled={isProcessing}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 text-zinc-950 font-bold shadow-lg hover:scale-105 transition-all flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" /> Approve & Auto-Send Email
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* SEND TO CLIENT MODAL (TELEGRAM, WHATSAPP, EMAIL, COPY) */}
      {notifyInvitation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/85 backdrop-blur-md">
          <div className="relative w-full max-w-2xl bg-zinc-900 border border-emerald-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl text-xs space-y-6 max-h-[90vh] overflow-y-auto">
            
            {/* Header */}
            <div className="flex justify-between items-start border-b border-zinc-800 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-mono text-[10px] uppercase font-bold border border-emerald-500/30">
                    Order Approved & Live
                  </span>
                  <span className="text-zinc-400 text-xs font-mono">
                    ID: {notifyInvitation.id}
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-white mt-1">
                  Notify {notifyInvitation.brideName} & {notifyInvitation.groomName}
                </h3>
                <p className="text-zinc-400 text-xs mt-0.5">
                  Send the approval confirmation and live invitation links directly to the client via their preferred channel.
                </p>
              </div>
              <button
                onClick={() => setNotifyInvitation(null)}
                className="px-3 py-1 rounded-lg bg-zinc-800 text-zinc-400 hover:text-white"
              >
                Close
              </button>
            </div>

            {/* Recipient Contact Card */}
            <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-mono text-zinc-500 font-bold block">
                  Client Contact Details
                </span>
                <div className="flex items-center gap-4 text-xs font-semibold">
                  <span className="text-amber-300 flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5" /> {notifyInvitation.contactEmail}
                  </span>
                  <span className="text-emerald-400 flex items-center gap-1">
                    <PhoneCall className="w-3.5 h-3.5" /> {notifyInvitation.contactPhone || "No phone added"}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href={`/invitation/${notifyInvitation.id}`}
                  target="_blank"
                  className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 text-zinc-300 hover:text-white text-[11px] font-semibold flex items-center gap-1"
                >
                  <ExternalLink className="w-3 h-3" /> View Page
                </Link>
                <Link
                  href={`/invitation/${notifyInvitation.id}/dashboard`}
                  target="_blank"
                  className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 text-zinc-300 hover:text-white text-[11px] font-semibold flex items-center gap-1"
                >
                  <ExternalLink className="w-3 h-3" /> Dashboard
                </Link>
              </div>
            </div>

            {/* One-Click Send Action Buttons */}
            <div className="space-y-2">
              <span className="text-[11px] uppercase font-bold text-zinc-400 block font-mono">
                1-Click Dispatch Channels
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                
                {/* WHATSAPP BUTTON */}
                <button
                  onClick={() => handleSendWhatsApp(notifyInvitation)}
                  className="p-3.5 rounded-2xl bg-[#25D366]/15 hover:bg-[#25D366] text-[#25D366] hover:text-zinc-950 border border-[#25D366]/40 transition-all font-bold flex flex-col items-center justify-center gap-1 shadow-lg group text-center"
                >
                  <div className="flex items-center gap-2">
                    <WhatsAppIcon className="w-5 h-5 text-[#25D366] group-hover:text-zinc-950 transition-colors" />
                    <span className="text-sm">Send WhatsApp</span>
                  </div>
                  <span className="text-[10px] text-zinc-400 group-hover:text-zinc-900 font-mono">
                    {notifyInvitation.contactPhone || "Open Chat"}
                  </span>
                </button>

                {/* TELEGRAM BUTTON */}
                <button
                  onClick={() => handleSendTelegram(notifyInvitation)}
                  className="p-3.5 rounded-2xl bg-[#24A1DE]/15 hover:bg-[#24A1DE] text-[#24A1DE] hover:text-white border border-[#24A1DE]/40 transition-all font-bold flex flex-col items-center justify-center gap-1 shadow-lg group text-center"
                >
                  <div className="flex items-center gap-2">
                    <TelegramIcon className="w-5 h-5 text-[#24A1DE] group-hover:text-white transition-colors" />
                    <span className="text-sm">Send Telegram</span>
                  </div>
                  <span className="text-[10px] text-zinc-400 group-hover:text-blue-100 font-mono">
                    Share to Telegram Chat
                  </span>
                </button>

                {/* EMAIL APP BUTTON */}
                <button
                  onClick={() => handleSendEmail(notifyInvitation)}
                  className="p-3.5 rounded-2xl bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-zinc-950 border border-amber-500/40 transition-all font-bold flex flex-col items-center justify-center gap-1 shadow-lg group text-center"
                >
                  <div className="flex items-center gap-2">
                    <Mail className="w-5 h-5 text-amber-400 group-hover:text-zinc-950 transition-colors" />
                    <span className="text-sm">Open Mail App</span>
                  </div>
                  <span className="text-[10px] text-zinc-400 group-hover:text-zinc-900 font-mono">
                    {notifyInvitation.contactEmail}
                  </span>
                </button>

              </div>
            </div>

            {/* Editable Message Preview */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-zinc-300 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
                  Message Content (Editable):
                </label>
                <button
                  onClick={handleCopyMessage}
                  className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-amber-300 font-bold flex items-center gap-1.5 transition-all text-xs"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied to Clipboard!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Copy Message
                    </>
                  )}
                </button>
              </div>

              <textarea
                rows={9}
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                className="w-full p-4 rounded-2xl bg-zinc-950 border border-zinc-800 text-zinc-200 font-sans text-xs focus:outline-none focus:border-amber-500 leading-relaxed"
              />
              <p className="text-[10px] text-zinc-500">
                Tip: You can edit or personalize this text above, and clicking Send WhatsApp or Telegram will send your edited version!
              </p>
            </div>

            {/* Bottom Actions */}
            <div className="flex justify-between items-center pt-3 border-t border-zinc-800">
              <span className="text-[11px] text-zinc-400">
                Status: <strong className="text-emerald-400 uppercase font-mono">APPROVED & LOGGED</strong>
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => setNotifyInvitation(null)}
                  className="px-5 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-semibold transition-all"
                >
                  Done
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
