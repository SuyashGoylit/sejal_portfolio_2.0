# Sejal Vijay — portfolio v2

Technical-writer portfolio. Next.js 16 (App Router) + React 19 + Tailwind v4 +
TypeScript, deployed on Vercel. npm (not pnpm). Every page is static/SSG.

## Layout

- `app/` — routes: `/`, `/about`, `/work`, `/work/[slug]`. Global styles in `app/globals.css`.
- `components/` — shared (`Nav`, `Footer`, `PageHero`, `Reveal`, `ContactSection`),
  `home/` sections (Hero → Experience → Skills), `work/WorkCard`, `mdx/MDXComponents`.
- `lib/` — site data (`site.ts`, `about.ts`, `skills.ts`, `experience.ts`) and the
  work-sample loader `work.ts`.
- `content/work/*.mdx` — one file per writing sample; frontmatter type is
  `WorkFrontmatter` and categories are `CATEGORIES`, both in `lib/work.types.ts`.
  Loaded with gray-matter + `next-mdx-remote/rsc` (remark-gfm, remark-breaks).

## Conventions

- Server components by default; `"use client"` only where interaction needs it.
- `@/` import alias; `next/image` for images.
- Element rules in `globals.css` (e.g. `a {}`) go inside `@layer base` — unlayered rules
  beat Tailwind v4 utilities.
- Animations respect `prefers-reduced-motion` (see `Reveal.tsx`).
- Site copy comes from Sejal: `~/Downloads/Portfolio Content.pdf` is the source of truth.
  Don't invent copy; flag anything Claude-written.
- Work samples keep the author's wording and paragraph order.

## Workflow

- Never kill a running `npm run dev` — the user watches it live.
- Work on a feature branch, never directly on `main`; changes reach `main` via PR.
- `/ready-to-commit` reviews and stamps the working tree → `/commit` commits exactly
  that. `/add-work-sample` adds a new sample.
- Commit messages: lowercase subject + short bullets. **No AI attribution** in commits
  or PRs (no `Co-Authored-By`, no "Generated with Claude Code").

## Checks

`npx tsc --noEmit` · `npm run lint` · `npm run build` ·
`node .claude/skills/ready-to-commit/scripts/check-content.mjs` ·
`bash .claude/skills/ready-to-commit/scripts/smoke.sh` (after build; uses port 3100).
