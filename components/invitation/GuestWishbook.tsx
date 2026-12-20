"use client";

import { useState } from "react";
import { MessageSquare, Heart, Send, Sparkles, UserCheck } from "lucide-react";

interface WishItem {
  id: string;
  name: string;
  message: string;
  date: string;
}

const INITIAL_WISHES: WishItem[] = [
  {
    id: "w1",
    name: "Abebe Kebede",
    message: "Wishing you both a lifetime of eternal joy, unconditional love, and endless laughter! 🥂✨",
    date: "2 hours ago"
  },
  {
    id: "w2",
    name: "Bethlehem & Michael",
    message: "Congratulations! May God bless your marriage and union immensely!",
    date: "5 hours ago"
  },
  {
    id: "w3",
    name: "Dr. Samuel Tadesse",
    message: "So thrilled to celebrate your special day with you! Cheers to a bright future together!",
    date: "1 day ago"
  }
];

export default function GuestWishbook() {
  const [wishes, setWishes] = useState<WishItem[]>(INITIAL_WISHES);
  const [guestName, setGuestName] = useState("");
  const [guestMessage, setGuestMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestMessage.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const newWish: WishItem = {
        id: `w-${Date.now()}`,
        name: guestName.trim(),
        message: guestMessage.trim(),
        date: "Just now"
      };
      setWishes([newWish, ...wishes]);
      setGuestName("");
      setGuestMessage("");
      setIsSubmitting(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
    }, 600);
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full font-sans">
      <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl space-y-8 text-[#111827]">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <span className="px-3.5 py-1 rounded-full bg-[#E6F7F5] text-[#00A88F] text-xs font-bold uppercase tracking-wider border border-[#00A88F]/30 inline-flex items-center gap-1.5">
            <MessageSquare className="w-3.5 h-3.5" /> Guest Wishbook & Memories
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
            Leave Your Wishes For The Couple
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
            Share a love note, congratulations, or advice for their new chapter together.
          </p>
        </div>

        {/* Wish Form */}
        <form onSubmit={handleSubmit} className="space-y-4 bg-slate-50 p-5 rounded-2xl border border-slate-200">
          {submitted && (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
              Thank you! Your wish has been added to the memory book.
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Your Name *
              </label>
              <input
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="e.g. Bethlehem & Family"
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs focus:ring-2 focus:ring-[#00A88F] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Your Congratulatory Message *
            </label>
            <textarea
              required
              rows={3}
              value={guestMessage}
              onChange={(e) => setGuestMessage(e.target.value)}
              placeholder="Write your heartfelt message here..."
              className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs focus:ring-2 focus:ring-[#00A88F] focus:outline-none resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#00A88F] hover:bg-[#008B76] text-white text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" />
            {isSubmitting ? "Posting Wish..." : "Post Wishes"}
          </button>
        </form>

        {/* Wishes Feed */}
        <div className="space-y-4 pt-2">
          <h4 className="font-bold text-sm text-slate-700 uppercase tracking-wider flex items-center gap-2">
            <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
            Wishes & Blessings ({wishes.length})
          </h4>

          <div className="space-y-3 max-h-[380px] overflow-y-auto pr-2">
            {wishes.map((w) => (
              <div
                key={w.id}
                className="p-4 rounded-2xl bg-white border border-slate-100 shadow-sm space-y-1.5 text-left hover:border-[#00A88F]/40 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-[#111827] flex items-center gap-1.5">
                    <UserCheck className="w-3.5 h-3.5 text-[#00A88F]" />
                    {w.name}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">
                    {w.date}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  &ldquo;{w.message}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
