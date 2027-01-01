// Generates /sitemap.xml from built HTML pages (canonical + hreflang pairs).
import { readdirSync, readFileSync, statSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const ROOT = process.env.PUBLISH_DIR ?? 'dist';
const EXCLUDE = [/^\/en\//, /^\/admin\//, /^\/404\.html$/, /^\/thank-you\//, /^\/interest\//, /^\/support\//, /^\/es\/gracias\//, /^\/es\/interes\//, /^\/es\/donar\/gracias\//, /^\/donate\/thanks\//];
const pages = [];
function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    if (f !== 'index.html') continue;
    const rel = p.slice(ROOT.length).replace(/\\/g, '/').replace(/index\.html$/, '');
    if (EXCLUDE.some((r) => r.test(rel))) continue;
    const html = readFileSync(p, 'utf8');
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/);
    if (!canonical) continue;
    const alts = {};
    for (const m of html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)) alts[m[1]] = m[2];
    pages.push({ path: rel, loc: canonical[1], alts });
  }
}
if (!existsSync(ROOT)) { console.error('publish dir missing:', ROOT); process.exit(1); }
walk(ROOT);
pages.sort((a, b) => a.loc.localeCompare(b.loc));
const lastmod = new Date().toISOString().slice(0, 10);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const out = [];
out.push('<?xml version="1.0" encoding="utf-8"?>');
out.push('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">');
for (const p of pages) {
  out.push('  <url>');
  out.push(`    <loc>${esc(p.loc)}</loc>`);
  out.push(`    <lastmod>${lastmod}</lastmod>`);
  for (const [lang, href] of Object.entries(p.alts)) {
    out.push(`    <xhtml:link rel="alternate" hreflang="${esc(lang)}" href="${esc(href)}"/>`);
  }
  out.push('  </url>');
}
out.push('</urlset>');
writeFileSync(join(ROOT, 'sitemap.xml'), out.join('\n') + '\n');
console.log(`sitemap.xml written with ${pages.length} URLs`);
