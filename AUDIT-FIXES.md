# Audit fixes — Batch 1 (P0)

Framework detected: **Hugo** (static multi-page, webpack for CSS/JS). Because this is Hugo rather than a TypeScript app, the single-source data files requested as `content/classes.ts` and `content/site.ts` live at `site/data/classes.json` and `site/data/site.json`.

Preview URL: Netlify creates the deploy preview from this run after changes are saved. No preview URL was available while authoring, so verification below is limited to static checks and lint. Preview curl/Lighthouse checks are listed as pending.

| Batch 1 item | Status | Files touched | Verification |
|---|---|---|---|
| 1. Kill "Coming Soon" placeholder | Done in repo | Checked `site/` and `src/`; no placeholder existed. `site/content/events/_index.md`, `site/layouts/section/events.html` render a real events page. | `grep -rin "coming soon" --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=dist .` → no matches. Legacy WP maintenance config is not in this repo; Batch 2 redirects handle legacy paths. |
| 2. Header + footer IA, sticky, mobile-first | Done | `site/layouts/partials/nav.html`, `site/layouts/partials/footer.html`, `src/css/imports/_responsive-nav.scss`, `src/css/imports/_site.scss`, `src/index.js` | Static template review; header is sticky, nav is `Clases · Horario · Eventos · Nosotros · Donar`, phone is `tel:+17738054325`, Donate button is outside the hamburger, EN/ES switch present (ES route lands in Batch 3). |
| 3. Route renames + new routes | Done | `site/content/classes/`, `site/content/about/`, `site/content/donate/`, `site/content/schedule/`, `site/layouts/section/classes.html`, `about.html`, `donate.html`, `schedule.html` | Content directories and layouts exist for `/classes`, `/about`, `/donate`, `/contact`, `/schedule`, `/events`. Legacy 301s are Batch 2. |
| 4. `/donate` page | Done with open question | `site/content/donate/_index.md`, `site/content/donate/thanks.md`, `site/layouts/section/donate.html`, `site/layouts/_default/donate-thanks.html`, `site/data/site.json`, `src/js/donate.js` | JSON parse check on `site/data/site.json`; presets $35 / $175 / $420, monthly toggle, EIN 20-5008764, tax statement, how-gift-used copy from existing support copy, `/donate/thanks/` route. Single endpoint constant in `site/data/site.json`; Network for Good project 53435 kept as temporary fallback and marked `TODO_CONTENT(donation-endpoint)`. |
| 5. `/schedule` table from one data file | Done | `site/data/classes.json`, `site/content/schedule/_index.md`, `site/layouts/section/schedule.html` | JSON parse check on `site/data/classes.json`; table columns Day × Class × Ages × Price × Instructor; `$35` now paired with `per session` from existing copy; `Various Days` replaced by `TODO_CONTENT(breakdance-days)`. |
| 6. Homepage order | Done | `site/content/_index.md`, `site/layouts/index.html`, `site/layouts/partials/class-cards.html` | Static template review: value prop → 3 CTAs (Enroll/Schedule/Donate) → server-rendered class cards with photo + instructor line → Elena quote → EIN/board/sponsor trust bar → clickable address, OSM static map, hours, phone, email. Missing instructor/hours/sponsor data marked `TODO_CONTENT`. |
| 7. Delete template demo blog; event TBC handling | Done; event confirmation open | Removed `site/content/post/`, `site/layouts/post/`, `site/layouts/partials/blog.html`; removed CMS post collection; `site/layouts/partials/event-calendar.html`, `site/layouts/section/events.html`, `site/layouts/events/single.html`, `src/js/calendar.js`, event front matter | `find site/content -path '*post*'` → none. All four events set `confirmed: false` and render visible `Por confirmar / TBC`. JSON-LD exclusion is Batch 3. |
| 8. Copy/layout bugs | Done | `site/content/contact/_index.md`, `site/layouts/section/contact.html`, `site/layouts/section/about.html`, `site/layouts/partials/media-block*.html`, `site/layouts/partials/contact-form.html`, `site/layouts/section/events.html` | No `toe-mail` string anywhere; contact rebuilt with `Contact us` h1 and `Click here to email`; about section headings fixed to h2; board rendered as `<ul>` with name and role spans; heading levels reviewed h1→h2→h3. |

## Additional verification run

- `node -e 'JSON.parse(...)'` on both data files → OK.
- `eslint src` → no output (clean).
- `grep` for `/products`, `/values`, `/post`, `/support` in layouts/content/data → no live route references remain.
- Not yet run (needs deploy preview): `curl` redirect/status checks, Lighthouse, visual/mobile checks.

## Later batches (not started in this step)

Batches 2–5 remain pending per the request to confirm decisions before Batch 2.

---

# Audit fixes — Batches 2–5

Verification note: per project rules no build command was run locally, so preview-only checks (redirect hops, HTTP status codes, Lighthouse, Forms inbox delivery) are marked as pending until the Netlify preview deploys. Static checks run: JSON parse of `site/data/*.json` and `site/i18n/*.json`, `eslint src`, and grep audits.

## Batch 2 (P0) — redirects + header layer

| Item | Status | Files touched | Verification |
|---|---|---|---|
| Legacy 301 table (+ slash variants), template blog and WP residue 410, canonical host/protocol force | Done in repo | `netlify.toml` | Rules reviewed in file; preview curl checks pending. |
| Real 404 page | Done | `site/layouts/404.html` | Static Hugo routes generate `/404.html`; preview `curl /does-not-exist` pending. |
| Security + cache headers | Done | `netlify.toml` | HSTS, nosniff, Referrer-Policy, Permissions-Policy, COOP, X-Frame-Options; immutable asset caching; HTML revalidation. Preview `curl -I` pending. |
| CSP Report-Only built from detected origins | Done; enforce later | `netlify.toml` | Report-Only shipped for fonts.googleapis/gstatic, identity.netlify.com, openstreetmap.org. Dated TODO(2027-01-08) to enforce after 7 clean days. |
| robots.txt, security.txt, sitemap | Done | `site/static/robots.txt`, `site/static/.well-known/security.txt` | Hugo sitemap includes `/es/*`; 410 routes are not generated. |
| Netlify Image CDN + font preload | Done | `site/layouts/index.html`, `site/layouts/partials/class-cards.html`, `site/layouts/partials/head.html` | Image CDN URLs used for hero and class cards; font `display=swap` and stylesheet preload added. |
| Deploy-context noindex on previews/branches | Done | `netlify.toml` | `X-Robots-Tag: noindex, nofollow` for deploy-preview and branch-deploy contexts. |

## Batch 3 (P1) — bilingual, a11y, structured data

| Item | Status | Files touched | Verification |
|---|---|---|---|
| `/es/*` tree with written Spanish routes | Done; editorial review flagged | `site/content/**/*.es.md`, `site/hugo.toml`, `site/i18n/es.json` | `/es/`, `/es/clases/`, `/es/horario/`, `/es/eventos/`, `/es/donar/`, `/es/contacto/`, plus `/es/nosotros/`, `/es/gracias/`, `/es/privacidad/`, `/es/terminos/`, `/es/accesibilidad/`, `/es/finanzas/`, `/es/interes/`. Spanish copy marked `TODO_CONTENT_ES` where human review is required. |
| hreflang pairs + x-default + `<html lang>` | Done | `site/layouts/partials/head.html`, `site/layouts/_default/baseof.html` | Uses `.AllTranslations`; `en-US` / `es-419` / `x-default`; `<html lang>` uses language code. |
| Language switch persists via path prefix | Done | `site/layouts/partials/nav.html` | Switch links to the current page's translation, falling back to `/` and `/es/`. |
| A11y: focus rings, reduced motion, 44px targets, form labels, aria-live, skip link, aria-current | Done | `site/layouts/**`, `src/css/imports/_site.scss`, `site/layouts/partials/form.html` | Focus-visible and reduced-motion CSS verified by review; skip link present; nav uses `aria-current`; forms labeled; status/error regions `role=status`/`role=alert`. Lighthouse pending. |
| JSON-LD Organization, DanceSchool/LocalBusiness, Event (confirmed only), BreadcrumbList | Done | `site/layouts/partials/schema.html` | One data source `site/data/site.json`; EIN, 501c3, sameAs, address, geo, priceRange, hours TODO; events gated on `confirmed: true` (none currently). Preview JSON.parse pending. |
| Per-route title, meta description, canonical, OG 1200×630 | Done | `site/layouts/partials/head.html`, content front matter | `seoTitle` overrides on key routes; home titles match requested EN/ES patterns. |

## Batch 4 (P1) — forms, email, contact

| Item | Status | Files touched | Verification |
|---|---|---|---|
| Contact + class-interest forms on Netlify Forms with honeypot, consent required, age band only | Done in repo | `site/layouts/partials/form.html`, `site/layouts/section/contact.html`, `site/layouts/section/classes.html`, `src/js/forms.js` | Forms have `data-netlify`, `data-netlify-honeypot`, hidden `form-name`, required consent checkbox linking privacy, no child name/birthdate fields. Inline success + error via `aria-live`. Netlify Forms detection enabled via skill script (HTTP 200). Preview submission pending. |
| `/thank-you` success route and `/interest` fallback list | Done | `site/content/thank-you.md`, `site/content/interest.md`, `site/layouts/shortcodes/interest-form.html`, `site/layouts/partials/newsletter-form.html` | Newsletter/interest forms post to Netlify Forms; success page exists in EN and ES. |
| Public email replaced with info@enlastablas.org | Done | `site/data/site.json`, content pages | Contact page and footer use info@enlastablas.org; old sbcglobal address not reintroduced. |
| Privacy, terms, accessibility, financials pages (EN+ES) | Done with TODO | `site/content/privacy.md`, `terms.md`, `accessibility.md`, `financials.md` + `.es.md` | Financials links ProPublica EIN record and marks FY2023/24 as TODO; legal Spanish copy marked for review. |

## Batch 5 — ops + perf

| Item | Status | Files touched | Verification |
|---|---|---|---|
| `/health` function | Done | `netlify/functions/health.ts`, `netlify.toml` | Returns 200 JSON at `/health` via rewrite. Preview curl pending. |
| Preview noindex, cache headers | Done | `netlify.toml` | Included in Batch 2. |
| Deploy failure notification | Blocked | — | Requires a monitored destination address / Slack webhook; not configured because none was provided. Ask the user for `EMAIL_NOTIFY` / Slack URL. |
| Perf budget measurement | Blocked | — | No build was run locally; LCP/CLS/INP and HTML/hero sizes must be measured from the deploy preview (Lighthouse). Structural measures: no client fetch for class cards, lazy images, Image CDN, font preload. |
