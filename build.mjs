// Build: pages/*.md -> dist/<name>/index.html; src/home.html -> dist/index.html.
// Usage: node build.mjs   (no network, one dependency: marked)
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync } from 'node:fs';
import { marked } from 'marked';

const PAGES = [
  ['mission', 'Mission'], ['principles', 'Principles'], ['bottlenecks', 'Bottlenecks'],
  ['levels', 'Levels'], ['architectures', 'Architectures'], ['ideas', 'Ideas to track'],
  ['instructions', 'Project instructions'], ['setup', 'Setup prompt'], ['influences', 'Influences'],
];
const OUT = 'dist';
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// root: relative prefix to the site root, so dist/ works from file:// and any host.
const nav = (cur, root) => `<nav class="site"><a class="brand${cur === '' ? ' cur' : ''}" href="${root}">Factory</a>${
  PAGES.map(([p, t]) => `<a${cur === p ? ' class="cur" aria-current="page"' : ''} href="${root}${p}/">${t}</a>`).join('')}</nav>`;

const NAVCSS = readFileSync('src/nav.css', 'utf8');
const PAGECSS = readFileSync('src/page.css', 'utf8');
// A copy button on each code block (the setup prompt is meant to be pasted).
const COPY = `<script>document.querySelectorAll('pre').forEach(p=>{const b=document.createElement('button');b.type='button';b.className='copy';b.textContent='Copy';b.onclick=()=>navigator.clipboard.writeText(p.innerText).then(()=>{b.textContent='Copied';setTimeout(()=>b.textContent='Copy',1500)},()=>{b.textContent='Select and copy'});p.before(b)})</script>`;

// Tables: give each cell its column header as data-label so narrow screens can stack rows.
function labelTables(html) {
  return html.replace(/<table>([\s\S]*?)<\/table>/g, (t, inner) => {
    const heads = [...inner.matchAll(/<th(?:\s[^>]*)?>([\s\S]*?)<\/th>/g)].map(m => m[1].replace(/<[^>]+>/g, ''));
    const body = inner.replace(/<tr>([\s\S]*?)<\/tr>/g, (r, cells) => {
      let i = 0;
      return '<tr>' + cells.replace(/<td([^>]*)>/g, (m, a) => `<td${a} data-label="${esc(heads[i++] || '')}">`) + '</tr>';
    });
    return `<div class="tw${heads[0] === '#' ? ' num' : ''}"><table>${body}</table></div>`;
  });
}

for (const [name, title] of PAGES) {
  const md = readFileSync(`pages/${name}.md`, 'utf8');
  const h1 = (md.match(/^# (.+)$/m) || [, title])[1];
  const lede = (md.match(/^> (.+)$/m) || [, ''])[1];
  const html = labelTables(marked.parse(md));
  const page = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} · The factory model</title>
<meta name="description" content="${esc(lede.replace(/[*_`]/g, '') || h1)}">
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Source+Serif+4:opsz,wght@8..60,600&display=swap">
<style>${PAGECSS}${NAVCSS}</style>
</head>
<body>
${nav(name, '../')}
<main class="wrap doc">
${html}
</main>
${html.includes('<pre>') ? COPY : ''}
</body>
</html>
`;
  mkdirSync(`${OUT}/${name}`, { recursive: true });
  writeFileSync(`${OUT}/${name}/index.html`, page);
}

const home = readFileSync('src/home.html', 'utf8')
  .replace('<!--NAVCSS-->', NAVCSS)
  .replace('<!--NAV-->', nav('', './'));
writeFileSync(`${OUT}/index.html`, home);
writeFileSync(`${OUT}/favicon.svg`, readFileSync('src/favicon.svg'));

// Checks: every page built, every nav link resolves.
const built = readdirSync(OUT);
for (const [p] of PAGES) if (!built.includes(p)) { console.error(`FAILED: missing ${p}`); process.exit(1); }
console.log(`built ${PAGES.length + 1} pages into ${OUT}/`);
