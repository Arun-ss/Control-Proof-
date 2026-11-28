"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ShieldCheck,
  Lock,
  User,
  ArrowRight,
  ShieldAlert,
  Loader2,
  KeyRound,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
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

      // Store in localStorage for instant client state
      localStorage.setItem("pact_user", JSON.stringify(data.user));

      // Redirect to dashboard
      router.push("/dashboard");
    } catch (err: any) {
      setError("Network connection error. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0A0B0D] text-zinc-100 flex flex-col justify-between selection:bg-emerald-500/20 selection:text-emerald-300">
      {/* Background ambient gradient glow */}
      <div className="fixed inset-0 pointer-events-none flex items-center justify-center overflow-hidden">
        <div className="w-[500px] h-[500px] rounded-full bg-emerald-500/5 blur-[120px]" />
      </div>

      {/* Top simple header */}
      <header className="relative z-10 mx-auto w-full max-w-6xl px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-white/[0.06] border border-white/[0.08] group-hover:border-emerald-400/30 transition-colors">
            <ShieldCheck className="h-4 w-4 text-zinc-200" strokeWidth={1.75} />
          </div>
          <span className="text-[14px] font-semibold tracking-wide text-zinc-100">PACT</span>
        </Link>
        <Link
          href="/"
          className="text-[12.5px] text-zinc-400 hover:text-zinc-200 transition-colors"
        >
          &larr; Back to home
        </Link>
      </header>

      {/* Main Login Card */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-[420px]">
          {/* Box Container */}
          <div className="rounded-xl border border-white/[0.08] bg-[#0E0F12]/90 backdrop-blur-xl p-7 sm:p-8 shadow-2xl shadow-black/60">
            {/* Header / Security Badge */}
            <div className="flex flex-col items-center text-center space-y-2 mb-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-1">
                <Lock className="h-5 w-5" strokeWidth={2} />
              </div>
              <h1 className="text-[19px] font-semibold tracking-tight text-zinc-100">
                Sign In
              </h1>
              <p className="text-[12.5px] text-zinc-400 max-w-[280px]">
                Enter your credentials to access the collaborative threat intelligence network.
              </p>
            </div>

            {/* Error banner */}
            {error && (
              <div className="mb-5 flex items-center gap-2.5 rounded-lg border border-rose-500/20 bg-rose-500/10 p-3 text-[12px] text-rose-300">
                <ShieldAlert className="h-4 w-4 shrink-0 text-rose-400" />
                <span>{error}</span>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-[11.5px] font-medium uppercase tracking-wider text-zinc-400 mb-1.5">
                  Username
                </label>
                <div className="flex items-center gap-2.5 rounded-md border border-white/[0.09] bg-white/[0.02] px-3 h-10 focus-within:border-emerald-500/50 focus-within:bg-white/[0.04] transition-all">
                  <User className="h-4 w-4 text-zinc-500 shrink-0" />
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter username"
                    autoComplete="username"
                    className="w-full bg-transparent text-[13px] text-zinc-100 placeholder:text-zinc-600 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11.5px] font-medium uppercase tracking-wider text-zinc-400 mb-1.5">
                  Password
                </label>
                <div className="flex items-center gap-2.5 rounded-md border border-white/[0.09] bg-white/[0.02] px-3 h-10 focus-within:border-emerald-500/50 focus-within:bg-white/[0.04] transition-all">
                  <KeyRound className="h-4 w-4 text-zinc-500 shrink-0" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    autoComplete="current-password"
                    className="w-full bg-transparent text-[13px] text-zinc-100 placeholder:text-zinc-600 outline-none"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 rounded-md bg-white text-zinc-950 font-medium h-10 text-[13px] hover:bg-zinc-200 active:scale-[0.99] transition-all disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    <>
                      Sign In
                      <ArrowRight className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-5 text-center text-[11.5px] text-zinc-600 border-t border-white/[0.04]">
        PACT Security Network &bull; Cryptographic Zero-Knowledge Threat Collaboration
      </footer>
    </div>
  );
}

