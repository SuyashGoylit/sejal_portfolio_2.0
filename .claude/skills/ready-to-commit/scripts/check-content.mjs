#!/usr/bin/env node
// Validates the frontmatter of every content/work/*.mdx against WorkFrontmatter
// (lib/work.types.ts). CATEGORIES is read from that file so it stays the single
// source of truth. Exits 1 on any error; unknown keys are warnings only.
//
// Usage: node .claude/skills/ready-to-commit/scripts/check-content.mjs [repo-dir]
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const repo = path.resolve(process.argv[2] ?? ".");
const require = createRequire(path.join(repo, "package.json"));
const matter = require("gray-matter");

const typesSrc = fs.readFileSync(path.join(repo, "lib", "work.types.ts"), "utf8");
const catBlock = typesSrc.match(/CATEGORIES\s*=\s*\[([\s\S]*?)\]\s*as\s+const/);
if (!catBlock) {
  console.error("ERROR lib/work.types.ts: could not find `CATEGORIES = [...] as const`");
  process.exit(1);
}
const CATEGORIES = [...catBlock[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);

const KNOWN = new Set(["title", "category", "type", "description", "order", "externalUrl"]);
const dir = path.join(repo, "content", "work");
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".mdx")).sort();

const errors = [];
const warnings = [];
const orders = new Map();

for (const file of files) {
  const rel = `content/work/${file}`;
  let parsed;
  try {
    parsed = matter(fs.readFileSync(path.join(dir, file), "utf8"));
  } catch (e) {
    errors.push(`${rel}: frontmatter does not parse — ${e.message}`);
    continue;
  }
  const { data, content } = parsed;
  const err = (msg) => errors.push(`${rel}: ${msg}`);

  for (const key of ["title", "type", "description"]) {
    if (typeof data[key] !== "string" || !data[key].trim()) err(`\`${key}\` must be a non-empty string`);
  }
  if (!CATEGORIES.includes(data.category)) {
    err(`\`category\` "${data.category}" is not one of: ${CATEGORIES.join(" | ")}`);
  }
  if (typeof data.order !== "number" || !Number.isFinite(data.order)) {
    err("`order` must be a number");
  } else if (orders.has(data.order)) {
    err(`\`order\` ${data.order} duplicates ${orders.get(data.order)}`);
  } else {
    orders.set(data.order, rel);
  }
  if (data.externalUrl !== undefined && !/^https?:\/\/\S+$/.test(String(data.externalUrl))) {
    err("`externalUrl` must be an http(s) URL");
  }
  if (!content.trim()) err("body is empty");
  for (const key of Object.keys(data)) {
    if (!KNOWN.has(key)) warnings.push(`${rel}: unknown frontmatter key \`${key}\``);
  }
}

for (const w of warnings) console.log(`WARN  ${w}`);
for (const e of errors) console.log(`ERROR ${e}`);
console.log(
  `check-content: ${files.length} files, ${errors.length} error(s), ${warnings.length} warning(s)`,
);
process.exit(errors.length ? 1 : 0);
