/**
 * Skills rendered by the Home page SkillsList ("What the work has taught me") as
 * a weighted word cloud: `weight` sets each word's size/brightness (4 = core,
 * 1 = minor / tools). Ordered interspersed so big & small words mix visually
 * rather than clustering by size.
 *
 * Source: Sejal's content doc — the twelve skills, then the six tools listed
 * after them (all weight 1). Update here to add/remove a skill or change its
 * prominence.
 */

export type Skill = {
  label: string;
  /** Importance: 4 = core (largest/brightest) … 1 = minor / tools (small/muted). */
  weight: 1 | 2 | 3 | 4;
};

export const skills: Skill[] = [
  { label: "Technical Content Writing", weight: 4 },
  { label: "Case Study Writing", weight: 2 },
  { label: "Semrush", weight: 1 },
  { label: "Content Strategy & Development", weight: 4 },
  { label: "Documentation Design", weight: 2 },
  { label: "B2B Blogging & Thought Leadership", weight: 3 },
  { label: "Ahrefs", weight: 1 },
  { label: "White Papers", weight: 2 },
  { label: "Editing & Proofreading", weight: 3 },
  { label: "Google Analytics", weight: 1 },
  { label: "Executive Ghostwriting", weight: 3 },
  { label: "Campaign Copywriting", weight: 2 },
  { label: "Frase", weight: 1 },
  { label: "On Page & Off Page Writing", weight: 3 },
  { label: "Newsletters", weight: 2 },
  { label: "Meta Business Suite", weight: 1 },
  { label: "Editorial Style Guide Development", weight: 2 },
  { label: "Odoo", weight: 1 },
];
