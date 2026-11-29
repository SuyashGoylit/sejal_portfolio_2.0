---
name: ready-to-commit
description: Pre-commit gate for Sejal's portfolio. Reviews the working tree for regressions and convention breaks, runs typecheck, lint, content validation, build and a route smoke test, and — if everything passes — issues a stamp bound to that exact working tree, which /commit requires. Use when the user runs /ready-to-commit, asks whether changes are ready to commit, or wants a pre-commit review.
---

# ready-to-commit

Reviews what's in the working tree **now** and, if it's fit to commit, stamps it. The
stamp is the git tree id of the whole working tree (tracked + untracked, honouring
`.gitignore`), bound to HEAD and the branch. `/commit` refuses anything that doesn't
match it, so the commit is byte-for-byte what was reviewed. Any edit after the stamp
invalidates it.

Scripts (run from the repo root):
- `bash .claude/skills/ready-to-commit/scripts/tree-stamp.sh .` → `<head-sha|none> <tree-id>`
- `node .claude/skills/ready-to-commit/scripts/check-content.mjs` → validates `content/work/*.mdx` frontmatter
- `bash .claude/skills/ready-to-commit/scripts/smoke.sh` → serves the build on port 3100 and checks every route

Stamp file: `$(git rev-parse --absolute-git-dir)/claude/ready-stamp.json` (inside `.git`,
so it is never part of the tree it describes).

## Procedure

### 1. Scope

- `git status --porcelain -uall`, `git diff HEAD --stat`, the full `git diff HEAD`, and
  `cat` of each untracked file. Nothing dirty → say so, stop.
- Note `git branch --show-current`. If it is `main` (or detached), warn now: `/commit`
  will refuse to commit there — suggest creating a feature branch first.
- Read `CLAUDE.md`.

### 2. Automated checks (run them; never assume)

Run all of these, in order, and record each result:

1. `npx tsc --noEmit`
2. `npm run lint`
3. `node .claude/skills/ready-to-commit/scripts/check-content.mjs`
4. `npm run build` — safe while the dev server runs (Next 16 keeps dev output in `.next/dev`).
5. `bash .claude/skills/ready-to-commit/scripts/smoke.sh` — only if the build passed.

A failure located only in files this change doesn't touch is pre-existing: report it as
context (note), not as a blocker. Confirm with `git diff HEAD --name-only` before
deciding. Never kill the user's `npm run dev` server.

### 3. Regression check — previous functionality must still work

- **Work URLs:** compare `git ls-tree --name-only HEAD content/work/` with
  `ls content/work/`. A removed or renamed slug breaks an existing `/work/<slug>` URL.
- **Removed / renamed exports** in `lib/` and `components/`: for each one in the diff,
  `rg` for remaining imports/uses. Any left → blocker.
- **Navigation:** every `href` in `components/Nav.tsx`, `components/Footer.tsx` and
  `components/work/WorkCard.tsx` still resolves to a route under `app/` (or an `#id`
  that still exists on the page).
- **Shared data:** if a `lib/*.ts` shape changed (types, field names), every consumer
  still uses it correctly.

### 4. Independent review

Spawn **one** general-purpose subagent with the brief in `reviewer-brief.md` (this
directory), filled in with the repo path and the changed-file list. Give it the paths,
not your opinion of the change. Then verify each finding yourself against the code;
drop any you can't confirm and say so.

### 5. Verdict

Classify every check result and confirmed finding:

- **Blocker** → verdict `fail`: a failing check caused by this change; a removed export
  still in use; a broken nav link or route; content that fails validation; secrets or
  `.env*` files; unrelated stray edits.
- **Warning** (`W-n`) → needs the user's explicit acknowledgement: a removed/renamed work
  slug; site copy changed in `lib/site.ts`, `lib/about.ts`, `lib/skills.ts` or
  `lib/experience.ts` (source of truth is `~/Downloads/Portfolio Content.pdf` — check it);
  new copy written by Claude rather than Sejal; debug `console.log`; TODOs.
- **Note** → informational (including pre-existing failures).

Present a table: check / finding, severity, file:line, one-line fix. Then:

- `fail`: delete any existing stamp file, stop. Offer to fix the blockers (fixes go
  through a fresh review).
- Warnings: list them and ask the user to acknowledge each (all at once is fine).
  Unacknowledged → no stamp.
- `pass` / all warnings acknowledged → continue.

### 6. Summary for the commit

Write 2–6 short bullets of what changed, one line each, concrete (files, pages,
components). They go into the stamp and become the commit body verbatim, so keep them
to the point.

### 7. Stamp (nothing may be written to the repo afterwards)

```bash
read head tree < <(bash .claude/skills/ready-to-commit/scripts/tree-stamp.sh .)
mkdir -p "$(git rev-parse --absolute-git-dir)/claude"
```

Write `ready-stamp.json` there:

```json
{
  "tree": "<tree>", "head": "<head>", "branch": "<git branch --show-current>",
  "verdict": "pass" | "pass-with-acknowledged-warnings",
  "acknowledged": ["W-1: …"],
  "checks": { "typecheck": "ok", "lint": "…", "content": "…", "build": "ok", "smoke": "12/12" },
  "summary": ["…", "…"],
  "created": "<ISO-8601>", "consumed_by": null
}
```

Re-run the stamp script and confirm it prints the same tree (proves nothing changed
during stamping). Report: verdict, stamp tree id, and "run `/commit` to commit exactly
this".

## Rules

- Never edit code to make the review pass without saying so; fixes are a separate,
  visible step and need a fresh review.
- Never stage, commit, or modify the real index. The stamp script uses a throwaway index.
- Never issue a stamp with a `fail` verdict or unacknowledged warnings.
- Never kill the user's dev server; the smoke test uses its own port and process.
