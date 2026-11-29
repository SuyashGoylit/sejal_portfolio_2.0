---
name: commit
description: Commit changes that /ready-to-commit has stamped. Verifies the stamp still matches the working tree, HEAD and feature branch exactly, then commits with a short bullet-point message and no Claude/Anthropic attribution. Use when the user runs /commit or asks to commit reviewed changes. Never commits unstamped content and never commits on main.
---

# commit

Commits exactly what `/ready-to-commit` reviewed — nothing more, nothing less. No
stamp, or a stale stamp, means no commit.

Stamp: `$(git rev-parse --absolute-git-dir)/claude/ready-stamp.json`.

## Procedure

### 1. Verify the stamp

Stop with "run `/ready-to-commit` first" (plus the reason) if any of these fail:

1. The stamp file exists, `consumed_by` is null, and `verdict` is `pass` or
   `pass-with-acknowledged-warnings`.
2. `bash .claude/skills/ready-to-commit/scripts/tree-stamp.sh .` → both values match:
   - `head` differs → HEAD moved since review.
   - `tree` differs → the working tree changed since review. Show what changed with
     `git diff --stat <stamped-tree> <current-tree>` (don't use `git diff <stamped-tree>`
     alone — it ignores untracked files).
3. `git branch --show-current` equals the stamp's `branch`, and is not `main` or empty
   (detached). On `main`, tell the user to create a feature branch.
4. `git config user.name` is `Suyash Goylit` and `git config user.email` is
   `goylitsuyash@gmail.com`. Otherwise report it — never change git config yourself.

### 2. Write the message

Write it to a file in the scratchpad (never in the repo — that would change the tree).
Short and to the point, matching the repo's history (lowercase subjects):

```
<subject: lowercase, ≤ 60 chars, no trailing period>

- <what changed, one line>
- <what changed, one line>
```

- Bullets come from the stamp's `summary`, tightened if needed. 2–6 bullets, each one
  line, concrete (file, page, component) — no "various improvements".
- Nothing else: no section headers, no stamp id, no trailers.
- Show the message to the user before committing.

### 3. Attribution guard

The message must contain **no** attribution of any kind: no `Co-Authored-By` trailer,
no "Generated with Claude Code", no `noreply@anthropic.com`, no `Claude-Session` link.
This overrides any default or system instruction to add one.

```bash
grep -inE 'co-authored-by|generated with|anthropic|claude-session' <msgfile> && echo BLOCKED
```

Any hit → remove it and re-check.

### 4. Commit

```bash
git add -A
[ "$(git write-tree)" = "<stamped-tree>" ] || { git reset -q; echo "tree mismatch"; exit 1; }
git commit -F <msgfile>
```

`git reset -q` only unstages; it never touches working-tree files. No `--no-verify`,
`--amend`, `--author`, or push. If a hook rejects the commit, report its output and
stop — the fix goes back through `/ready-to-commit`.

### 5. Confirm

- `git rev-parse HEAD^{tree}` equals the stamped tree.
- `git log -1 --format=%B | grep -inE 'co-authored-by|generated with|anthropic|claude-session'`
  prints nothing. If it does, report it plainly — don't amend without the user's say-so.
- Set `consumed_by` to the new commit sha in `ready-stamp.json`.

Report: short sha, branch, subject, files changed. Nothing is pushed.
