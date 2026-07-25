"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

type RevealProps = {
  /** Element to render (default "div"). Use "li" inside lists, etc. */
  as?: ElementType;
  className?: string;
  /** Stagger delay in ms. */
  delay?: number;
  /** Transition duration in ms (default 700). */
  duration?: number;
  /** Reveal on mount (above-the-fold entrances) instead of waiting for scroll. */
  immediate?: boolean;
  children: ReactNode;
};

export default function Reveal({
  as: Tag = "div",
  className = "",
  delay = 0,
  duration = 700,
  immediate = false,
  children,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Above-the-fold entrances and reduced-motion users reveal on mount.
    // (For reduced motion the transition is disabled in CSS, so it's instant.)
    if (immediate || reduce) {
      const id = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(id);
    }

    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShown(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [immediate]);

  return (
    <Tag
      ref={ref}
      data-reveal
      style={{ transitionDelay: `${delay}ms`, transitionDuration: `${duration}ms` }}
      className={`${className} transition-all ease-out ${
        shown
          ? "opacity-100 scale-100 blur-0"
          : "opacity-0 scale-[0.85] blur-[6px]"
      }`}
    >
      {children}
    </Tag>
  );
}
