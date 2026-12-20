"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Heart, ShieldCheck, Lock, User, ArrowRight, Eye, EyeOff, AlertCircle } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Invalid username or password.");
        setLoading(false);
        return;
      }

      // Persist auth token in localStorage as well
      localStorage.setItem("tiri_admin_auth", "true");
      localStorage.setItem("tiri_admin_user", data.user?.username || username);

      // Redirect to the admin dashboard
      router.push("/admin");
      router.refresh();
    } catch (err) {
      console.error(err);
      setError("Network error. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0E0F0D] text-white flex flex-col justify-center items-center p-4 relative overflow-hidden font-sans">
      {/* Background ambient gold glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[550px] h-[550px] bg-[#B49A4E]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />

      {/* Main Login Card */}
      <div className="w-full max-w-md relative z-10">
        <div className="rounded-3xl bg-[#171815]/95 border border-[#B49A4E]/30 p-8 shadow-2xl backdrop-blur-xl">
          
          {/* Brand Header */}
          <div className="text-center space-y-3 mb-8">
            <div className="inline-flex items-center justify-center">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#C9A24B] via-[#B49A4E] to-[#80621E] flex items-center justify-center text-white shadow-lg shadow-amber-500/25">
                <Heart className="w-7 h-7 fill-white text-white" />
              </div>
            </div>
            
            <div>
              <span className="font-serif text-2xl tracking-wide text-white block">
                ጥሪ <span className="text-[#C9A24B] font-sans text-xs uppercase tracking-widest font-bold">Digital</span>
              </span>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 mt-2 rounded-full bg-[#B49A4E]/15 border border-[#B49A4E]/30 text-[#C9A24B] text-[11px] font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" /> Super Admin Portal
              </div>
            </div>

            <p className="text-xs text-zinc-400 max-w-xs mx-auto pt-1">
              Sign in to manage client wedding requests, verify Telebirr/CBE payments, and dispatch live invitations.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-3.5 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2.5 animate-shake">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-bold mb-1.5">
                Username or Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin or admin@tiridigital.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-zinc-900/90 border border-zinc-700/80 focus:border-[#C9A24B] focus:ring-1 focus:ring-[#C9A24B] text-white text-xs outline-none transition-all placeholder:text-zinc-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-bold mb-1.5">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-10 py-3 rounded-xl bg-zinc-900/90 border border-zinc-700/80 focus:border-[#C9A24B] focus:ring-1 focus:ring-[#C9A24B] text-white text-xs outline-none transition-all placeholder:text-zinc-600"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-zinc-500 hover:text-zinc-300"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#C9A24B] to-[#B49A4E] hover:from-[#B49A4E] hover:to-[#9C823B] text-zinc-950 font-bold text-xs uppercase tracking-widest transition-all shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-zinc-950 border-t-transparent rounded-full animate-spin" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <span>Sign In to Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Credential Hint Box */}
          <div className="mt-6 p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 text-[11px] text-zinc-400 space-y-1">
            <div className="flex items-center justify-between text-zinc-300 font-mono">
              <span>Default User:</span>
              <span className="text-[#C9A24B] font-bold">admin</span>
            </div>
            <div className="flex items-center justify-between text-zinc-300 font-mono">
              <span>Default Pass:</span>
              <span className="text-[#C9A24B] font-bold">admin123</span>
            </div>
          </div>
        </div>

        {/* Return to website link */}
        <div className="text-center mt-6">
          <Link
            href="/"
            className="text-xs text-zinc-500 hover:text-[#C9A24B] transition-colors inline-flex items-center gap-1.5"
          >
            ← Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}

