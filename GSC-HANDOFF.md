# Google Search Console handoff

## Resubmit sitemap
- `https://enlastablas.org/sitemap.xml` (regenerated at build; includes EN + `/es/*`, excludes `/en/`, admin, thank-you, interest).

## URLs to request re-index
- `https://enlastablas.org/`
- `https://enlastablas.org/classes/`
- `https://enlastablas.org/schedule/`
- `https://enlastablas.org/events/`
- `https://enlastablas.org/about/`
- `https://enlastablas.org/donate/`
- `https://enlastablas.org/contact/`
- `https://enlastablas.org/privacy/`
- `https://enlastablas.org/terms/`
- `https://enlastablas.org/accessibility/`
- `https://enlastablas.org/financials/`
- `https://enlastablas.org/es/`
- `https://enlastablas.org/es/clases/`
- `https://enlastablas.org/es/horario/`
- `https://enlastablas.org/es/eventos/`
- `https://enlastablas.org/es/nosotros/`
- `https://enlastablas.org/es/donar/`
- `https://enlastablas.org/es/contacto/`
- `https://enlastablas.org/es/privacidad/`
- `https://enlastablas.org/es/accesibilidad/`
- `https://enlastablas.org/es/finanzas/`
- All four `/events/<slug>/` event pages

## 410 list (Removals / crawl cleanup)
- `/post`, `/post/*` (template demo blog)
- `/wp-content/*`, `/wp-includes/*`, `/wp-json/*`
- `/xmlrpc.php`, `/wp-login.php`, `/wp-admin/*`, `/readme.html`
- Unmatched `/event/*`
- `/?author=:id`

## 301 list (expect Google to move signals)
- `/products`, `/products/:slug` → `/classes`, `/classes/:slug`
- `/values` → `/about`
- `/our-story` → `/about`
- `/support-us` → `/donate`
- `/contact-us` → `/contact`
- `/event/:slug` → `/events/:slug`
- `www.` + `http://` → `https://enlastablas.org/:splat`
