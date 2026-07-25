/**
 * Single source of truth for site-wide identity, navigation and contact info.
 * Consumed by Nav, Footer and page metadata so nothing is duplicated per page.
 */

export type NavLink = {
  label: string;
  href: string;
};

export const site = {
  name: "Sejal Vijay",
  role: "Technical Content Writer",
  tagline:
    "Three years (and counting) turning dense technical detail into content people actually want to read — currently doing it at company #3.",
  location: "Bengaluru, India",
  email: "sejalvijaygracy12@gmail.com",
  linkedin: {
    label: "linkedin.com/in/sejalvijay",
    href: "https://linkedin.com/in/sejalvijay",
  },
  copyrightYear: 2026,
  /** Copy for the Get in Touch section (rendered before the footer). */
  contact: {
    eyebrow: "Get in Touch",
    tagline: "Let's talk about your next technical story.",
    cta: "Work together",
  },
  /** Primary nav links (the "Get in Touch" CTA is rendered separately). */
  nav: [
    { label: "Experience", href: "/#experience" },
    { label: "Work Samples", href: "/work" },
  ] satisfies NavLink[],
} as const;
