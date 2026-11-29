"use client";

import { useEffect, useState } from "react";

/**
 * TEMP — dev-only palette switcher for the theme exploration.
 * Sets <html data-theme>; the palettes live in app/globals.css.
 * Delete this file (and its line in app/layout.tsx) once a palette is chosen.
 */
const THEMES = [
  {
    id: "original",
    label: "Original Pink",
    paper: "#f7e6cd",
    accent: "#a8465a",
  },
  {
    id: "mulberry",
    label: "Mulberry & Oat",
    paper: "#f6f1ea",
    accent: "#8c2f4b",
  },
  {
    id: "forest",
    label: "Forest & Linen",
    paper: "#f4f1ea",
    accent: "#2f5d4e",
  },
  {
    id: "rosewood",
    label: "Rosewood Blush",
    paper: "#f8edea",
    accent: "#9c3f52",
  },
  {
    id: "lavender",
    label: "Lavender & Violet",
    paper: "#ece8f3",
    accent: "#5b3e96",
  },
  {
    id: "midnight",
    label: "Midnight & Peach",
    paper: "#141b2d",
    accent: "#e8a87c",
  },
  {
    id: "espresso",
    label: "Espresso & Gold",
    paper: "#1e1714",
    accent: "#d9a441",
  },
  {
    id: "teal",
    label: "Deep Teal & Apricot",
    paper: "#0f2a2e",
    accent: "#f2a65a",
  },
  {
    id: "charcoal",
    label: "Charcoal & Coral",
    paper: "#1f1f23",
    accent: "#ff7a5c",
  },
  {
    id: "aubergine",
    label: "Aubergine & Rose",
    paper: "#1f1423",
    accent: "#e78ba8",
  },
  {
    id: "merlot",
    label: "Merlot & Champagne",
    paper: "#241216",
    accent: "#e8c59a",
  },
  {
    id: "indigo",
    label: "Indigo & Lilac",
    paper: "#17152b",
    accent: "#b9a4f0",
  },
] as const;

type ThemeId = (typeof THEMES)[number]["id"];
const KEY = "dev-theme";

function apply(id: ThemeId) {
  if (id === "mulberry") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = id;
}

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState<ThemeId>("mulberry");

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch {}
    const found = THEMES.find((t) => t.id === saved);
    if (!found) return;
    apply(found.id);
    const id = requestAnimationFrame(() => setTheme(found.id));
    return () => cancelAnimationFrame(id);
  }, []);

  const choose = (id: ThemeId) => {
    apply(id);
    setTheme(id);
    try {
      localStorage.setItem(KEY, id);
    } catch {}
  };

  const current = THEMES.find((t) => t.id === theme);

  return (
    <div className="fixed bottom-4 right-4 z-[100] w-[204px] rounded-2xl border border-ink/15 bg-paper/90 p-3 shadow-lg backdrop-blur">
      <div className="mb-2 text-[11px] font-medium uppercase tracking-[0.08em] text-ink/70">
        {current?.label}
      </div>
      <div className="grid grid-cols-6 gap-1.5">
        {THEMES.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => choose(t.id)}
            aria-label={`Use ${t.label} palette`}
            aria-pressed={theme === t.id}
            title={t.label}
            className={`h-6 w-6 rounded-full border-2 transition-transform hover:scale-110 ${
              theme === t.id ? "border-ink" : "border-transparent"
            }`}
            style={{
              background: `linear-gradient(135deg, ${t.paper} 0 50%, ${t.accent} 50% 100%)`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
