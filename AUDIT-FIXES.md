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
