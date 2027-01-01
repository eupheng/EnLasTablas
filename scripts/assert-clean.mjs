// scripts/assert-clean.mjs — fails the build if a stranger could see repo words
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
const ROOT = process.env.PUBLISH_DIR ?? 'dist';
const BAD = [/TODO_CONTENT/i, /TODO_/, /Coming Soon/i, /\{\{[A-Z_]+\}\}/, /\{\{\/\*/];
const hits = [];
(function walk(d){ for (const f of readdirSync(d)) { const p = join(d,f);
  if (statSync(p).isDirectory()) walk(p);
  else if (/\.(html|xml|json|txt|js)$/.test(p)) {
    const t = readFileSync(p,'utf8').replace(/<!--[\s\S]*?-->/g,'');
    if (BAD.some(r => r.test(t))) hits.push(p); } } })(ROOT);
if (hits.length) { console.error('❌ forbidden strings:\n'+hits.join('\n')); process.exit(1); }
console.log('✅ assert-clean: no forbidden strings in', ROOT);
