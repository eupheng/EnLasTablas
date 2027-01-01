# TODO content and open decisions

## Open 🛑 decisions needed before Batch 2

| Decision | Current safe handling | Where it appears | URL / file |
|---|---|---|---|
| Donation endpoint: keep Network for Good project 53435 or switch to Zeffy/Square? | Built as one swappable constant; NFG project 53435 URL kept as temporary fallback, clearly marked | Donate page, nav/footer Donate button | `/donate/`, `site/data/site.json` (`donate`) |
| Confirm whether provider accepts `amount` / `frequency` query params and what return URL it uses | JS appends params to the single constant and `/donate/thanks/` exists; not claimed as verified | Donate widget | `/donate/`, `/donate/thanks/`, `src/js/donate.js` |
| Which of the four events are real? `2026-12-05` Winter Community Showcase, `2026-12-19` Holiday Open Mic, `2027-01-24` Family Dance Day, `2027-03-13` Spring Recital | All four marked `confirmed: false` and render visible `Por confirmar / TBC`; excluded from JSON-LD when Batch 3 lands | Events index, calendar, event pages | `/events/`, `/events/<slug>/` |
| Is `enlastablas@sbcglobal.net` still the only monitored inbox? | Public contact now uses `info@enlastablas.org`; old address not removed from CMS/redirect planning | Contact page, footer, home | `/contact/`, `site/data/site.json` |
| Approval before deleting old WP page copy, newsletter list, or NFG link | Nothing human-written was deleted. Old WP copy is not present in this repo; newsletter form kept in footer; support copy reused on `/donate/`; NFG kept as fallback | Footer, donate page | `/donate/`, `/support/` |
| FY2023/FY2024 financials for `/financials` (latest known is FY2022) | `/financials` not published in Batch 1 | Batch 4 | pending |

## Batch 1 `TODO_CONTENT` markers

| Marker | Missing content | Where it appears |
|---|---|---|
| `TODO_CONTENT(breakdance-days)` | Real day(s) for Break-Dance | `/schedule/`, `/`, `/classes/` |
| `TODO_CONTENT(instructor-name-pre-ballet)` | Instructor name for Pre-Ballet I & II | `/schedule/`, `/`, `/classes/` |
| `TODO_CONTENT(instructor-name-break-dance)` | Instructor name for Break-Dance | `/schedule/`, `/`, `/classes/` |
| `TODO_CONTENT(instructor-name-hip-hop)` | Instructor name for Hip-Hop | `/schedule/`, `/`, `/classes/` |
| `TODO_CONTENT(instructor-name-beginning-ballet)` | Instructor name for Beginning Ballet | `/schedule/`, `/`, `/classes/` |
| `TODO_CONTENT(instructor-name-choreography-i)` | Instructor name for Choreography I | `/schedule/`, `/`, `/classes/` |
| `TODO_CONTENT(instructor-name-cheerleading)` | Instructor name for Cheerleading | `/schedule/`, `/`, `/classes/` |
| `TODO_CONTENT(alt-text-choreography)` | Authored alt text for Choreography photo | `/`, `/classes/` |
| `TODO_CONTENT(alt-text-cheerleading)` | Authored alt text for Cheerleading photo | `/`, `/classes/` |
| `TODO_CONTENT(alt-text-classes-full-width)` | Authored alt text for full-width classes image | `/classes/` |
| `TODO_CONTENT(studio-hours)` | Studio hours | `/`, footer |
| `TODO_CONTENT(sponsors)` | Sponsor names / acknowledgement copy | `/` trust bar |
| `TODO_CONTENT(donation-endpoint)` | Confirmed donation endpoint URL and provider | `/donate/` |
| `TODO_CONTENT(donate-thanks-return-url)` | Payment provider return URL to `/donate/thanks/` | `/donate/` |
| `TODO_CONTENT(donation-receipt-language)` | Confirmed receipt / acknowledgement wording | `/donate/thanks/` |

## Batch 3 placeholders (not created yet)

`TODO_CONTENT_ES(...)` markers for written Spanish copy on `/es`, `/es/clases`, `/es/horario`, `/es/eventos`, `/es/donar`, `/es/contacto` will be added in Batch 3. No machine-translated Spanish was added in Batch 1.


## Batch 2–5 additions

| Marker / decision | Missing or needed | Where it appears |
|---|---|---|
| `TODO(2027-01-08)` CSP enforcement | Move `Content-Security-Policy-Report-Only` to enforced after 7 clean report days | `netlify.toml` |
| `EMAIL_NOTIFY` / deploy alert destination | Monitored address or Slack webhook for form notifications and failed production deploys | Netlify UI / project settings |
| `TODO_CONTENT(financials-fy2023-2024)` | FY2023 and FY2024 filings (latest public record is FY2022) | `/financials/`, `/es/finanzas/` |
| `TODO_CONTENT(donation-endpoint)` | Still open: confirm Network for Good 53435 vs replacement provider and return URL | `/donate/`, `/es/donar/` |
| `TODO_CONTENT_ES(schedule-review)`, `events-editorial`, `donate-copy-review`, `contact-copy-review` | Human review of Spanish editorial copy | `/es/horario/`, `/es/eventos/`, `/es/donar/`, `/es/contacto/` |
| `TODO_CONTENT_ES(privacy-legal-review)`, `terms-legal-review` | Legal review of Spanish privacy and terms | `/es/privacidad/`, `/es/terminos/` |
| Event confirmations | All four events still `confirmed: false`; excluded from JSON-LD until confirmed | `/events/`, `/es/eventos/` |
| Open 🛑 decisions from Batch 1 | Donation endpoint, event confirmation, monitored inbox, approval to delete old WP copy/newsletter/NFG link | listed above in this file |
