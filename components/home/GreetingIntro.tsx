"use client";

import { useLayoutEffect, useRef, useState } from "react";

// Intro timeline (ms). Tunable.
const FADE_DELAY = 200; // wait before fading in at center
const FADE_MS = 700; // opacity fade-in duration
const MOVE_START = 1200; // when the note starts gliding to the corner
const MOVE_MS = 1500; // travel duration (lands ~MOVE_START + MOVE_MS)

type Phase = "hidden" | "center" | "settled";

export default function GreetingIntro() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [phase, setPhase] = useState<Phase>("hidden");
  const [center, setCenter] = useState({ x: 0, y: 0 });

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      const id = requestAnimationFrame(() => setPhase("settled"));
      return () => cancelAnimationFrame(id);
    }

    // Measure the (un-transformed) resting rect and find the delta to viewport center.
    const rect = el.getBoundingClientRect();
    const elCenterX = rect.left + rect.width / 2;
    const elCenterY = rect.top + rect.height / 2;
    setCenter({
      x: window.innerWidth / 2 - elCenterX,
      y: window.innerHeight / 2 - elCenterY,
    });
    setPhase("center");

    // rAF lets the browser paint the centered/invisible state before we fade opacity in.
    const raf = requestAnimationFrame(() => {
      el.style.opacity = "1";
    });
    const move = window.setTimeout(() => setPhase("settled"), MOVE_START);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(move);
    };
  }, []);

  // Transform: hold at viewport center (upright, slightly larger), then settle to rest (tilted).
  const transform =
    phase === "center"
      ? `translate(${center.x}px, ${center.y}px) rotate(0deg) scale(1.55)`
      : "translate(0px, 0px) rotate(-4deg) scale(1)";

  // Opacity fades in only once we're at center; reduced-motion jumps straight to visible.
  const opacity = phase === "hidden" ? 0 : phase === "settled" ? 1 : 0;

  // Transform animates only on the center -> settled move; opacity fades during the center phase.
  const transition =
    phase === "settled"
      ? `transform ${MOVE_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`
      : `opacity ${FADE_MS}ms ease-out ${FADE_DELAY}ms`;

  return (
    <div
      ref={ref}
      data-reveal
      style={{ transform, opacity, transition, willChange: "transform, opacity" }}
      className="relative z-[6] mx-auto mb-6 max-w-[260px] font-hand text-[22px] font-semibold leading-snug text-ink md:absolute md:left-[6%] md:top-24 md:mx-0 md:mb-0 md:max-w-[250px] md:text-[26px]"
    >
      Hi, since you&apos;re new here, let me be your guide.
    </div>
  );
}
