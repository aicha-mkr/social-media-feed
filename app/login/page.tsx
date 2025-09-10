"use client";
import React, { useState } from "react";
import SplitText from "../SplitText";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [burgerOpen, setBurgerOpen] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (!email || !password) {
        throw new Error("Please enter email and password");
      }
      window.localStorage.setItem("smf_user", JSON.stringify({ email }));
      // Show loading overlay for sign in, but don't block navigation
      if (typeof window !== "undefined") {
        document.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      }
      setTimeout(() => router.push("/home"), 350); // let animation play, then navigate
      return;
      router.push("/home");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Login failed";
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#ededed] font-[Poppins,sans-serif]">
      {/* Mobile Burger Menu Header */}
      <header className="sticky top-0 z-50 w-full bg-black md:hidden flex items-center justify-between px-4 py-3">
        <img src="/logo.png" alt="SocialMini Logo" className="h-20 w-auto" />
        <button className="text-white focus:outline-none" onClick={() => setBurgerOpen(v => !v)}>
          <svg width="40" height="40" fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        {burgerOpen && (
          <div className="fixed inset-0 bg-black/80 z-50 flex flex-col items-center justify-center">
            <button className="absolute top-4 right-4 text-white text-3xl" onClick={() => setBurgerOpen(false)}>×</button>
            <nav className="flex flex-col gap-6 text-xl text-white">
              <button onClick={() => { setBurgerOpen(false); if (window.history.length > 1) window.history.back(); else window.location.href = '/home'; }} className="text-white">← Go Back</button>
              <a href="/home" onClick={() => setBurgerOpen(false)}>Home</a>
              <a href="/friends" onClick={() => setBurgerOpen(false)}>Friends</a>
              <a href="/messages" onClick={() => setBurgerOpen(false)}>Messages</a>
              <a href="/notifications" onClick={() => setBurgerOpen(false)}>Notifications</a>
            </nav>
          </div>
        )}
      </header>

      <main className="w-full max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-16">
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          <div className="text-center">
            <img src="/logo.png" alt="SocialMini" className="mx-auto h-32 md:h-40 w-auto mb-8" />
            <h1 className="text-3xl md:text-5xl font-bold leading-tight">
              <SplitText text="Welcome back" />
            </h1>
            <p className="mt-4 text-white/70 md:text-lg">Log in to continue to your feed.</p>
          </div>

          <form onSubmit={handleLogin} className="bg-[#111111] border border-white/10 rounded-2xl p-6 md:p-8 shadow-xl">
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-white/10 text-white p-3 outline-none focus:ring-2 focus:ring-blue-400/40"
                />
              </div>
              <div>
                <label className="block text-sm mb-2">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-white/10 text-white p-3 pr-12 outline-none focus:ring-2 focus:ring-blue-400/40"
                  />
                  <button type="button" className="absolute inset-y-0 right-3 text-white/60" onClick={() => setShowPassword(v => !v)}>
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>
              {error && <div className="text-red-400 text-sm">{error}</div>}
              <button disabled={loading} className="w-full bg-blue-600 hover:bg-blue-500 transition text-white rounded-lg py-3 font-semibold">
                {loading ? "Logging in..." : "Log In"}
              </button>
            </div>
          </form>
        </div>
      </main>

      <footer className="mt-10 w-full border-t border-white/10 bg-black/90 hidden md:block">
        <div className="w-full px-4 py-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 text-sm text-white/70">
          <div>
            <h3 className="text-white/90 font-medium mb-3">About</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white">Company</a></li>
              <li><a href="#" className="hover:text-white">Newsroom</a></li>
              <li><a href="#" className="hover:text-white">Careers</a></li>
              <li><a href="#" className="hover:text-white">Investors</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white/90 font-medium mb-3">Products</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white">SocialMini</a></li>
              <li><a href="#" className="hover:text-white">Messenger</a></li>
              <li><a href="#" className="hover:text-white">Creators</a></li>
              <li><a href="#" className="hover:text-white">Advertise</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white/90 font-medium mb-3">Resources</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white">Help Center</a></li>
              <li><a href="#" className="hover:text-white">Safety</a></li>
              <li><a href="#" className="hover:text-white">Transparency</a></li>
              <li><a href="#" className="hover:text-white">Accessibility</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white/90 font-medium mb-3">Legal</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white">Terms</a></li>
              <li><a href="#" className="hover:text-white">Privacy</a></li>
              <li><a href="#" className="hover:text-white">Cookies</a></li>
              <li><a href="#" className="hover:text-white">Impressum</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
} 