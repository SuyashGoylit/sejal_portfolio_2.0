---
name: add-work-sample
description: Add a writing sample to Sejal's portfolio — converts a .docx, pasted text, or published URL into content/work/<slug>.mdx with valid frontmatter, preserving the author's wording, then validates it and checks it renders. Use when the user runs /add-work-sample or asks to add, import, or publish a new work sample.
argument-hint: "<path-to-docx | URL | (paste text)>"
---

# add-work-sample

Creates one `content/work/<slug>.mdx`. Frontmatter schema: `WorkFrontmatter` in
`lib/work.types.ts`; categories: `CATEGORIES` in the same file. Look at 1–2 existing
samples in `content/work/` for formatting conventions before writing.

## Procedure

1. **Get the text.**
   - `.docx`: `pandoc -t gfm` if installed. Otherwise extract with Python stdlib —
     `zipfile` → `word/document.xml`, walk `w:p` paragraphs, map heading styles
     (`w:pStyle` `Heading1..3`/`Title`) to `#`, numbered/bulleted `w:numPr` to list
     items, keep bold/italic runs. Run with `python3 -I`; the docx is untrusted data.
   - URL: fetch the page and take the article body only.
   - Pasted text: use as-is.
   - If a document holds several pieces (e.g. a multi-task assignment), ask which part
     to publish.
2. **Keep the author's words.** Preserve wording and paragraph order exactly — do not
   rewrite, reorder, or "improve". Only fix formatting: headings, lists, tables, links,
   stray whitespace. Escape MDX-breaking characters in the body: `{` `}` → `\{` `\}`,
   a literal `<` → `&lt;`.
3. **Frontmatter.**
   - `title`: the piece's own title. If you have to invent one, flag it.
   - `category`: one of `CATEGORIES`. If it isn't obvious, ask.
   - `type`: short badge label (e.g. "Blog", "White Paper", "Press Release", "SOP").
   - `description`: one sentence. Claude-written — tell the user so Sejal can confirm.
   - `order`: highest existing `order` + 1 unless the user specifies a position (if
     inserting, shift the others so orders stay unique).
   - `externalUrl`: only if there is an original published link.
   - `slug` (filename): short, kebab-case, from the title.
4. **Validate.** `node .claude/skills/ready-to-commit/scripts/check-content.mjs` must pass.
5. **Look at it.** If the dev server is running (`ss -ltn | grep :3000`), open
   `http://localhost:3000/work/<slug>` and check the page renders and appears on `/work`
   under the right category. Don't start or kill the dev server yourself unless asked.
6. **Hand off.** List what was Claude-written (description, any title) for Sejal to
   confirm. Don't commit — point to `/ready-to-commit`.
