/**
 * About-page content. Short, fixed copy → typed strings (promote `lede`/`body`
 * to an MDX file later if the bio grows into rich multi-paragraph text).
 * The skill tag colours are presentation — alternated by index in SkillCloud.
 *
 * NOTE: `lede` and `body` are placeholders from the design. Replace with
 * Sejal's real story when available.
 */

export type About = {
  lede: string;
  body: string;
  skills: string[];
};

export const about: About = {
  lede:
    "Placeholder bio — a couple of sentences on who I am, what got me into technical content, and what I care about as a writer.",
  body:
    "Placeholder paragraph — more detail on my background, the kinds of technical subjects I enjoy writing about, and how I like to work with product and engineering teams. Replace this with your real story whenever you're ready.",
  skills: [
    "Technical Documentation",
    "B2B Blogging",
    "Thought Leadership",
    "SEO Writing",
    "Content Strategy",
    "Editing",
    "API Docs",
    "Whitepapers",
  ],
};
