"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site, type NavLink } from "@/lib/site";

const items: NavLink[] = [
  { label: "Home", href: "/" },
  ...site.nav,
  { label: "Contact", href: "/#contact" },
];

function isActive(pathname: string, href: string): boolean {
  // Hash links (e.g. "/#contact") are handled by the contact observer below.
  if (href.includes("#")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  // On the home page, Contact takes the highlight from Home once the contact
  // section (the last one before the footer) reaches the top 60% of the viewport.
  const [contactInView, setContactInView] = useState(false);
  const onContact = pathname === "/" && contactInView;

  useEffect(() => {
    if (pathname !== "/") return;
    const section = document.getElementById("contact");
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => setContactInView(entry.isIntersecting),
      { rootMargin: "0px 0px -40% 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-4">
      <nav
        aria-label="Main"
        className={`pointer-events-auto flex items-center gap-0.5 rounded-full p-1 backdrop-blur-lg transition-[background-color,box-shadow] duration-300 ${
          scrolled
            ? "bg-surface/85 shadow-xl shadow-black/15"
            : "bg-surface/60 shadow-lg shadow-black/5"
        }`}
      >
        {items.map((link) => {
          const isPage = isActive(pathname, link.href);
          const isContact = link.href === "/#contact";
          // Visual highlight follows the scroll; aria-current keeps Home as the
          // current page and marks Contact as the current location within it.
          const active = isContact ? onContact : !onContact && isPage;
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={
                isPage ? "page" : isContact && onContact ? "location" : undefined
              }
              className={`whitespace-nowrap rounded-full px-2.5 py-2 min-[360px]:px-3.5 text-sm tracking-tight no-underline transition-colors sm:px-5 md:px-7 md:py-2.5 ${
                active
                  ? "bg-accent font-semibold text-paper"
                  : "font-medium text-ink/75 hover:text-ink"
              }`}
            >
              {link.short ? (
                <>
                  <span className="sm:hidden">{link.short}</span>
                  <span className="hidden sm:inline">{link.label}</span>
                </>
              ) : (
                link.label
              )}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
