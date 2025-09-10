"use client";
import React, { useEffect, useMemo, useState } from "react";
import SplitText from "./SplitText";

export default function LoadingPage({ onComplete }: { onComplete?: () => void }) {
  const [show, setShow] = useState(true);

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (!prefersReducedMotion) return;
    const id = setTimeout(() => {
      setShow(false);
      if (onComplete) onComplete();
    }, 400);
    return () => clearTimeout(id);
  }, [prefersReducedMotion, onComplete]);

  const handleAnimationComplete = () => {
    setTimeout(() => {
      setShow(false);
      if (onComplete) onComplete();
    }, 300);
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0a] font-[Poppins,sans-serif] px-4 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
      {prefersReducedMotion ? (
        <div className="text-white text-center text-[clamp(24px,8vw,56px)] font-bold">Loading…</div>
      ) : (
        <SplitText
          text="Hello, you!"
          className="text-white text-center font-bold text-[clamp(28px,8vw,64px)] md:text-[clamp(36px,6vw,80px)]"
          delay={60}
          duration={0.7}
          ease="power3.out"
          splitType="chars"
          from={{ opacity: 0, y: 40 }}
          to={{ opacity: 1, y: 0 }}
          threshold={0.1}
          rootMargin="-100px"
          textAlign="center"
          onLetterAnimationComplete={handleAnimationComplete}
        />
      )}
    </div>
  );
}
