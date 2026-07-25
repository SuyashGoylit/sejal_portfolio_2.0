/**
 * Skills rendered by the Home page SkillsList ("What I've learned") as a
 * weighted word cloud: `weight` sets each word's size/brightness (4 = core,
 * 1 = minor / tools). Ordered interspersed so big & small words mix visually
 * rather than clustering by size.
 *
 * Consolidated + de-duplicated from Sejal's resume ("Tools and Key Skills")
 * and the v1 portfolio (About skill list + Expertise areas). Update here to
 * add/remove a skill or change its prominence.
 */

export type Skill = {
  label: string;
  /** Importance: 4 = core (largest/brightest) … 1 = minor / tools (small/muted). */
  weight: 1 | 2 | 3 | 4;
};

export const skills: Skill[] = [
  { label: "Technical Writing", weight: 4 },
  { label: "SEO & Keyword Research", weight: 3 },
  { label: "Documentation Design", weight: 2 },
  { label: "Content Strategy & Development", weight: 4 },
  { label: "Editing & Proofreading", weight: 3 },
  { label: "Jira", weight: 1 },
  { label: "Campaign & Social Copywriting", weight: 3 },
  { label: "White Papers", weight: 2 },
  { label: "AI Prompt Design", weight: 2 },
  { label: "B2B Blogging & Thought Leadership", weight: 3 },
  { label: "Semrush", weight: 1 },
  { label: "Project Management & Coordination", weight: 2 },
  { label: "Real Estate Content Marketing", weight: 3 },
  { label: "Audience Awareness", weight: 2 },
  { label: "Meta Business Suite", weight: 1 },
  { label: "Franchise SOP & Business Writing", weight: 2 },
  { label: "Ahrefs", weight: 1 },
  { label: "Risk Management", weight: 2 },
  { label: "Frase", weight: 1 },
  { label: "SQL & Java", weight: 1 },
];
