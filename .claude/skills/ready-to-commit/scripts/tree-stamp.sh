#!/usr/bin/env bash
# Prints "<head-sha|none> <tree-id>" for a repo's full working tree.
#
# The tree id is what `git add -A && git write-tree` would produce -- tracked and
# untracked files, honouring .gitignore -- computed in a throwaway index so the
# real index (anything already staged) is never touched. Same content, same id.
#
# Usage: tree-stamp.sh [repo-dir]   (defaults to the current directory)
set -euo pipefail

repo="${1:-.}"
cd "$repo"
git rev-parse --is-inside-work-tree >/dev/null

tmp_index="$(mktemp)"
trap 'rm -f "$tmp_index"' EXIT

if head="$(git rev-parse --verify -q HEAD)"; then
  GIT_INDEX_FILE="$tmp_index" git read-tree HEAD
else
  head="none"  # no commits yet
  GIT_INDEX_FILE="$tmp_index" git read-tree --empty
fi

GIT_INDEX_FILE="$tmp_index" git add -A
tree="$(GIT_INDEX_FILE="$tmp_index" git write-tree)"

echo "$head $tree"
