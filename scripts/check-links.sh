#!/usr/bin/env bash
# Verifies every outbound link in data.js and index.html returns a non-404 response.
# 403/429 are treated as "reachable but bot-blocked" (reported, not failed). 404/410/000 fail.
set -u
cd "$(dirname "$0")/.."
{ node scripts/validate.mjs --urls; grep -ohE 'https://[^"<> )]+' index.html README.md | sed -E 's/[),.*]+$//' ; } | sort -u > /tmp/pf-urls.txt
fail=0
check() {
  u="$1"; code=000
  # Some sites vary responses by User-Agent; try a few common ones and keep the best result.
  for ua in "Mozilla/5.0 Chrome/120" "Mozilla/5.0 (X11; Linux x86_64) Chrome/120 Safari/537.36" "curl/8" "facebookexternalhit/1.1"; do
    for try in 1 2; do
      code=$(curl -sL -o /dev/null -m 25 -w '%{http_code}' -A "$ua" "$u")
      [ "$code" != "000" ] && [ "$code" != "429" ] && break; sleep 2
    done
    [ "$code" = "200" ] && break
  done
  echo "$code $u"
}
export -f check
xargs -P 8 -I{} bash -c 'check "{}"' < /tmp/pf-urls.txt | sort > /tmp/pf-results.txt
cat /tmp/pf-results.txt
if grep -E '^(404|410|000|5[0-9][0-9]) ' /tmp/pf-results.txt; then echo "BROKEN LINKS FOUND"; exit 1; fi
echo "All links reachable."
