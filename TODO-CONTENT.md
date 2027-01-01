# Open content gaps (Round 2)

No `TODO_CONTENT` token renders anywhere in the built site. Tokens live only in Hugo/JS comments and are listed here.

| Marker | Missing content | Where it appears | Owner / status |
|---|---|---|---|
| `TODO_CONTENT(studio-hours)` | Real studio hours (🛑 answer #1) | `/`, `/contact`, footer | Omitted entirely so no "Hours:" label shows |
| `TODO_CONTENT(sponsors)` | Confirmed sponsor names / acknowledgements | `/` trust bar | Sponsors item omitted |
| `TODO_CONTENT(instructor-name-*)` | Instructor names for all six classes | Home, `/classes`, `/schedule` | Instructor line omitted |
| `TODO_CONTENT(breakdance-days)` | Real day(s) for Break-Dance | Home, `/classes`, `/schedule` | Falls back to "Call for days" |
| `TODO_CONTENT(alt-text-choreography)` | Authored alt text for Choreography photo | Home, `/classes` | Uses class title as alt |
| `TODO_CONTENT(alt-text-cheerleading)` | Authored alt text for Cheerleading photo | Home, `/classes` | Uses class title as alt |
| `TODO_CONTENT(alt-text-classes-full-width)` | Authored alt text for full-width classes image | `/classes` | Image rendered decorative (`alt=""`) |
| `TODO_CONTENT(donation-endpoint)` | Confirmed donation provider/URL | `/donate`, `/es/donar` | Single constant `site/data/site.json → donate.donateUrl` (Network for Good project 53435 fallback) |
| `TODO_CONTENT(donate-thanks-return-url)` | Provider return URL to `/donate/thanks/` | `/donate`, `/es/donar` | Not wired; presets deep-link with `?amount=` and `?frequency=` |
| `TODO_CONTENT(donation-receipt-language)` | Confirmed receipt wording | `/donate/thanks`, `/es/donar/gracias` | Omitted |
| `TODO_CONTENT(financials-fy2023-2024)` | FY2023/FY2024 990EZ (🛑 answer #3) | `/financials`, `/es/finanzas` | Page states most recent filed is FY2022 and links ProPublica |
| Price verification | `site/data/pricing.json → verified: false` | Cards, hero, schedule, schema | `$35 per session` comes from one object; confirm once |
| Inbox confirmation | Does `info@enlastablas.org` receive mail? (🛑 answer #2) | Footer, contact, forms | Kept as only public address |
