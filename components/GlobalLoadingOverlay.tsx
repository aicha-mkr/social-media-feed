"use client";
import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import LoadingPage from "./LoadingPage";

export default function GlobalLoadingOverlay() {
  const [active, setActive] = useState(false);
  const pathname = usePathname();
  const hideTimerRef = useRef<NodeJS.Timeout | null>(null);
  const lastClickTsRef = useRef<number>(0);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const now = Date.now();
      if (active || now - lastClickTsRef.current < 250) return; // debounce
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const clickable = target.closest("button, [role='button'], a, input[type='submit'], .btn, .Button");
      if (!clickable) return;
      if ((e as MouseEvent).metaKey || (e as MouseEvent).ctrlKey || (e as MouseEvent).shiftKey || (e as MouseEvent).button === 1) return;

      lastClickTsRef.current = now;
      setActive(true);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      // Hide overlay quickly if navigation is detected
  hideTimerRef.current = setTimeout(() => setActive(false), 1200);
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [active]);

  useEffect(() => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    setActive(false); // Hide overlay immediately on route change
  }, [pathname]);

  useEffect(() => () => { if (hideTimerRef.current) clearTimeout(hideTimerRef.current); }, []);

  if (!active) return null;
  return <LoadingPage />;
} 