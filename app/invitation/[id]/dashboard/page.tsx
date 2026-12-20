"use client";

import { useEffect, useState, use, Suspense } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getQrCodeImageUrl, generateCouplePassCode, generateQrDataUrl } from "@/lib/qr";
import {
  Users,
  CheckCircle2,
  XCircle,
  Clock,
  QrCode,
  Download,
  Plus,
  Search,
  Share2,
  Check,
  Utensils,
  Music,
  BarChart3,
  Calendar,
  ExternalLink,
  Sparkles,
  Printer,
  AlertCircle
} from "lucide-react";

function HostDashboardContent({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [invitation, setInvitation] = useState<any>(null);

  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [showAddGuestModal, setShowAddGuestModal] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<any>(null);
  const [showCouplePassModal, setShowCouplePassModal] = useState(false);
  const [coupleQrUrl, setCoupleQrUrl] = useState<string>("");
  const [copiedCoupleLink, setCopiedCoupleLink] = useState(false);

  // New Guest Form
  const [newGuest, setNewGuest] = useState({
    name: "",
    email: "",
    phone: "",
    status: "ATTENDING",
    plusOnes: 1,
    mealPreference: "Beef Filet Mignon",
    dietaryNotes: ""
  });

  const fetchInvitationData = async () => {
    try {
      const res = await fetch(`/api/invitations/${id}`);
      if (res.ok) {
        const data = await res.json();
        setInvitation(data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInvitationData();
  }, [id]);

  useEffect(() => {
    if (invitation) {
      const origin = typeof window !== "undefined" ? window.location.origin : "https://tiri-events.com";
      const target = `${origin}/invitation/${invitation.id}`;
      generateQrDataUrl(target, { width: 500 }).then(setCoupleQrUrl);
    }
  }, [invitation]);

  const handleAddGuest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGuest.name.trim()) return;

    try {
      const res = await fetch(`/api/invitations/${id}/rsvp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newGuest)
      });

      if (res.ok) {
        setShowAddGuestModal(false);
        setNewGuest({
          name: "",
          email: "",
          phone: "",
          status: "ATTENDING",
          plusOnes: 1,
          mealPreference: "Beef Filet Mignon",
          dietaryNotes: ""
        });
        fetchInvitationData();
      }
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center font-mono">
        <div className="text-center space-y-3">
          <Sparkles className="w-8 h-8 text-amber-500 animate-spin mx-auto" />
          <p className="text-xs text-zinc-400">Loading Host Dashboard...</p>
        </div>
      </div>
    );
  }

  if (!invitation) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center font-sans">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold text-amber-400">Invitation Not Found</h2>
          <Link href="/" className="text-xs text-zinc-400 underline">Return Home</Link>
        </div>
      </div>
    );
  }

  const guests = invitation.guests || [];
  const totalAttending = guests.filter((g: any) => g.status === "ATTENDING").reduce((acc: number, g: any) => acc + g.plusOnes, 0);
  const totalDeclined = guests.filter((g: any) => g.status === "DECLINED").length;
  const totalCheckedIn = guests.filter((g: any) => g.checkedIn).reduce((acc: number, g: any) => acc + g.plusOnes, 0);

  const filteredGuests = guests.filter((g: any) => {
    const matchesSearch = g.name.toLowerCase().includes(searchTerm.toLowerCase()) || g.guestCode.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === "ALL" || g.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col font-sans selection:bg-amber-500 selection:text-zinc-950">
      <Navbar />

      <main className="flex-1 py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-8">
        
        {/* Top Header Banner */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-950 via-zinc-900 to-zinc-950 border border-amber-500/30 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-semibold uppercase">
              Host RSVP & Guest Management
            </div>
            <h1 className="font-serif text-3xl font-bold text-white">
              {invitation.brideName} & {invitation.groomName}&apos;s Wedding
            </h1>
            <p className="text-xs text-zinc-400 flex items-center gap-4">
              <span>📅 {invitation.weddingDate}</span>
              <span>📍 {invitation.venueName}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/invitation/${invitation.id}`}
              className="px-4 py-2.5 rounded-xl bg-zinc-900 border border-amber-500/30 text-amber-300 text-xs font-semibold hover:bg-amber-500/10 transition-colors flex items-center gap-1.5"
            >
              <ExternalLink className="w-3.5 h-3.5" /> View Public Card
            </Link>
            <button
              onClick={() => setShowCouplePassModal(true)}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 text-zinc-950 text-xs font-bold hover:brightness-110 shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <QrCode className="w-3.5 h-3.5 text-black" /> Couple Master QR Pass
            </button>
            <Link
              href={`/invitation/${invitation.id}/scanner`}
              className="px-4 py-2.5 rounded-xl bg-emerald-950 border border-emerald-500/40 text-emerald-300 text-xs font-semibold hover:bg-emerald-900/50 transition-colors flex items-center gap-1.5"
            >
              <QrCode className="w-3.5 h-3.5 text-emerald-400" /> Door Entrance Scanner
            </Link>
          </div>
        </div>

        {/* Draft Mode Warning Banner */}
        {invitation.status !== "APPROVED" && (
          <div className="p-4 sm:p-5 rounded-2xl bg-amber-500/10 border-2 border-amber-500/40 text-amber-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
                <AlertCircle className="w-5 h-5" />
              </span>
              <div>
                <h4 className="font-bold text-sm text-white">Draft Preview Mode — Pending Payment &amp; Approval</h4>
                <p className="text-xs text-zinc-300">
                  Guest RSVPs and ticket scanning are locked until payment (1,500 ETB) is approved by admin.
                </p>
              </div>
            </div>
            <Link
              href="/create?step=4"
              className="px-4 py-2 rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs uppercase tracking-wider shrink-0 transition-all shadow-md"
            >
              Complete Payment
            </Link>
          </div>
        )}

        {/* METRICS & RSVP ANALYTICS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-zinc-900 border border-amber-500/20 space-y-1">
            <div className="flex justify-between items-center text-zinc-400 text-xs">
              <span>Total Confirmed Attending</span>
              <Users className="w-4 h-4 text-amber-400" />
            </div>
            <span className="block text-3xl font-serif font-bold text-amber-300">{totalAttending}</span>
            <span className="text-[10px] text-zinc-500">Confirmed seats reserved</span>
          </div>

          <div className="p-5 rounded-2xl bg-zinc-900 border border-amber-500/20 space-y-1">
            <div className="flex justify-between items-center text-zinc-400 text-xs">
              <span>Venue Entrance Checked-In</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <span className="block text-3xl font-serif font-bold text-emerald-400">{totalCheckedIn}</span>
            <span className="text-[10px] text-zinc-500">Scanned at door on wedding day</span>
          </div>

          <div className="p-5 rounded-2xl bg-zinc-900 border border-amber-500/20 space-y-1">
            <div className="flex justify-between items-center text-zinc-400 text-xs">
              <span>Declined Invitations</span>
              <XCircle className="w-4 h-4 text-rose-400" />
            </div>
            <span className="block text-3xl font-serif font-bold text-rose-400">{totalDeclined}</span>
            <span className="text-[10px] text-zinc-500">Unable to attend</span>
          </div>

          <div className="p-5 rounded-2xl bg-zinc-900 border border-amber-500/20 space-y-1">
            <div className="flex justify-between items-center text-zinc-400 text-xs">
              <span>Unique RSVP Entries</span>
              <BarChart3 className="w-4 h-4 text-amber-400" />
            </div>
            <span className="block text-3xl font-serif font-bold text-white">{guests.length}</span>
            <span className="text-[10px] text-zinc-500">Registered parties</span>
          </div>
        </div>

        {/* GUEST TABLE & CONTROLS */}
        <div className="p-6 rounded-3xl bg-zinc-900 border border-amber-500/20 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl font-bold text-white">Guest List & QR Tickets</h2>
              <p className="text-xs text-zinc-400">View guest RSVPs, meal requests, and issue entrance QR codes.</p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowAddGuestModal(true)}
                className="px-4 py-2 rounded-xl bg-amber-500 text-zinc-950 font-bold text-xs shadow-md hover:bg-amber-400 transition-colors flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Add Guest Manually
              </button>
            </div>
          </div>

          {/* Search & Filters */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between text-xs">
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Search guest by name or QR code..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-zinc-950 border border-zinc-700 text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="flex gap-2 w-full sm:w-auto">
              <button
                onClick={() => setFilterStatus("ALL")}
                className={`px-3 py-1.5 rounded-lg border font-semibold ${
                  filterStatus === "ALL" ? "bg-amber-500 text-zinc-950 border-amber-400" : "bg-zinc-950 text-zinc-400 border-zinc-700"
                }`}
              >
                All ({guests.length})
              </button>
              <button
                onClick={() => setFilterStatus("ATTENDING")}
                className={`px-3 py-1.5 rounded-lg border font-semibold ${
                  filterStatus === "ATTENDING" ? "bg-amber-500 text-zinc-950 border-amber-400" : "bg-zinc-950 text-zinc-400 border-zinc-700"
                }`}
              >
                Attending
              </button>
              <button
                onClick={() => setFilterStatus("DECLINED")}
                className={`px-3 py-1.5 rounded-lg border font-semibold ${
                  filterStatus === "DECLINED" ? "bg-amber-500 text-zinc-950 border-amber-400" : "bg-zinc-950 text-zinc-400 border-zinc-700"
                }`}
              >
                Declined
              </button>
            </div>
          </div>

          {/* Guest Table */}
          <div className="overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-950">
            <table className="w-full text-left text-xs text-zinc-300">
              <thead className="bg-zinc-900 border-b border-zinc-800 text-amber-300 font-mono uppercase text-[10px]">
                <tr>
                  <th className="p-4">Guest Name</th>
                  <th className="p-4">Ticket QR Code</th>
                  <th className="p-4">Attending Seats</th>
                  <th className="p-4">Meal Preference</th>
                  <th className="p-4">Door Check-In</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {filteredGuests.map((g: any) => (
                  <tr key={g.id} className="hover:bg-zinc-900/50 transition-colors">
                    <td className="p-4 font-semibold text-white">
                      <div>{g.name}</div>
                      {g.email && <div className="text-[10px] text-zinc-500">{g.email}</div>}
                    </td>
                    <td className="p-4 font-mono font-bold text-amber-400">
                      {g.guestCode}
                    </td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        g.status === "ATTENDING" ? "bg-emerald-950 text-emerald-400 border border-emerald-800" : "bg-rose-950 text-rose-400 border border-rose-800"
                      }`}>
                        {g.status === "ATTENDING" ? `${g.plusOnes} Seats` : "Declined"}
                      </span>
                    </td>
                    <td className="p-4 text-zinc-400">
                      {g.mealPreference || "Standard"}
                      {g.dietaryNotes && <div className="text-[10px] text-amber-300">{g.dietaryNotes}</div>}
                    </td>
                    <td className="p-4">
                      {g.checkedIn ? (
                        <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-semibold text-[10px] border border-emerald-500/30">
                          Checked In ✓
                        </span>
                      ) : (
                        <span className="text-zinc-500 text-[10px]">Not Scanned Yet</span>
                      )}
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => setSelectedTicket(g)}
                        className="px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[11px] font-semibold hover:bg-amber-500 hover:text-zinc-950 transition-all flex items-center gap-1 inline-flex"
                      >
                        <QrCode className="w-3.5 h-3.5" /> View Ticket
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredGuests.length === 0 && (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-zinc-500">
                      No guests match your criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </main>

      {/* VIEW TICKET MODAL */}
      {selectedTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md">
          <div className="relative w-full max-w-sm bg-white text-zinc-950 rounded-3xl p-6 shadow-2xl border-4 border-amber-500 text-center space-y-4">
            <h3 className="font-serif font-bold text-lg text-zinc-900 uppercase tracking-wide">
              {invitation.brideName} & {invitation.groomName} Ticket
            </h3>
            
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={getQrCodeImageUrl(selectedTicket.guestCode, 280)}
              alt="Guest QR Code"
              className="w-48 h-48 mx-auto border p-1 rounded-xl shadow-md"
            />

            <div className="space-y-1 font-mono text-xs">
              <p className="font-bold text-zinc-900 text-sm">{selectedTicket.name}</p>
              <p className="text-amber-600 font-extrabold text-sm">{selectedTicket.guestCode}</p>
              <p className="text-zinc-500">Admit: {selectedTicket.plusOnes} Guest(s)</p>
            </div>

            <button
              onClick={() => setSelectedTicket(null)}
              className="w-full py-2.5 rounded-xl bg-zinc-900 text-white font-bold text-xs"
            >
              Close Ticket
            </button>
          </div>
        </div>
      )}

      {/* COUPLE MASTER QR PASS MODAL */}
      {showCouplePassModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md">
          <div className="relative w-full max-w-sm bg-white text-zinc-950 rounded-3xl p-6 shadow-2xl border-4 border-amber-500 text-center space-y-4">
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-600 font-bold">
                OFFICIAL COUPLE INVITATION PASS
              </span>
              <h3 className="font-serif font-black text-xl text-zinc-900 uppercase">
                {invitation.brideName} &amp; {invitation.groomName}
              </h3>
              <p className="text-xs text-zinc-600">
                {invitation.venueName} • {invitation.weddingDate}
              </p>
            </div>

            {/* High-Res QR Code */}
            <div className="w-52 h-52 mx-auto bg-white p-2 rounded-2xl border-2 border-amber-400 shadow-md flex items-center justify-center">
              {coupleQrUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={coupleQrUrl}
                  alt="Couple Master QR Code"
                  className="w-full h-full object-contain"
                />
              ) : (
                <QrCode className="w-8 h-8 text-amber-500 animate-spin" />
              )}
            </div>

            <div className="space-y-1 font-mono text-xs">
              <p className="text-amber-700 font-black text-sm tracking-wider">
                PASS: {generateCouplePassCode(invitation.brideName, invitation.groomName, invitation.weddingDate)}
              </p>
              <p className="text-[11px] text-zinc-500">
                Scan to open the couple&apos;s digital wedding invitation page
              </p>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  if (!coupleQrUrl) return;
                  const link = document.createElement("a");
                  link.download = `Wedding-Pass-${invitation.brideName}-and-${invitation.groomName}.png`;
                  link.href = coupleQrUrl;
                  link.click();
                }}
                className="flex-1 py-2.5 rounded-xl bg-amber-500 text-zinc-950 font-bold text-xs shadow hover:bg-amber-400 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> Download Pass
              </button>
              <button
                type="button"
                onClick={() => {
                  const origin = typeof window !== "undefined" ? window.location.origin : "https://tiri-events.com";
                  const target = `${origin}/invitation/${invitation.id}`;
                  navigator.clipboard.writeText(target);
                  setCopiedCoupleLink(true);
                  setTimeout(() => setCopiedCoupleLink(false), 3000);
                }}
                className="px-4 py-2.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-900 font-bold text-xs transition-colors flex items-center gap-1 cursor-pointer"
              >
                {copiedCoupleLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
                {copiedCoupleLink ? "Copied" : "Copy"}
              </button>
            </div>

            <button
              onClick={() => setShowCouplePassModal(false)}
              className="w-full py-2 rounded-xl bg-zinc-900 text-white font-bold text-xs"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* ADD GUEST MODAL */}
      {showAddGuestModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md">
          <div className="relative w-full max-w-md bg-zinc-900 border border-amber-500/30 rounded-3xl p-6 space-y-4 text-xs">
            <h3 className="font-serif text-xl font-bold text-white">Add New Guest to List</h3>
            <form onSubmit={handleAddGuest} className="space-y-3">
              <div>
                <label className="block font-medium text-zinc-300 mb-1">Guest Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Lord Byron"
                  value={newGuest.name}
                  onChange={(e) => setNewGuest({ ...newGuest, name: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-zinc-950 border border-zinc-700 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-zinc-300 mb-1">Number of Seats</label>
                  <select
                    value={newGuest.plusOnes}
                    onChange={(e) => setNewGuest({ ...newGuest, plusOnes: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 rounded-xl bg-zinc-950 border border-zinc-700 text-white"
                  >
                    <option value={1}>1 Seat</option>
                    <option value={2}>2 Seats</option>
                    <option value={3}>3 Seats</option>
                    <option value={4}>4 Seats</option>
                  </select>
                </div>
                <div>
                  <label className="block font-medium text-zinc-300 mb-1">Meal Choice</label>
                  <input
                    type="text"
                    placeholder="e.g., Filet Mignon"
                    value={newGuest.mealPreference}
                    onChange={(e) => setNewGuest({ ...newGuest, mealPreference: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl bg-zinc-950 border border-zinc-700 text-white"
                  />
                </div>
              </div>

              <div className="flex gap-2 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddGuestModal(false)}
                  className="px-4 py-2 rounded-xl bg-zinc-800 text-zinc-400 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 text-zinc-950 font-bold"
                >
                  Add Guest & Issue Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default function HostDashboardPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center font-mono">
          <div className="text-center space-y-3">
            <Sparkles className="w-8 h-8 text-amber-500 animate-spin mx-auto" />
            <p className="text-xs text-zinc-400">Loading Host Dashboard...</p>
          </div>
        </div>
      }
    >
      <HostDashboardContent params={params} />
    </Suspense>
  );
}

