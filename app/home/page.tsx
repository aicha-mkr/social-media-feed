"use client";
import React from "react";

import GooeyNav from "../../components/GooeyNav";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

export type Post = {
  id: string;
  author: string;
  handle: string;
  avatarUrl?: string;
  content: string;
  createdAt: number;
  likes: number;
  likedByMe?: boolean;
  photoUrl?: string;
};

export type Comment = {
  author: string;
  text: string;
  createdAt: number;
};

export type CommentsMap = {
  [postId: string]: Comment[];
};

export default function HomeFeedPage() {
  function handleLogout() {
    window.localStorage.removeItem("smf_user");
    setUser(null);
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("popstate"));
    }
    router.push("/login");
  }
  const router = useRouter();
  // ...existing code...
  const [posts, setPosts] = useState<Post[]>([]);
  const [composer, setComposer] = useState("");
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string>("");
  const [user, setUser] = useState<{ id: string; name: string } | null>(null);
  // Messenger chat state (fix hook order)
  const [openChat, setOpenChat] = useState<string | null>(null);
  const [chatInput, setChatInput] = useState("");
  const [burgerOpen, setBurgerOpen] = useState(false);
  // Comments state: { [postId]: [{author, text, createdAt}] }
  const [comments, setComments] = useState<CommentsMap>(() => {
    try {
      const saved = window.localStorage.getItem("smf_comments");
      if (saved) return JSON.parse(saved);
    } catch {}
    // Pre-populate some comments for demo
    // Use hardcoded IDs for first two posts for demo comments
    return {
      "alex-post": [
        { author: "Jamie Lee", text: "Congrats Alex!", createdAt: Date.now() - 1000 * 60 * 50 },
        { author: "Samir Ben", text: "Good luck! 🚀", createdAt: Date.now() - 1000 * 60 * 40 },
      ],
      "jamie-post": [
        { author: "Alex Kim", text: "Enjoy your coffee!", createdAt: Date.now() - 1000 * 60 * 25 },
      ],
      "dubai-post": [
        { author: "Aicha Mokhtar", text: "Dubai is on my bucket list!", createdAt: Date.now() - 1000 * 60 },
        { author: "Samir Ben", text: "Amazing city!", createdAt: Date.now() - 1000 * 30 },
      ],
    };
  });
  // Comment input state per post
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      const storedUser = window.localStorage.getItem("smf_user") || window.sessionStorage.getItem("smf_user");
      if (!storedUser) {
        router.replace("/login");
        return;
      }
      setUser(JSON.parse(storedUser));
    } catch {}
  }, [router]);

  useEffect(() => {
    const dubaiPost = {
      id: "dubai-post",
      author: "Dubai Explorer",
      handle: "@dubai",
      avatarUrl: "/globe.svg",
      content: "Just visited Dubai! The city is absolutely stunning, full of innovation, luxury, and culture. Highly recommend the Burj Khalifa and the desert safari. 🌆🏜️ #Dubai #Travel",
      createdAt: Date.now() - 1000 * 60 * 2,
      likes: 12,
      likedByMe: false,
      photoUrl: "/dubai.webp"
    };
    const initial: Post[] = [
      {
        id: crypto.randomUUID(),
        author: "Alex Kim",
        handle: "@alex",
        avatarUrl: "/assets/1.jpg",
        content: "Excited to share my new side project! 🚀",
        createdAt: Date.now() - 1000 * 60 * 60,
        likes: 3,
        likedByMe: false,
      },
      dubaiPost,
      {
        id: crypto.randomUUID(),
        author: "Jamie Lee",
        handle: "@jamie",
        avatarUrl: "/assets/2.jpg",
        content: "Coffee + code = perfect morning ☕💻",
        createdAt: Date.now() - 1000 * 60 * 30,
        likes: 5,
        likedByMe: true,
      },
      {
        id: crypto.randomUUID(),
        author: "Samir Ben",
        handle: "@samir",
    avatarUrl: "/vercel.svg", // replaced next.svg with another default avatar
        content: "Quelqu'un veut-il aller jouer au foot ce soir ? ⚽",
        createdAt: Date.now() - 1000 * 60 * 10,
        likes: 2,
        likedByMe: false,
      },
      {
        id: crypto.randomUUID(),
        author: "Lina Morel",
        handle: "@lina",
        avatarUrl: "/vercel.svg",
        content: "J'adore la nouvelle saison de ma série préférée ! 🎬",
        createdAt: Date.now() - 1000 * 60 * 5,
        likes: 7,
        likedByMe: false,
      },
    ];

    try {
      const saved = window.localStorage.getItem("smf_posts");
      let parsed = [];
      if (saved) {
        parsed = JSON.parse(saved);
        if (!Array.isArray(parsed)) parsed = [];
      }
      // Always inject default posts if missing
      const ensurePost = (arr: Post[], post: Post) => arr.some(p => p.id === post.id) ? arr : [...arr, post];
      let merged = parsed;
      initial.forEach(def => {
        merged = ensurePost(merged, def);
      });
      // Ensure Dubai post is always second
      merged = merged.filter(p => p.id !== "dubai-post");
      merged.splice(1, 0, dubaiPost);
      setPosts(merged);
      window.localStorage.setItem("smf_posts", JSON.stringify(merged));
    } catch {
      setPosts(initial);
      window.localStorage.setItem("smf_posts", JSON.stringify(initial));
    }
  }, [router]);

  useEffect(() => {
    try {
      window.localStorage.setItem("smf_posts", JSON.stringify(posts));
    } catch {}
  }, [posts]);

  useEffect(() => {
    try {
      window.localStorage.setItem("smf_comments", JSON.stringify(comments));
    } catch {}
  }, [comments]);

  const isComposerDisabled = useMemo(() => composer.trim().length === 0, [composer]);

  // ...existing code...

  function handleCommentInput(postId: string, value: string) {
    setCommentInputs(inputs => ({ ...inputs, [postId]: value }));
  }

  function handleAddComment(postId: string) {
    const text = (commentInputs[postId] || "").trim();
    if (!text || !user) return;
    setComments((prev: CommentsMap) => {
      const arr = prev[postId] || [];
      return {
        ...prev,
        [postId]: [
          ...arr,
          {
            author: user.name,
            text,
            createdAt: Date.now(),
          },
        ],
      };
    });
    setCommentInputs(inputs => ({ ...inputs, [postId]: "" }));
  }

  async function handlePost() {
    if (isComposerDisabled || !user) return;
    let photoUrl = "";
    if (photoFile) {
      // Convert image to base64
      photoUrl = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = e => resolve(e.target?.result as string);
        reader.readAsDataURL(photoFile);
      });
    }
    const newPost: Post = {
      id: crypto.randomUUID(),
      author: user.name,
      handle: `@${user.id}`,
      content: composer.trim(),
      createdAt: Date.now(),
      likes: 0,
      likedByMe: false,
      photoUrl: photoUrl || undefined,
    };
    setPosts((prev) => [newPost, ...prev]);
    setComposer("");
    setPhotoFile(null);
    setPhotoPreview("");
  }

  function toggleLike(id: string) {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, likedByMe: !p.likedByMe, likes: p.likedByMe ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
  }

  function timeAgo(ts: number): string {
    const diff = Math.floor((Date.now() - ts) / 1000);
    if (diff < 60) return `${diff}s`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h`;
    return `${Math.floor(diff / 86400)}d`;
  }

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
              <button onClick={() => { setBurgerOpen(false); handleLogout(); }} className="text-white">Logout</button>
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
            items={[
              { label: "Home", href: "/home" },
              { label: "Friends", href: "/friends" },
              { label: "Messages", href: "/messages" },
              { label: "Notifications", href: "/notifications" },
              { label: "Logout", href: "#", onClick: handleLogout }
            ]}
            particleCount={15}
            particleDistances={[90, 10]}
            particleR={100}
            initialActiveIndex={0}
            animationTime={600}
            timeVariance={300}
            colors={[1, 2, 3, 1, 2, 3, 1, 4]}
          />
        </div>
      </header>

  <main className="max-w-7xl mx-auto px-2 sm:px-4 py-6 mt-12 md:mt-16 lg:mt-24 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8">
    {/* Left sidebar: Suggestions */}
  <aside className="hidden md:block mb-8 lg:mb-0 w-full lg:w-auto">
          <div className="bg-black/60 rounded-xl p-3 sm:p-4 shadow-lg lg:sticky lg:top-32">
            <h2 className="text-lg font-bold text-white mb-4">Suggestions</h2>
            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-center gap-2 sm:gap-3">
                <img src="/globe.svg" alt="Dubai Explorer" className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover border-2 border-blue-500" />
                <div>
                  <div className="font-semibold text-white text-sm sm:text-base">Dubai Explorer</div>
                  <button className="mt-1 px-2 sm:px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-medium hover:bg-blue-700">Follow</button>
                </div>
              </li>
              <li className="flex items-center gap-2 sm:gap-3">
                <img src="/window.svg" alt="Tech World" className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover border-2 border-green-500" />
                <div>
                  <div className="font-semibold text-white text-sm sm:text-base">Tech World</div>
                  <button className="mt-1 px-2 sm:px-3 py-1 rounded-full bg-green-600 text-white text-xs font-medium hover:bg-green-700">Follow</button>
                </div>
              </li>
              <li className="flex items-center gap-2 sm:gap-3">
                <img src="/vercel.svg" alt="Vercel News" className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover border-2 border-gray-500" />
                <div>
                  <div className="font-semibold text-white text-sm sm:text-base">Vercel News</div>
                  <button className="mt-1 px-2 sm:px-3 py-1 rounded-full bg-gray-700 text-white text-xs font-medium hover:bg-gray-800">Follow</button>
                </div>
              </li>
            </ul>
          </div>
        </aside>
        <section>
          <div className="border border-white/10 bg-black/40 rounded-xl p-2 sm:p-4 shadow-lg backdrop-blur mb-6">
            {/* Responsive post composer */}
            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-start">
              <img
                src={"/globe.svg"}
                alt="avatar"
                className="w-12 h-12 rounded-full object-cover bg-white/10 border-2 border-blue-500 self-start"
              />
              <div className="flex-1 flex flex-col">
                <textarea
                  value={composer}
                  onChange={(e) => setComposer(e.target.value)}
                  placeholder="What's on your mind?"
                  rows={3}
                  className="w-full resize-none rounded-lg border border-white/10 bg-white/10 text-white placeholder:text-white/40 placeholder:text-sm md:placeholder:text-base p-2.5 sm:p-3 outline-none focus:ring-2 focus:ring-blue-400/40 text-sm md:text-base min-h-[48px] md:min-h-[72px]"
                />
                {photoPreview && (
                  <div className="mt-2">
                    <img src={photoPreview} alt="Preview" className="rounded-lg max-h-48 mx-auto w-full object-contain" />
                  </div>
                )}
                <div className="mt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-3 text-white/60 text-sm">
                  <label className="px-2 py-1 rounded-md border border-white/10 hover:bg-blue-500/10 flex items-center gap-2 cursor-pointer">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 7.5V17.25A2.25 2.25 0 005.25 19.5h13.5A2.25 2.25 0 0021 17.25V7.5M3 7.5l9 6.75 9-6.75M3 7.5l9-6.75 9 6.75" />
                    </svg>
                    Photo/Video
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={e => {
                        const file = e.target.files?.[0] || null;
                        setPhotoFile(file);
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = ev => setPhotoPreview(ev.target?.result as string);
                          reader.readAsDataURL(file);
                        } else {
                          setPhotoPreview("");
                        }
                      }}
                    />
                  </label>
                  <button className="px-2 py-1 rounded-md border border-white/10 hover:bg-blue-500/10 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-4.03 9-9s-4.03-9-9-9-9 4.03-9 9 4.03 9 9 9z" />
                      <circle cx="12" cy="12" r="4" fill="currentColor" />
                    </svg>
                    Feeling
                  </button>
                  <button className="px-2 py-1 rounded-md border border-white/10 hover:bg-blue-500/10 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75 0 5.385 4.365 9.75 9.75 9.75s9.75-4.365 9.75-9.75c0-5.385-4.365-9.75-9.75-9.75zm0 14.25a4.5 4.5 0 100-9 4.5 4.5 0 000 9z" />
                    </svg>
                    Check in
                  </button>
                </div>
                <button
                  onClick={handlePost}
                  disabled={isComposerDisabled}
                  className="h-9 px-5 rounded-md bg-blue-600 text-white text-sm font-medium disabled:opacity-60 hover:bg-blue-700 shadow"
                >
                  Post
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {posts.map((p, idx) => (
            <React.Fragment key={p.id}>
              <article
                className="border border-white/10 bg-black/40 rounded-xl p-2 sm:p-4 shadow-lg backdrop-blur transition hover:shadow-2xl"
              >
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                  <img
                    src={p.avatarUrl || "/globe.svg"}
                    alt="avatar"
                    className="w-12 h-12 rounded-full object-cover bg-white/10 border self-start"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                      <span className="font-medium truncate text-base">{p.author}</span>
                      <span className="text-white/50 text-sm truncate">{p.handle}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-0.5 text-xs text-white/40">
                      <span>{timeAgo(p.createdAt)}</span>
                      <img src="/globe.svg" alt="public" className="w-4 h-4 inline-block opacity-70" />
                    </div>
                    <p className="text-[15px] sm:text-base leading-6 whitespace-pre-wrap break-words mt-2">{p.content}</p>
                    {p.photoUrl && (
                      <img src={p.photoUrl} alt="Post media" className="mt-3 rounded-lg w-full max-h-[60vh] object-contain" />
                    )}
                    <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 text-white/60 text-sm">
                      <button
                        onClick={() => toggleLike(p.id)}
                        className={`px-3 py-1 rounded-md border border-white/10 hover:bg-blue-600/20 transition font-medium flex items-center gap-2 ${p.likedByMe ? "bg-blue-600 text-white border-blue-600" : ""}`}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M12 6.00019C10.2006 3.90317 7.19377 3.2551 4.93923 5.17534C2.68468 7.09558 2.36727 10.3061 4.13778 12.5772C5.60984 14.4654 10.0648 18.4479 11.5249 19.7369C11.6882 19.8811 11.7699 19.9532 11.8652 19.9815C11.9483 20.0062 12.0393 20.0062 12.1225 19.9815C12.2178 19.9532 12.2994 19.8811 12.4628 19.7369C13.9229 18.4479 18.3778 14.4654 19.8499 12.5772C21.6204 10.3061 21.3417 7.07538 19.0484 5.17534C16.7551 3.2753 13.7994 3.90317 12 6.00019Z"
                            stroke="#000"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        Like · {p.likes}
                      </button>
                      <button className="px-3 py-1 rounded-md border border-white/10 hover:bg-white/10">💬 Comment</button>
                      <button className="px-3 py-1 rounded-md border border-white/10 hover:bg-white/10 flex items-center gap-2">
                        <svg width="24" height="24" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
                          <g clipPath="url(#clip0_14_1937)">
                            <path d="M39.432 18.477L23.662 28.314" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M39.445 45.458L23.649 35.569" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M17.849 38.784C21.6316 38.784 24.698 35.7176 24.698 31.935C24.698 28.1524 21.6316 25.086 17.849 25.086C14.0664 25.086 11 28.1524 11 31.935C11 35.7176 14.0664 38.784 17.849 38.784Z" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M45.245 21.698C49.0276 21.698 52.094 18.6316 52.094 14.849C52.094 11.0664 49.0276 8 45.245 8C41.4624 8 38.396 11.0664 38.396 14.849C38.396 18.6316 41.4624 21.698 45.245 21.698Z" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M45.245 55.943C49.0276 55.943 52.094 52.8766 52.094 49.094C52.094 45.3114 49.0276 42.245 45.245 42.245C41.4624 42.245 38.396 45.3114 38.396 49.094C38.396 52.8766 41.4624 55.943 45.245 55.943Z" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </g>
                          <defs>
                            <clipPath id="clip0_14_1937">
                              <rect width="45.094" height="51.943" fill="white" transform="translate(9 6)"/>
                            </clipPath>
                          </defs>
                        </svg>
                        Share
                      </button>
                    </div>
                    <form
                      onSubmit={e => {
                        e.preventDefault();
                        handleAddComment(p.id);
                      }}
                      className="mt-3 flex gap-2"
                    >
                      <input
                        type="text"
                        className="flex-1 rounded-md border border-white/10 bg-white/10 text-white px-3 py-2 outline-none"
                        placeholder="Add a comment..."
                        value={commentInputs[p.id] || ""}
                        onChange={e => handleCommentInput(p.id, e.target.value)}
                        disabled={!user}
                      />
                      <button
                        type="submit"
                        className="px-3 py-1 rounded-md border border-white/10 bg-blue-600 text-white font-medium disabled:bg-gray-600 disabled:cursor-not-allowed"
                        disabled={!user || !(commentInputs[p.id] || "").trim()}
                      >Post</button>
                    </form>
                  </div>
                </div>
              </article>
              {idx < posts.length - 1 && (
                <div className="w-full flex justify-center">
                  <div className="h-[1px] w-11/12 bg-white/10 my-2 rounded-full" />
                </div>
              )}
            </React.Fragment>
          ))}
          {posts.length === 0 && (
            <div className="text-center text-white/60 text-sm py-12">No posts yet. Be the first to share something!</div>
          )}
        </div>
        </section>
      </main>

  {/* Footer - web view only */}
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

      {/* Messenger Chat Bubbles and Chat Window */}
      {(() => {
        const chatContacts = [
          { name: "Alex Kim", avatar: "/assets/1.jpg" },
          { name: "Jamie Lee", avatar: "/assets/2.jpg" },
        ];
        return (
          <>
            <div className="fixed bottom-4 right-4 flex flex-col items-end gap-3 z-50">
              {chatContacts.map((c) => (
                <button
                  key={c.name}
                  className="relative group focus:outline-none"
                  onClick={() => setOpenChat(c.name)}
                >
                  <img src={c.avatar} alt="chat" className="w-14 h-14 rounded-full border-2 border-blue-500 shadow-lg bg-white object-cover" />
                  <span className="absolute bottom-1 right-1 w-3 h-3 rounded-full bg-green-500 border-2 border-white"></span>
                  <span className="absolute -top-2 right-0 bg-[#23272f] text-white text-xs px-2 py-1 rounded-lg shadow opacity-0 group-hover:opacity-100 transition pointer-events-none">{c.name}</span>
                </button>
              ))}
            </div>
            {openChat && (
              <div className="fixed bottom-24 right-4 w-80 max-w-[95vw] bg-[#18191a] rounded-xl shadow-2xl border border-blue-700 z-50 flex flex-col messenger-chat">
                <div className="flex items-center gap-3 p-3 border-b border-blue-700 bg-[#23272f] rounded-t-xl">
                  <img src={chatContacts.find(c => c.name === openChat)?.avatar} alt="avatar" className="w-10 h-10 rounded-full object-cover border-2 border-blue-700" />
                  <span className="font-semibold text-white flex-1">{openChat}</span>
                  <button onClick={() => setOpenChat(null)} className="text-white text-xl px-2 hover:text-blue-400">×</button>
                </div>
                <div className="flex-1 p-3 overflow-y-auto" style={{ minHeight: 180, background: '#18191a' }}>
                  {/* Example chat bubbles, replace with real messages if needed */}
                  <div className="flex flex-col gap-2">
                    <div className="flex items-end gap-2">
                      <img src={chatContacts.find(c => c.name === openChat)?.avatar} alt="avatar" className="w-7 h-7 rounded-full object-cover border border-blue-700" />
                      <div className="bg-[#23272f] rounded-2xl px-4 py-2 shadow text-white max-w-[70%]">Hi! 👋</div>
                    </div>
                    <div className="flex items-end gap-2 justify-end">
                      <div className="bg-blue-600 rounded-2xl px-4 py-2 shadow text-white max-w-[70%]">Hello, how are you?</div>
                      <img src={"/globe.svg"} alt="me" className="w-7 h-7 rounded-full object-cover border border-blue-700" />
                    </div>
                    <div className="flex items-end gap-2">
                      <img src={chatContacts.find(c => c.name === openChat)?.avatar} alt="avatar" className="w-7 h-7 rounded-full object-cover border border-blue-700" />
                      <div className="bg-[#23272f] rounded-2xl px-4 py-2 shadow text-white max-w-[70%]">I&apos;m good, thanks!</div>
                    </div>
                  </div>
                </div>
                <form
                  className="flex items-center gap-2 p-3 border-t border-blue-700 bg-[#23272f] rounded-b-xl"
                  onSubmit={e => { e.preventDefault(); setChatInput(""); }}
                >
                  <input
                    type="text"
                    value={chatInput}
                    onChange={e => setChatInput(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 rounded-full bg-[#18191a] border border-blue-700 px-3 py-2 text-white outline-none text-sm"
                  />
                  <button type="submit" className="px-3 py-2 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 transition">Send</button>
                </form>
              </div>
            )}
          </>
        );
      })()}
    </div>
  );
}