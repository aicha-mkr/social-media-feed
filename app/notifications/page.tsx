"use client";
import React, { useState } from "react";
import GooeyNav from "../../components/GooeyNav";

export default function NotificationsPage() {
  const [burgerOpen, setBurgerOpen] = useState(false);
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#ededed] font-[Poppins,sans-serif]">
      {/* Mobile Burger Menu */}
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
              <a href="/login" onClick={() => setBurgerOpen(false)}>Logout</a>
            </nav>
          </div>
        )}
      </header>
      {/* Desktop Navbar */}
      <header className="sticky top-0 z-50 w-full bg-transparent hidden md:block">
        <div style={{ height: '80px', position: 'relative' }}>
          <GooeyNav
            logo={"/logo.png"}
            logoAlt="SocialMini Logo"
            items={[{ label: "Home", href: "/home" }, { label: "Friends", href: "/friends" }, { label: "Messages", href: "/messages" }, { label: "Notifications", href: "/notifications" }, { label: "Logout", href: "/login" }]}
            particleCount={15}
            particleDistances={[90, 10]}
            particleR={100}
            initialActiveIndex={3}
            animationTime={600}
            timeVariance={300}
            colors={[1, 2, 3, 1, 2, 3, 1, 4]}
          />
        </div>
      </header>
      <main className="max-w-2xl mx-auto py-10 px-4 mt-12 md:mt-24">
        <h1 className="text-3xl font-bold mb-6 text-blue-500">Notifications</h1>
        <div className="space-y-4">
          <div className="bg-[#23272f] rounded-xl p-4 text-white shadow">
            <span className="font-semibold">Alex Kim</span> liked your post.
            <div className="text-xs text-white/40 mt-1">2 minutes ago</div>
          </div>
          <div className="bg-[#23272f] rounded-xl p-4 text-white shadow">
            <span className="font-semibold">Jamie Lee</span> commented: &quot;Great work!&quot;
            <div className="text-xs text-white/40 mt-1">10 minutes ago</div>
          </div>
          <div className="bg-[#23272f] rounded-xl p-4 text-white shadow">
            <span className="font-semibold">Dubai Explorer</span> sent you a friend request.
            <div className="text-xs text-white/40 mt-1">1 hour ago</div>
          </div>
        </div>
      </main>
      <footer className="mt-10 w-full border-t border-white/10 bg-black/90 hidden md:block">
        <div className="w-full px-2 sm:px-4 py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 text-sm text-white/70">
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
              <li><a href="#" className="hover:text-white">Feed</a></li>
              <li><a href="#" className="hover:text-white">Messenger</a></li>
              <li><a href="#" className="hover:text-white">Groups</a></li>
              <li><a href="#" className="hover:text-white">Events</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white/90 font-medium mb-3">Support</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white">Help Center</a></li>
              <li><a href="#" className="hover:text-white">Privacy</a></li>
              <li><a href="#" className="hover:text-white">Terms</a></li>
              <li><a href="#" className="hover:text-white">Contact</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white/90 font-medium mb-3">Community</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white">Forums</a></li>
              <li><a href="#" className="hover:text-white">Developers</a></li>
              <li><a href="#" className="hover:text-white">Blog</a></li>
              <li><a href="#" className="hover:text-white">Support</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
