# Operations notes (Round 2)

## 🛑 Answers still needed

1. **Real studio hours** — currently omitted from footer, home, contact, and schema.
2. **Does `info@enlastablas.org` receive mail?** — kept as the only public address; DNS records below depend on the mailbox provider.
3. **FY2023/FY2024 990EZ** — `/financials` currently states the most recent filed is FY2022 and links ProPublica.

## Email / DNS records to add (Netlify DNS, copy-paste)

Replace the SPF include and DKIM values with the ones your mailbox provider gives you. Do not add two SPF records.

```dns
; CAA — lets Netlify/Let's Encrypt issue certificates
enlastablas.org.        CAA 0 issue "letsencrypt.org"
enlastablas.org.        CAA 0 issuewild "letsencrypt.org"

; SPF — example; use the include(s) from your mailbox provider
enlastablas.org.        TXT "v=spf1 include:<MAILBOX_PROVIDER_SPF_INCLUDE> ~all"

; DKIM — copy the selector and public key from your mailbox provider
<selector>._domainkey.enlastablas.org. TXT "v=DKIM1; k=rsa; p=<MAILBOX_PROVIDER_PUBLIC_KEY>"

; DMARC — start in monitoring mode
_dmarc.enlastablas.org. TXT "v=DMARC1; p=none; rua=mailto:info@enlastablas.org; fo=1"
```

Also confirm the MX records already point at the monitored mailbox before publishing SPF/DKIM/DMARC.

## Donation link

- Single source: `site/data/site.json → donate.donateUrl` (Network for Good project 53435).
- Preset cards currently deep-link with `?amount=` and `?frequency=one-time|monthly`. 🛑 Confirm whether Network for Good honors those query parameters and what return URL it accepts; if not, update `src/js/donate.js` only.

## Rollback plan for a bad 301 batch

1. Revert the redirect commit (`git revert <sha>`) and redeploy production.
2. Verify the restored legacy URLs return 200 again (`curl -sI https://enlastablas.org/support-us/`).
3. In Google Search Console → Removals, withdraw any removal requests for the restored paths; in Sitemaps resubmit `https://enlastablas.org/sitemap.xml`.
4. Re-run `scripts/audit.sh https://enlastablas.org` and confirm `/support-us/`, `/our-story/`, `/contact-us/` no longer 301 until the fix is re-applied.

## Build guardrail

`netlify.toml` runs `node scripts/generate-sitemap.mjs` and `node scripts/assert-clean.mjs` after the build. The assert script fails the deploy if any built HTML/XML/JSON/TXT/JS contains `TODO_CONTENT`, `TODO_`, `Coming Soon`, `{{TOKEN}}`, or unrendered Hugo template comments.

## Forms

Netlify Forms fields: `name`, `email` (required), `phone` (optional), `ageBand`, `class`, `language`, `message`, `consent` (required), plus hidden `class_prefill`, `form-name`, `subject`, and `bot-field` honeypot. No child names, birthdates, or photos are requested. Set the form notification address in Netlify UI to the monitored inbox once confirmed.

## Release notes

This environment produced one preview deploy for the combined Round 2 work rather than five separate PRs (A–E). Batches A–E are all included; see `AUDIT-FIXES-R2.md`.
