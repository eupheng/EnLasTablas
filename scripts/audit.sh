#!/usr/bin/env bash
# Round 2 smoke test. Usage: scripts/audit.sh https://deploy-preview-url
set -euo pipefail
P="${1:?usage: scripts/audit.sh <preview-url>}"
P="${P%/}"

echo "== 1. No repo tokens / Coming Soon in dist =="
if [ -d dist ]; then
  hits=$( (grep -riE 'TODO_|coming soon' dist/ --exclude='*.map' || true) | wc -l)
  echo "dist hits: $hits"
  [ "$hits" -eq 0 ]
else
  echo "dist/ not present; skipping local grep"
fi

echo "== 2. Titles in raw HTML (must not say Coming Soon) =="
for path in / /classes /schedule /events /about /donate /contact /privacy /es /es/clases /es/eventos; do
  title=$(curl -sSL "$P$path" | grep -o '<title>[^<]*' | head -1 || true)
  echo "$path -> ${title:-<missing>}"
  if echo "$title" | grep -qi 'coming soon'; then echo "FAIL: Coming Soon title"; exit 1; fi
done

echo "== 3. Events order / dates =="
curl -sSL "$P/events" | grep -o '<time[^>]*>[^<]*' || true

echo "== 4. Legacy redirects =="
for pair in "/support-us /donate" "/our-story /about" "/contact-us /contact" "/products /classes" "/values /about"; do
  set -- $pair
  echo "$1 -> $(curl -sS -o /dev/null -w '%{http_code} %{redirect_url}' "$P$1")"
done

echo "== 5. hreflang on / and /es =="
for path in / /es /classes /es/clases; do
  echo "-- $path"
  curl -sSL "$P$path" | grep -o '<link rel="alternate"[^>]*>' || true
done

echo "== 6. JSON-LD parses =="
for path in / /events; do
  echo "-- $path"
  curl -sSL "$P$path" | grep -o '<script type="application/ld+json">[^<]*</script>' \
    | sed -E 's#<script[^>]*>##; s#</script>##' \
    | while IFS= read -r line; do node -e 'JSON.parse(process.argv[1])' "$line" && echo "valid JSON-LD"; done
done
