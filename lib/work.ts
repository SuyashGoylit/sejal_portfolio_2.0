import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { CATEGORIES, type Category, type WorkFrontmatter, type WorkMeta } from "./work.types";

const CONTENT_DIR = path.join(process.cwd(), "content", "work");

/** All slugs (filenames without the .mdx extension). */
export function getWorkSlugs(): string[] {
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

function readWorkFile(slug: string): { meta: WorkMeta; body: string } {
  const raw = fs.readFileSync(path.join(CONTENT_DIR, `${slug}.mdx`), "utf8");
  const { data, content } = matter(raw);
  return { meta: { ...(data as WorkFrontmatter), slug }, body: content };
}

/** Every sample's metadata, sorted by `order`. */
export function getAllWork(): WorkMeta[] {
  return getWorkSlugs()
    .map((slug) => readWorkFile(slug).meta)
    .sort((a, b) => a.order - b.order);
}

/**
 * Samples grouped by category, in CATEGORIES order, each group sorted by
 * `order`. Empty categories are omitted.
 */
export function getWorkByCategory(): { category: Category; items: WorkMeta[] }[] {
  const all = getAllWork();
  return CATEGORIES.map((category) => ({
    category,
    items: all.filter((work) => work.category === category),
  })).filter((group) => group.items.length > 0);
}

/** A single sample's metadata + raw MDX body, or null if the slug is unknown. */
export function getWorkBySlug(slug: string): { meta: WorkMeta; body: string } | null {
  if (!getWorkSlugs().includes(slug)) return null;
  return readWorkFile(slug);
}
