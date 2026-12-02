/**
 * Single source of truth for site-wide identity, navigation and contact info.
 * Consumed by Nav, Footer and page metadata so nothing is duplicated per page.
 */

export type NavLink = {
  label: string;
  href: string;
  /** Shorter label shown on narrow screens. */
  short?: string;
};

export const site = {
  name: "Sejal Vijay",
  role: "Technical Content Writer",
  tagline:
    "Complicated tech, explained like a person, not a spec sheet. No jargon marathon, just content worth finishing.",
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
    tagline: "Open to opportunities and conversations.",
    cta: "Say Hello",
  },
  /** Hero button to the work samples (Claude-written copy, pending Sejal's OK). */
  heroCta: { label: "See my work", href: "/work" },
  /** Primary nav links (Nav adds the Home and Contact tabs around these). */
  nav: [
    { label: "Work Samples", href: "/work", short: "Work" },
    { label: "About", href: "/about" },
  ] satisfies NavLink[],
} as const;
