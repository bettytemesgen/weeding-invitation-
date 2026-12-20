"use client";

import { useState } from "react";
import { X, Check, QrCode, Sparkles, Send, Download } from "lucide-react";
import { getQrCodeImageUrl } from "@/lib/qr";

interface RsvpModalProps {
  invitationId: string;
  brideName: string;
  groomName: string;
  onClose: () => void;
  onSubmitted?: () => void;
}

export default function RsvpModal({
  invitationId,
  brideName,
  groomName,
  onClose,
  onSubmitted
}: RsvpModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    status: "ATTENDING",
    plusOnes: 1,
    mealPreference: "Beef Filet Mignon",
    dietaryNotes: "",
    songRequest: "",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedGuest, setSubmittedGuest] = useState<{
    guestCode: string;
    name: string;
    plusOnes: number;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/invitations/${invitationId}/rsvp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        const guestData = await res.json();
        setSubmittedGuest(guestData);
        if (onSubmitted) onSubmitted();
      } else {
        alert("Failed to submit RSVP. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const qrUrl = submittedGuest ? getQrCodeImageUrl(submittedGuest.guestCode, 260) : "";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-lg bg-zinc-900 border border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden text-zinc-100 max-h-[90vh] overflow-y-auto">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!submittedGuest ? (
          <div>
            <div className="text-center mb-6">
              <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider">
                RSVP Confirmation
              </span>
              <h3 className="font-serif text-2xl font-bold text-white mt-2">
                Celebrate With {brideName} & {groomName}
              </h3>
              <p className="text-xs text-zinc-400 mt-1">
                Please reply by filling out your attendance details below.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-medium text-zinc-300 mb-1">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Eleanor Vance"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-700 text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-zinc-300 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="eleanor@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-700 text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block font-medium text-zinc-300 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-700 text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <label className="block font-medium text-zinc-300 mb-1">
                  Will You Attend?
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, status: "ATTENDING" })}
                    className={`py-2.5 px-4 rounded-xl font-semibold border flex items-center justify-center gap-2 transition-all ${formData.status === "ATTENDING"
                      ? "bg-amber-500 text-zinc-950 border-amber-400"
                      : "bg-zinc-950 text-zinc-400 border-zinc-700 hover:border-zinc-500"
                      }`}
                  >
                    <Check className="w-4 h-4" /> Joyfully Accepts
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, status: "DECLINED" })}
                    className={`py-2.5 px-4 rounded-xl font-semibold border flex items-center justify-center gap-2 transition-all ${formData.status === "DECLINED"
                      ? "bg-rose-950 text-rose-200 border-rose-600"
                      : "bg-zinc-950 text-zinc-400 border-zinc-700 hover:border-zinc-500"
                      }`}
                  >
                    Regretfully Declines
                  </button>
                </div>
              </div>

              {formData.status === "ATTENDING" && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-medium text-zinc-300 mb-1">
                        Number of Attending Guests
                      </label>
                      <select
                        value={formData.plusOnes}
                        onChange={(e) => setFormData({ ...formData, plusOnes: parseInt(e.target.value) })}
                        className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-700 text-white focus:outline-none focus:border-amber-400"
                      >
                        <option value={1}>1 Guest (Just Me)</option>
                        <option value={2}>2 Guests (+1 Partner)</option>
                        <option value={3}>3 Guests</option>
                        <option value={4}>4 Guests (Family)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-medium text-zinc-300 mb-1">
                        Meal Choice
                      </label>
                      <select
                        value={formData.mealPreference}
                        onChange={(e) => setFormData({ ...formData, mealPreference: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-700 text-white focus:outline-none focus:border-amber-400"
                      >
                        <option value="Beef Filet Mignon">Beef Filet Mignon</option>
                        <option value="Pan-Seared Salmon">Pan-Seared Salmon</option>
                        <option value="Wild Mushroom Risotto (Veg)">Wild Mushroom Risotto (Veg)</option>
                        <option value="Chef Special Kids Plate">Chef Special Kids Plate</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-medium text-zinc-300 mb-1">
                      Song Request for the DJ
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., At Last - Etta James"
                      value={formData.songRequest}
                      onChange={(e) => setFormData({ ...formData, songRequest: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-700 text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="block font-medium text-zinc-300 mb-1">
                  Message for the Couple
                </label>
                <textarea
                  rows={2}
                  placeholder="Share a warm wish or blessing..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-700 text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 text-zinc-950 font-bold text-sm shadow-lg hover:scale-[1.01] transition-transform flex items-center justify-center gap-2 mt-4"
              >
                {isSubmitting ? (
                  "Registering RSVP..."
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Confirm RSVP & Get Entrance QR Ticket
                  </>
                )}
              </button>
            </form>
          </div>
        ) : (
          /* SUCCESS GUEST QR CODE TICKET BADGE */
          <div className="text-center space-y-4 py-2">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
              <Check className="w-6 h-6" />
            </div>

            <h3 className="font-serif text-2xl font-bold text-white">
              RSVP Confirmed, {submittedGuest.name}!
            </h3>

            <p className="text-xs text-zinc-400">
              Your entrance pass with QR code has been generated. Save or screenshot this QR code to present at the venue door scanner.
            </p>

            {/* QR Code Card */}
            <div className="p-4 rounded-2xl bg-white text-zinc-950 max-w-xs mx-auto border-2 border-amber-500 shadow-xl space-y-2">
              <p className="font-serif font-bold text-sm text-zinc-900 uppercase tracking-wide">
                {brideName} & {groomName} Wedding Ticket
              </p>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={qrUrl}
                alt="Entrance QR Code"
                className="w-48 h-48 mx-auto border p-1 rounded-lg"
              />

              <div className="text-center font-mono text-xs font-bold text-zinc-700">
                TICKET CODE: <span className="text-amber-600 font-extrabold">{submittedGuest.guestCode}</span>
              </div>
              <div className="text-[11px] text-zinc-500">
                Admit: {submittedGuest.plusOnes} Guest(s)
              </div>
            </div>

            <div className="flex gap-3 justify-center pt-2">
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-amber-500 text-zinc-950 font-bold text-xs shadow-md hover:bg-amber-400 transition-colors flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" /> Close & Return to Card
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
