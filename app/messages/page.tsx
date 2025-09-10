"use client";
import React, { useState } from "react";
import GooeyNav from "../../components/GooeyNav";

export default function MessagesPage() {
  const [openChat, setOpenChat] = useState<string | null>(null);
  const [burgerOpen, setBurgerOpen] = useState(false);
  const messages = [
    {
      id: "alex",
      name: "Alex Kim",
      avatar: "/assets/1.jpg",
      preview: "Hey! 👋",
      chat: [
        { from: "Alex Kim", text: "Hey! 👋", time: "10:01" },
        { from: "You", text: "Salut Alex! Comment ça va?", time: "10:02" },
        { from: "Alex Kim", text: "Super bien, merci!", time: "10:03" }
      ]
    },
    {
      id: "jamie",
      name: "Jamie Lee",
      avatar: "/assets/2.jpg",
      preview: "Let's catch up soon!",
      chat: [
        { from: "Jamie Lee", text: "Let's catch up soon!", time: "09:55" },
        { from: "You", text: "Avec plaisir Jamie!", time: "09:56" }
      ]
    }
  ];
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
            initialActiveIndex={2}
            animationTime={600}
            timeVariance={300}
            colors={[1, 2, 3, 1, 2, 3, 1, 4]}
          />
        </div>
      </header>
      <main className="max-w-2xl mx-auto py-10 px-4 mt-12 md:mt-24">
        <h1 className="text-3xl font-bold mb-6 text-blue-500">Messenger</h1>
        <div className="space-y-4">
          {messages.map(msg => (
            <div key={msg.id}>
              <div
                className={`bg-[#23272f] rounded-xl p-4 flex items-center gap-4 shadow cursor-pointer hover:bg-[#2c3140] transition`}
                onClick={() => setOpenChat(openChat === msg.id ? null : msg.id)}
              >
                <img src={msg.avatar} alt={msg.name} className="w-12 h-12 rounded-full object-cover border-2 border-blue-500" />
                <div>
                  <div className="font-semibold text-white">{msg.name}</div>
                  <div className="text-white/60 text-sm">{msg.preview}</div>
                </div>
              </div>
              {openChat === msg.id && (
                <div className="mt-2 bg-[#18191a] rounded-xl border border-blue-700 p-3">
                  {msg.chat.map((c, idx) => (
                    <div key={idx} className="text-white/80 text-sm mb-1">
                      <span className="font-semibold">{c.from}:</span> {c.text}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </main>
      <footer className="mt-10 w-full border-t border-white/10 bg-black/90 hidden md:block">
        <div className="w-full max-w-7xl mx-auto px-8 py-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10 text-base text-white/80">
          <div>
            <h3 className="text-white font-semibold mb-4 tracking-wide">About</h3>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-blue-400 transition">Company</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Newsroom</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Careers</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Investors</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4 tracking-wide">Products</h3>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-blue-400 transition">Feed</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Messenger</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Groups</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Events</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4 tracking-wide">Support</h3>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-blue-400 transition">Help Center</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Privacy</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Terms</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Contact</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4 tracking-wide">Community</h3>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-blue-400 transition">Blog</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Developers</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Advertise</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Partners</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 mt-8">
          <div className="w-full max-w-7xl mx-auto px-8 h-20 flex flex-col sm:flex-row items-center justify-between text-sm text-white/60">
            <div className="mb-2 sm:mb-0 flex items-center gap-2">
              <img src="/logo.png" alt="SocialMini Logo" className="h-7 w-auto" />
              <span>© {new Date().getFullYear()} SocialMini. Made by Aicha Mokhtar.</span>
            </div>
            <div className="flex items-center gap-6 flex-wrap justify-center">
              <a href="#" className="hover:text-blue-400 transition">Status</a>
              <a href="#" className="hover:text-blue-400 transition">Docs</a>
              <a href="#" className="hover:text-blue-400 transition">API</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
