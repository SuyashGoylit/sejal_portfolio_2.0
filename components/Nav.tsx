"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

function isActive(pathname: string, href: string): boolean {
  // Hash links (e.g. "/#experience") never take the active state.
  if (href.includes("#")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function linkClass(active: boolean): string {
  return active
    ? "bg-accent/15 font-semibold text-accent"
    : "font-medium text-ink/80 hover:bg-accent/10 hover:text-ink";
}

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);

  // Close the mobile menu whenever the route changes (state reset during render,
  // not in an effect).
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes the mobile menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      {/* Desktop: floating pill with name, links and CTA */}
      <div className="fixed inset-x-0 top-3 z-50 hidden justify-center px-4 md:flex">
        <nav
          className={`flex items-center gap-4 rounded-full border border-accent/30 backdrop-blur transition-all duration-300 ${
            scrolled
              ? "bg-paper/80 px-5 py-2 shadow-xl shadow-black/10 backdrop-blur-lg"
              : "bg-paper/50 px-6 py-3 shadow-lg shadow-black/5 backdrop-blur-sm"
          }`}
        >
          <Link
            href="/"
            className="whitespace-nowrap font-serif text-xl font-semibold italic text-ink no-underline"
          >
            {site.name}
          </Link>

          <span aria-hidden className="mx-1 block h-4 w-px bg-accent/20" />

          <div className="flex items-center gap-1">
            {site.nav.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm tracking-[0.04em] no-underline transition-colors ${linkClass(active)}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <Link
            href="/#contact"
            className="ml-1 inline-flex whitespace-nowrap rounded-full bg-accent px-4 py-2 text-sm font-semibold text-paper no-underline transition-colors hover:bg-accent-strong"
          >
            Get in Touch
          </Link>
        </nav>
      </div>

      {/* Mobile: a lone menu button in the top-left corner */}
      <nav aria-label="Main" className="md:hidden">
        {/* Click-away layer behind the open menu */}
        {open && (
          <button
            type="button"
            aria-hidden
            tabIndex={-1}
            onClick={close}
            className="fixed inset-0 z-40 cursor-default"
          />
        )}

        <div className="fixed left-4 top-3 z-50">
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-accent/30 bg-paper/70 text-ink shadow-lg shadow-black/10 backdrop-blur-lg transition-colors hover:bg-accent/10"
          >
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="h-5 w-5"
            >
              {open ? (
                <path d="M6 6l12 12M18 6 6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>

          <div
            id="mobile-menu"
            hidden={!open}
            className="absolute left-0 top-full mt-2 w-[min(280px,calc(100vw-2rem))] rounded-2xl border border-accent/30 bg-paper/95 p-2 shadow-xl shadow-black/20 backdrop-blur-lg"
          >
            <ul className="m-0 flex list-none flex-col gap-1 p-0">
              {[{ label: "Home", href: "/" }, ...site.nav].map((link) => {
                const active = isActive(pathname, link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className={`flex min-h-11 items-center rounded-xl px-4 text-base tracking-[0.02em] no-underline transition-colors ${linkClass(active)}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
              <li className="mt-1">
                <Link
                  href="/#contact"
                  onClick={close}
                  className="flex min-h-11 items-center justify-center rounded-xl bg-accent px-4 text-base font-semibold text-paper no-underline transition-colors hover:bg-accent-strong"
                >
                  Get in Touch
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
