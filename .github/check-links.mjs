// PR check: every relative link in a markdown file points at a file or directory that exists.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
const md = d => readdirSync(d, { withFileTypes: true }).flatMap(e => e.name.startsWith('.') || e.name === 'node_modules' ? [] : e.isDirectory() ? md(join(d, e.name)) : e.name.endsWith('.md') ? [join(d, e.name)] : []);
const bad = [];
for (const f of md('.')) for (const [, h] of readFileSync(f, 'utf8').matchAll(/\]\(([^)#\s]+)(?:#[^)]*)?\)/g)) {
  if (/^[a-z]+:/i.test(h)) continue;
  const p = join(dirname(f), h);
  if (!existsSync(p) || (h.endsWith('/') && !existsSync(join(p, 'README.md')))) bad.push(`${f} -> ${h}`);
}
if (bad.length) { console.error('Broken links:\n' + bad.join('\n')); process.exit(1); }
console.log('links ok');
