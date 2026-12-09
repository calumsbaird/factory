// Build: pages/<name>.md -> dist/<name>/index.html; pages/<name>/<sub>.md -> dist/<name>/<sub>/index.html;
// src/home.html -> dist/index.html.
// Usage: node build.mjs   (no network, one dependency: marked)
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, existsSync } from 'node:fs';
import { marked } from 'marked';

const PAGES = [
  ['intent', 'Intent'], ['inspiration', 'Inspiration'], ['examples', 'Examples'],
  ['levels', 'Maturity levels'], ['setup', 'Setup prompt'],
];
const OUT = 'dist';
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// root: relative prefix to the site root, so dist/ works from file:// and any host.
// Set to the public repo URL to show GitHub links in the nav and footer.
const REPO = 'https://github.com/calumsbaird/factory';
const GH = '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';
const THEME = `<button type="button" class="theme" aria-label="Toggle light and dark mode" title="Light / dark"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M8 1.5a6.5 6.5 0 0 1 0 13z" fill="currentColor"/></svg></button><script>{const r=document.documentElement,k='theme',t=localStorage.getItem(k);if(t)r.dataset.theme=t;document.currentScript.previousElementSibling.onclick=()=>{const d=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;r.dataset.theme=d?'light':'dark';localStorage.setItem(k,r.dataset.theme)}}</script>`;
const FOOTER = `<footer class="site"><div><span>© 2026 <a href="https://csbaird.com/">csbaird.com</a></span>${REPO ? `<a class="gh" href="${REPO}">${GH}<span>Star on GitHub</span></a>` : ''}</div></footer>`;
const nav = (cur, root) => `<nav class="site"><a class="brand${cur === '' ? ' cur' : ''}" href="${root}">Factory</a>${
  PAGES.map(([p, t]) => `<a${cur === p ? ' class="cur" aria-current="page"' : ''} href="${root}${p}/">${t}</a>`).join('')}<span class="tools">${REPO ? `<a class="gh" href="${REPO}" aria-label="GitHub repository">${GH}</a>` : ''}${THEME}</span></nav>`;

const NAVCSS = readFileSync('src/nav.css', 'utf8');
const PAGECSS = readFileSync('src/page.css', 'utf8');
// A copy button on each code block (the setup prompt is meant to be pasted).
const COPY = `<script>document.querySelectorAll('pre').forEach(p=>{const b=document.createElement('button');b.type='button';b.className='copy';b.textContent='Copy';b.onclick=()=>navigator.clipboard.writeText(p.innerText).then(()=>{b.textContent='Copied';setTimeout(()=>b.textContent='Copy',1500)},()=>{b.textContent='Select and copy'});p.before(b)})</script>`;

const TOGGLE = `<script>{const v=document.querySelector('.mdview'),r=v.querySelector('.mdr'),s=v.querySelector('.mds');v.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{const src=b.dataset.v==='s';r.hidden=src;s.hidden=!src;v.querySelectorAll('[data-v]').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)})});const c=v.querySelector('.mdcopy'),l=c.querySelector('span');c.onclick=()=>navigator.clipboard.writeText(s.textContent).then(()=>{l.textContent='Copied';setTimeout(()=>l.textContent='Copy',1500)},()=>{l.textContent='Select and copy'})}</script>`;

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

// Sections: split a page's top-level HTML into <section class="sn"> blocks at each h2, h3, figure and
// list intro ("…:" paragraph), so wide screens can show one block per screen with a gentle snap.
// A heading block with little under it joins the next one. Pages with nested structure (levels, setup) are left whole,
// and Mission stays one continuous document.
function sections(html) {
  if (/class="lvl"|class="mdview"/.test(html)) return html;
  const parts = html.split(/(?=<h[23][\s>]|<figure[\s>]|<p>(?:(?!<\/p>)[\s\S])*?:<\/p>\s*<ul>)/);
  const out = [];
  for (const p of parts) {
    const prev = out[out.length - 1];
    if (prev && /^<h[23][\s>]/.test(prev) && prev.replace(/<[^>]+>/g, '').trim().length < 140) out[out.length - 1] = prev + p;
    else out.push(p);
  }
  return out.length < 2 ? html : out.map(p => `<section class="sn">${p}</section>`).join('');
}


// Intent: intent/INTENT.md is the source; /intent/ is a presentation generated from it,
// with the raw markdown one toggle away (and at /intent.md) for agents.
function parseIntent(md) {
  const L = md.split('\n'), out = { hook: [], problems: [], givens: [], goals: [] };
  let sec = '', cur = null, para = [];
  const flush = () => { if (!para.length) return; const t = para.join(' '); para = [];
    if (sec === 'need' && !cur) out.hook.push(t);
    else if (sec === 'need' && cur) cur.body = (cur.body ? cur.body + ' ' : '') + t;
    else if (sec === 'goals' && cur) { const m = t.match(/^Measure:\s*(.*)$/); if (m) cur.measure = m[1]; } };
  for (const l of L) {
    if (/^# /.test(l)) { out.title = l.slice(2).trim(); continue; }
    if (/^> /.test(l) && !sec) { out.lede = l.slice(2).trim(); continue; }
    if (/^## /.test(l)) { flush(); cur = null; const h = l.slice(3).toLowerCase(); sec = h.startsWith('need') ? 'need' : h.startsWith('assumption') ? 'givens' : h.startsWith('goal') ? 'goals' : ''; continue; }
    if (/^### /.test(l)) { flush(); const t = l.slice(4).trim();
      if (sec === 'need') out.problems.push(cur = { title: t });
      if (sec === 'goals') { const m = t.match(/^(G\d+)\.?\s*(.*)$/); out.goals.push(cur = { num: m ? m[1] : '', title: m ? m[2] : t, items: [] }); }
      continue; }
    if (/^- /.test(l)) { flush(); const t = l.slice(2).trim();
      if (sec === 'givens') { const m = t.match(/^\*\*(Constraint|Assumption):\s*(.+?)\.?\*\*\s*(.*)$/i); if (m) out.givens.push({ kind: m[1].toLowerCase(), title: m[2][0].toUpperCase() + m[2].slice(1), body: m[3] }); }
      if (sec === 'goals' && cur) { const planned = /\(planned\)\s*$/i.test(t); cur.items.push({ text: t.replace(/\s*\(planned\)\s*$/i, ''), planned }); }
      continue; }
    if (l.trim() === '') flush(); else para.push(l.trim());
  }
  flush();
  return out;
}
const il = s => marked.parseInline(s);
const slug = t => t.replace(/<[^>]+>/g, '').toLowerCase().replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// One small diagram per problem, by the problem's slug; anything else gets the generic one.
const PROBLEM_ICONS = {
  'mushy-humans': '<path class="f" d="M52 52c-12-14-4-38 20-42s44 6 40 26-10 26-30 26-22 2-30-10z"/><circle class="hf" cx="70" cy="32" r="2.5"/><circle class="hf" cx="92" cy="30" r="2.5"/><path class="h" d="M70 46c6-3 14 3 22-1"/><path class="s" d="M118 14c6 4 6 10 0 14M126 10c9 7 9 17 0 22"/>',
  'limited-human-bandwidth': '<rect class="f" x="8" y="14" width="56" height="42" rx="4"/><path class="s" d="M18 26h36M18 35h36M18 44h36"/><path class="h" d="M64 31h32v8H64"/><rect class="s" x="96" y="25" width="10" height="20" rx="2"/><path class="h" d="M112 35h36" stroke-dasharray="2 4"/>',
  'solve-the-right-problem': '<circle class="s" cx="100" cy="35" r="26"/><circle class="s" cx="100" cy="35" r="15"/><circle class="hf" cx="100" cy="35" r="4"/><path class="h" d="M14 14l52 8M58 16l8 6-9 4"/>',
  'solve-it-quickly': '<rect class="f" x="10" y="26" width="16" height="16" rx="3"/><rect class="f" x="34" y="26" width="16" height="16" rx="3"/><rect class="f" x="58" y="26" width="16" height="16" rx="3"/><path class="h" d="M84 34h58M134 27l8 7-8 7"/>',
  'find-the-bottleneck': '<rect class="f" x="6" y="22" width="40" height="26" rx="4"/><rect class="f" x="114" y="22" width="40" height="26" rx="4"/><rect class="f" x="62" y="22" width="36" height="26" rx="4" style="stroke:var(--hum)"/><circle class="hf" cx="58" cy="14" r="3"/><circle class="hf" cx="68" cy="14" r="3"/><circle class="hf" cx="78" cy="14" r="3"/><circle class="hf" cx="88" cy="14" r="3"/><circle class="hf" cx="98" cy="14" r="3"/>',
  'messy-bug-reports': '<rect class="f" x="16" y="10" width="38" height="26" rx="4" transform="rotate(-8 35 23)"/><rect class="f" x="62" y="30" width="38" height="26" rx="4" transform="rotate(6 81 43)"/><rect class="f" x="106" y="12" width="38" height="26" rx="4" transform="rotate(-4 125 25)"/><path class="h" d="M30 22h12M76 42h10M120 24h12"/>',
};
const ICON = '<rect class="f" x="50" y="8" width="60" height="54" rx="6"/><path class="s" d="M60 22h40M60 32h40M60 42h26"/>';
function renderIntent(md, tpl) {
  const d = parseIntent(md);
  const problems = d.problems.map(p => `<li class="slide" id="${slug(p.title)}"><svg viewBox="0 0 160 70" aria-hidden="true">${PROBLEM_ICONS[slug(p.title)] || ICON}</svg><h3>${il(p.title)}</h3><p>${il(p.body || '')}</p></li>`).join('');
  const givens = d.givens.map(g => `<div class="card ${g.kind}"><span class="tag">${g.kind}</span><h3>${il(g.title)}</h3><p>${il(g.body)}</p></div>`).join('');
  const goals = d.goals.map(g => `<article class="goal"><span class="gnum">${g.num}</span><h3>${il(g.title)}</h3>${g.measure ? `<p class="measure"><span>Measure</span>${il(g.measure)}</p>` : ''}<ul>${g.items.map(o => `<li${o.planned ? ' class="planned"' : ''}>${il(o.text)}${o.planned ? '<span class="badge">Planned</span>' : ''}</li>`).join('')}</ul></article>`).join('');
  return tpl
    .replace('<!--TITLE-->', () => il(d.title || 'Intent'))
    .replace('<!--LEDE-->', () => il(d.lede || ''))
    .replace('<!--HOOK-->', () => d.hook.map(p => `<p>${il(p)}</p>`).join(''))
    .replace('<!--PROBLEMS-->', () => problems)
    .replace('<!--GIVENS-->', () => givens)
    .replace('<!--GOALS-->', () => goals)
    .replace('<!--MD-->', () => esc(md))
    .replace('<!--TEMPLATE-->', () => esc(readFileSync('intent/TEMPLATE.md', 'utf8')));
}

function render(file, cur, title, root, out) {
  // <!--include:path--> shows a markdown file rendered, with a toggle to its source and a copy button.
  let inc = '';
  const md = readFileSync(file, 'utf8').replace(/^<!--include:(.+?)-->$/m, (m, f) => {
    const src = readFileSync(f.trim(), 'utf8');
    inc = `<div class="mdview"><div class="mdbar"><span class="seg" role="group" aria-label="View"><button type="button" class="on" data-v="r" aria-pressed="true">Preview</button><button type="button" data-v="s" aria-pressed="false">Markdown</button></span><button type="button" class="mdcopy" aria-live="polite"><svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><rect x="5" y="5" width="9" height="9" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M11 3.5V3a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h.5" fill="none" stroke="currentColor" stroke-width="1.2"/></svg><span>Copy</span></button></div><div class="mdr">${marked.parse(src).replace(/<(\/?)h([1-5])/g, (m, c, n) => `<${c}h${+n + 1}`)}</div><pre class="mds" hidden>${esc(src)}</pre></div>${TOGGLE}`;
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
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap">
<style>${PAGECSS}${NAVCSS}</style>
</head>
<body>
${nav(cur, root)}
<main class="wrap doc">
${file === "pages/mission.md" ? html : sections(html)}
</main>
${FOOTER}
${html.includes('<pre>') ? COPY : ''}
</body>
</html>
`;
  mkdirSync(out, { recursive: true });
  writeFileSync(`${out}/index.html`, page);
}

let count = 0;
for (const [name, title] of PAGES) {
  if (name === 'intent') continue; // generated from intent/INTENT.md below
  render(`pages/${name}.md`, name, title, '../', `${OUT}/${name}`); count++;
  // Subpages: pages/<name>/<sub>.md, linked from the parent page.
  if (existsSync(`pages/${name}`)) for (const f of readdirSync(`pages/${name}`).filter(f => f.endsWith('.md'))) {
    render(`pages/${name}/${f}`, name, '', '../../', `${OUT}/${name}/${f.slice(0, -3)}`); count++;
  }
}

const home = readFileSync('src/home.html', 'utf8')
  .replace('<!--NAVCSS-->', NAVCSS)
  .replace('<!--NAV-->', nav('', './'))
  .replace('</body>', FOOTER + '\n</body>');
writeFileSync(`${OUT}/index.html`, home);
// The cloud example is a page of its own (sticky diagram with zoom), like the home page.
mkdirSync(`${OUT}/examples/cloud`, { recursive: true });
writeFileSync(`${OUT}/examples/cloud/index.html`, readFileSync('src/cloud.html', 'utf8')
  .replace('<!--NAVCSS-->', NAVCSS)
  .replace('<!--NAV-->', nav('examples', '../../'))
  .replace('</body>', FOOTER + '\n</body>'));
count++;
mkdirSync(`${OUT}/intent`, { recursive: true });
writeFileSync(`${OUT}/intent/index.html`, renderIntent(readFileSync('intent/INTENT.md', 'utf8'), readFileSync('src/intent.html', 'utf8'))
  .replace('<!--NAVCSS-->', NAVCSS)
  .replace('<!--NAV-->', nav('intent', '../'))
  .replace('</body>', FOOTER + '\n</body>'));
writeFileSync(`${OUT}/intent.md`, readFileSync('intent/INTENT.md'));
writeFileSync(`${OUT}/intent-template.md`, readFileSync('intent/TEMPLATE.md'));
count++;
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
