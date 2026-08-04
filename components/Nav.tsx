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

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed inset-x-0 top-3 z-50 flex justify-center px-4">
      <nav
        className={`flex items-center gap-2 rounded-full border border-pink/30 backdrop-blur transition-all duration-300 sm:gap-4 ${
          scrolled
            ? "bg-navy/80 px-4 py-2 shadow-xl shadow-black/10 backdrop-blur-lg sm:px-5"
            : "bg-navy/50 px-4 py-3 shadow-lg shadow-black/5 backdrop-blur-sm sm:px-6"
        }`}
      >
        <Link
          href="/"
          className="font-serif text-xl font-semibold italic text-pink-light no-underline"
        >
          {site.name}
        </Link>

        <span
          aria-hidden
          className="mx-1 hidden h-4 w-px bg-pink/20 sm:block"
        />

        <div className="flex items-center gap-1">
          {site.nav.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3 py-1.5 text-sm tracking-[0.04em] no-underline transition-colors ${
                  active
                    ? "bg-pink/15 font-semibold text-pink"
                    : "font-medium text-pink-light/80 hover:bg-pink/10 hover:text-pink-light"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <Link
          href="/#contact"
          className="ml-1 hidden rounded-full bg-pink px-4 py-2 text-sm font-semibold text-navy no-underline transition-colors hover:bg-pink-light sm:inline-flex"
        >
          Get in Touch
        </Link>
      </nav>
    </div>
  );
}
