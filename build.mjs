// Build: pages/<name>.md -> dist/<name>/index.html; pages/<name>/<sub>.md -> dist/<name>/<sub>/index.html;
// src/home.html -> dist/index.html.
// Usage: node build.mjs   (no network, one dependency: marked)
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, existsSync } from 'node:fs';
import { marked } from 'marked';

const PAGES = [
  ['mission', 'Mission'], ['inspiration', 'Inspiration'], ['examples', 'Examples'],
  ['levels', 'Maturity levels'], ['setup', 'Setup prompt'],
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

const TOGGLE = `<script>{const v=document.querySelector('.mdview'),r=v.querySelector('.mdr'),s=v.querySelector('.mds');v.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{const src=b.dataset.v==='s';r.hidden=src;s.hidden=!src;v.querySelectorAll('[data-v]').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)})});const c=v.querySelector('.mdcopy');c.onclick=()=>navigator.clipboard.writeText(s.textContent).then(()=>{c.textContent='Copied';setTimeout(()=>c.textContent='Copy',1500)},()=>{c.textContent='Select and copy'})}</script>`;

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

function render(file, cur, title, root, out) {
  // <!--include:path--> shows a markdown file rendered, with a toggle to its source and a copy button.
  let inc = '';
  const md = readFileSync(file, 'utf8').replace(/^<!--include:(.+?)-->$/m, (m, f) => {
    const src = readFileSync(f.trim(), 'utf8');
    inc = `<div class="mdview"><div class="mdbar" role="group" aria-label="View"><button type="button" class="on" data-v="r" aria-pressed="true">Rendered</button><button type="button" data-v="s" aria-pressed="false">Markdown</button><button type="button" class="mdcopy" aria-live="polite">Copy</button></div><div class="mdr">${marked.parse(src).replace(/<(\/?)h([1-5])/g, (m, c, n) => `<${c}h${+n + 1}`)}</div><pre class="mds" hidden>${esc(src)}</pre></div>${TOGGLE}`;
    return '<p>INCLUDE-HERE</p>';
  });
  const h1 = (md.match(/^# (.+)$/m) || [, title])[1];
  title = title || h1;
  const lede = (md.match(/^> (.+)$/m) || [, ''])[1];
  const html = labelTables(marked.parse(md)).replace('<p>INCLUDE-HERE</p>', () => inc).replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (m, n, t) =>
    `<h${n} id="${t.replace(/<[^>]+>/g, '').toLowerCase().replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}">${t}</h${n}>`);
  const page = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} · The factory model</title>
<meta name="description" content="${esc(lede.replace(/[*_`]/g, '') || h1)}">
<link rel="icon" href="${root}favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Source+Serif+4:opsz,wght@8..60,600&display=swap">
<style>${PAGECSS}${NAVCSS}</style>
</head>
<body>
${nav(cur, root)}
<main class="wrap doc">
${html}
</main>
${html.includes('<pre>') ? COPY : ''}
</body>
</html>
`;
  mkdirSync(out, { recursive: true });
  writeFileSync(`${out}/index.html`, page);
}

let count = 0;
for (const [name, title] of PAGES) {
  render(`pages/${name}.md`, name, title, '../', `${OUT}/${name}`); count++;
  // Subpages: pages/<name>/<sub>.md, linked from the parent page.
  if (existsSync(`pages/${name}`)) for (const f of readdirSync(`pages/${name}`).filter(f => f.endsWith('.md'))) {
    render(`pages/${name}/${f}`, name, '', '../../', `${OUT}/${name}/${f.slice(0, -3)}`); count++;
  }
}

const home = readFileSync('src/home.html', 'utf8')
  .replace('<!--NAVCSS-->', NAVCSS)
  .replace('<!--NAV-->', nav('', './'));
writeFileSync(`${OUT}/index.html`, home);
writeFileSync(`${OUT}/favicon.svg`, readFileSync('src/favicon.svg'));
writeFileSync(`${OUT}/factory-setup.md`, readFileSync('prompt/factory-setup.md'));

// Checks: every page built, every nav link resolves.
const built = readdirSync(OUT);
for (const [p] of PAGES) if (!built.includes(p)) { console.error(`FAILED: missing ${p}`); process.exit(1); }
// Every relative link in a built page must resolve to a built page.
const bad = [];
const walk = d => readdirSync(d, { withFileTypes: true }).forEach(e => {
  const p = `${d}/${e.name}`;
  if (e.isDirectory()) return walk(p);
  if (!p.endsWith('.html')) return;
  for (const [, h] of readFileSync(p, 'utf8').matchAll(/href="([^"#:]*\/)"/g)) {
    const t = new URL(h, `file:///${p}`).pathname.slice(1);
    if (!existsSync(`${t}index.html`)) bad.push(`${p} -> ${h}`);
  }
});
walk(OUT);
if (bad.length) { console.error('FAILED: broken links\n' + bad.join('\n')); process.exit(1); }
console.log(`built ${count + 1} pages into ${OUT}/`);
