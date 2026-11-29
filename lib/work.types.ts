/** The three groups the Work Samples index is organised into. */
export const CATEGORIES = [
  "Technical & B2B Writing",
  "Blogs & SEO Content",
  "PR & Brand Communications",
] as const;

export type Category = (typeof CATEGORIES)[number];

/** Frontmatter authored at the top of each content/work/*.mdx file. */
export type WorkFrontmatter = {
  title: string;
  category: Category;
  /** Free-form badge label (e.g. "Blog", "Script", "White Paper"). */
  type: string;
  description: string;
  /** Sort order within the site. Lower comes first. */
  order: number;
  /** Optional link to the original published piece. */
  externalUrl?: string;
};

/** Frontmatter plus the slug derived from the filename. */
export type WorkMeta = WorkFrontmatter & { slug: string };
