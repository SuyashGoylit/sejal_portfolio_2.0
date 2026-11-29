# Reviewer brief (fill the <placeholders> and pass to a fresh subagent)

You are reviewing uncommitted changes to Sejal Vijay's technical-writer portfolio
(Next.js 16 App Router, React 19, Tailwind v4, TypeScript, MDX work samples, deployed on
Vercel) before they are committed. You have not seen the session that wrote them. Form
your own view from the code; do not assume the change is correct. Read-only: do not
edit, stage, or run anything that writes.

- Repo: `<absolute repo path>`
- Changed files: `<list from git status --porcelain -uall>` — read the diff with
  `git -C <repo> diff HEAD` and read untracked files whole.
- Also read: `<repo>/CLAUDE.md`, and for each changed file, its neighbours in the same
  folder to learn the local conventions.

## Check

1. **Regressions.** For anything changed or removed (exports, props, `lib/*.ts` data
   shapes, routes, MDX slugs, CSS classes), find every caller/user and confirm it still
   works. A previously working page, link, or component that would now break is a
   blocker.
2. **Conventions.** New code reads like the surrounding code: naming, structure, comment
   density. Server components by default, `"use client"` only where interaction needs
   it; `@/` imports; `next/image` for images; Tailwind utilities and the existing theme
   tokens (no raw one-off colours); in `app/globals.css`, element rules like `a {}` must
   stay inside `@layer base`, or they override Tailwind v4 utilities.
3. **Content.** `content/work/*.mdx`: frontmatter matches `WorkFrontmatter` in
   `lib/work.types.ts`; MDX bodies don't contain unescaped `{`, `}` or `<` that would
   break compilation; the author's wording and paragraph order are preserved (no silent
   rewrites). Site copy in `lib/*.ts` should come from Sejal, not be invented.
4. **Accessibility & performance.** Alt text, heading order, link text, focus
   visibility, `prefers-reduced-motion` respected for animation (see `Reveal.tsx`,
   `globals.css`), images sized to avoid layout shift, no client JS pulled into pages
   that don't need it, pages stay static (`○`/`●` in the build output).
5. **Hygiene.** Secrets, `.env*`, debug `console.log`, commented-out code, stray TODOs,
   unrelated edits, files that should be gitignored.

## Report format

Return only this:

```
FINDINGS
- [blocker|warning|note] <check #> <file>:<line> — <what is wrong> — <suggested fix>
...
SUMMARY
<2–4 sentences: is this ready to commit, and the single biggest risk if not>
```

If you find nothing for a check, write "<check #>: none" rather than omitting it.
