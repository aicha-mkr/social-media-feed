"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

type Easing =
  | "linear"
  | "ease"
  | "ease-in"
  | "ease-out"
  | "ease-in-out"
  | string; // allow custom cubic-bezier or power3.out strings

type VectorStyle = {
  opacity?: number;
  x?: number;
  y?: number;
  scale?: number;
  rotate?: number;
};

type SplitType = "chars" | "words" | "lines"; // implement chars; degrade for others

type SplitTextProps = {
  text: string;
  className?: string;
  delay?: number; // ms per item stagger
  duration?: number; // seconds
  ease?: Easing;
  splitType?: SplitType;
  from?: VectorStyle;
  to?: VectorStyle;
  threshold?: number;
  rootMargin?: string;
  textAlign?: "left" | "center" | "right";
  onLetterAnimationComplete?: () => void;
};

function toTransform(style?: VectorStyle): string {
  const translateX = style?.x ? ` translateX(${style.x}px)` : "";
  const translateY = style?.y ? ` translateY(${style.y}px)` : "";
  const scale = style?.scale ? ` scale(${style.scale})` : "";
  const rotate = style?.rotate ? ` rotate(${style.rotate}deg)` : "";
  return `${translateX}${translateY}${scale}${rotate}`.trim();
}

export default function SplitText({
  text,
  className,
  delay = 40,
  duration = 0.6,
  ease = "ease",
  splitType = "chars",
  from = { opacity: 0, y: 20 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = "0px",
  textAlign = "left",
  onLetterAnimationComplete,
}: SplitTextProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const [isInView, setIsInView] = useState(false);

  const items = useMemo(() => {
    if (splitType === "words") return text.split(/(\s+)/);
    if (splitType === "lines") return text.split("\n");
    return Array.from(text);
  }, [text, splitType]);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.disconnect();
          }
        });
      },
      { threshold, rootMargin }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  useEffect(() => {
    if (!isInView || !containerRef.current) return;
    const spans = Array.from(containerRef.current.querySelectorAll<HTMLElement>("[data-split-item]"));
    let completed = 0;
    spans.forEach((span, index) => {
      const onEnd = () => {
        span.removeEventListener("transitionend", onEnd);
        completed += 1;
        if (completed === spans.length) onLetterAnimationComplete?.();
      };
      span.addEventListener("transitionend", onEnd);
      // force reflow to ensure transition kicks in
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      span.offsetHeight;
      span.style.opacity = String(to.opacity ?? 1);
      span.style.transform = toTransform(to);
    });
  }, [isInView, to, onLetterAnimationComplete]);

  const initialOpacity = String(from.opacity ?? 1);
  const initialTransform = toTransform(from);

  return (
    <span
      ref={containerRef}
      className={className}
      style={{ display: "inline-block", textAlign }}
    >
      {items.map((segment, index) => {
        const isSpace = segment === " ";
        if (isSpace && splitType !== "lines") {
          return <span key={`space-${index}`}> </span>;
        }
        const transition = `opacity ${duration}s ${ease} ${index * (delay / 1000)}s, transform ${duration}s ${ease} ${index * (delay / 1000)}s`;
        return (
          <span
            key={index}
            data-split-item
            style={{
              display: "inline-block",
              willChange: "opacity, transform",
              opacity: initialOpacity,
              transform: initialTransform,
              transition,
            }}
          >
            {segment}
          </span>
        );
      })}
    </span>
  );
} 