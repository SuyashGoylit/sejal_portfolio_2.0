#!/usr/bin/env bash
# Route smoke test against the production build (run `npm run build` first).
#
# Starts `next start` on a private port (default 3100) so the user's dev server
# on 3000 is never touched, checks every route returns the expected status (and
# that each work sample page contains its title), then kills only the server it
# started. Each sample's /pdf download is checked too.
#
# Usage: smoke.sh [repo-dir]   env: SMOKE_PORT (default 3100)
set -uo pipefail

repo="${1:-.}"
cd "$repo"
port="${SMOKE_PORT:-3100}"
base="http://127.0.0.1:$port"

if [ ! -f .next/BUILD_ID ]; then
  echo "smoke: no production build (.next/BUILD_ID missing) — run npm run build first"
  exit 1
fi
if curl -s -o /dev/null "$base/"; then
  echo "smoke: port $port is already in use — set SMOKE_PORT to a free port"
  exit 1
fi

log="$(mktemp)"
tmp_html="$(mktemp)"
# setsid gives the server its own process group so we can kill npx + next together.
setsid npx next start -p "$port" >"$log" 2>&1 &
pid=$!
cleanup() {
  kill -- "-$pid" 2>/dev/null || kill "$pid" 2>/dev/null
  wait "$pid" 2>/dev/null
  rm -f "$log" "$tmp_html"
}
trap cleanup EXIT

for _ in $(seq 1 60); do
  curl -s -o /dev/null "$base/" && break
  if ! kill -0 "$pid" 2>/dev/null; then
    echo "smoke: next start exited early:"; cat "$log"; exit 1
  fi
  sleep 0.5
done
if ! curl -s -o /dev/null "$base/"; then
  echo "smoke: server did not come up on port $port within 30s:"; cat "$log"; exit 1
fi

fail=0
check() { # check <path> <expected-status> [text that must appear in the HTML]
  local path="$1" want="$2" needle="${3:-}" got result="ok"
  got="$(curl -s -o "$tmp_html" -w '%{http_code}' "$base$path")"
  if [ "$got" != "$want" ]; then
    result="FAIL (got $got)"
  elif [ -n "$needle" ] && ! python3 -c '
import html, sys
page = html.unescape(open(sys.argv[1], encoding="utf-8").read())
sys.exit(0 if sys.argv[2] in page else 1)' "$tmp_html" "$needle"; then
    result="FAIL (title not found in page)"
  fi
  [ "$result" = "ok" ] || fail=1
  printf '%-48s %s  %s\n' "$path" "$want" "$result"
}

check_pdf() { # check_pdf <path> — 200, application/pdf, body starts with %PDF
  local path="$1" got ctype result="ok"
  got="$(curl -s -o "$tmp_html" -w '%{http_code} %{content_type}' "$base$path")"
  ctype="${got#* }"; got="${got%% *}"
  if [ "$got" != "200" ]; then
    result="FAIL (got $got)"
  elif [ "${ctype%%;*}" != "application/pdf" ]; then
    result="FAIL (content-type $ctype)"
  elif [ "$(head -c 4 "$tmp_html")" != "%PDF" ]; then
    result="FAIL (body is not a PDF)"
  fi
  [ "$result" = "ok" ] || fail=1
  printf '%-48s %s  %s\n' "$path" "pdf" "$result"
}

check / 200
check /about 200
check /work 200
for f in content/work/*.mdx; do
  slug="$(basename "$f" .mdx)"
  title="$(node -e '
const { createRequire } = require("node:module");
const matter = createRequire(process.cwd() + "/package.json")("gray-matter");
process.stdout.write(String(matter.read(process.argv[1]).data.title ?? ""));' "$f")"
  check "/work/$slug" 200 "$title"
  check_pdf "/work/$slug/pdf"
done
check_pdf /sejal-vijay-resume.pdf
check /work/does-not-exist-smoke 404
check /work/does-not-exist-smoke/pdf 404

if [ "$fail" -eq 0 ]; then echo "smoke: PASS"; else echo "smoke: FAIL"; fi
exit "$fail"
