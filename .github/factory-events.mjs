// Live factory stats (factory:svclive): posts one content-free event to gg-factory from GitHub Actions (.github/workflows/factory-events.yml).
// Same file in all four calumsbaird repos (copies). Writes D1 gg-telemetry through api.cloudflare.com with the repo's CLOUDFLARE_API_TOKEN
// secret (D1 Edit); a repo without it logs and skips (the daily sweep seeds its PRs).
//   pull_request(_target) -> {type: 'pr', number, created, closed, merged, draft, at, fixes}  (no titles, bodies or branch names;
//   fixes = the board task ids on the body's `Fixes:` lines, so board-sync can list the PR on its task: factory audit 2026-12-07 P3)
//   push to main (umbrella only) -> {type: 'board', map, board}               (board queues, same buildMap the site build runs)
//   workflow_run of a "deploy gg-*" workflow -> {type: 'deploy', worker, at, build, ok}
//   any PR event also reconciles: this repo's PRs that D1 still has open but GitHub lists as closed get their real close/merge time
//   (a missed event healed at the repo's next PR event, not the daily sweep; factory:flowbn1). Needs GITHUB_TOKEN (pull-requests: read).
// Never fails the run: any error is logged and the step exits 0.
import fs from 'node:fs';

const iso = (t) => (t ? new Date(t).toISOString() : null);
/** Board task ids (`area:name`) on a PR body's `Fixes:` lines; `chat:<time>` refs are asks, not tasks. */
export const fixesOf = (body) => [...new Set([...String(body ?? '').matchAll(/^\s*Fixes:\s*(.+)$/gim)].flatMap((m) => m[1].split(/[,\s]+/))
  .map((x) => x.replace(/^[`'"]+|[`'".]+$/g, '')).filter((x) => /^[a-z][\w-]*:[\w.-]+$/i.test(x) && !/^chat:/i.test(x)))].slice(0, 10);

async function eventBody(name, ev) {
  if (name === 'pull_request' || name === 'pull_request_target') { // _target: runs for conflicted PRs too (factory:flowbn1)
    const p = ev.pull_request;
    return { type: 'pr', number: p.number, created: iso(p.created_at), closed: iso(p.closed_at), merged: iso(p.merged_at), draft: !!p.draft, at: iso(p.updated_at), fixes: fixesOf(p.body) };
  }
  if (name === 'push') {
    const { buildMap } = await import(new URL('../factory/telemetry/mapdata.mjs', import.meta.url));
    const read = (f) => { try { return fs.readFileSync(f, 'utf8'); } catch { return ''; } };
    const board = read('factory/board.yaml');
    return { type: 'board', map: buildMap({ board, foryou: read('factory/foryou.md') }), board };
  }
  if (name === 'workflow_run') {
    const r = ev.workflow_run, w = /deploy (gg-[a-z]+|factory-site)/.exec(r.name ?? '')?.[1];
    if (!w || r.conclusion === 'cancelled' || r.conclusion === 'skipped') return null;
    return { type: 'deploy', worker: w, at: iso(r.updated_at), build: r.head_sha, ok: r.conclusion === 'success' };
  }
  return null;
}

/** The same writes as site/worker/live.js ingestGh, straight into D1 through api.cloudflare.com (Bot Fight Mode on csbaird.com 403s
 *  Actions runners, so the Worker endpoint is unreachable from here). Account and database are looked up by name: no ids in the repo. */
export function statements(body, repo, now = new Date().toISOString()) {
  const S = [
    ['CREATE TABLE IF NOT EXISTS gh_prs (repo TEXT NOT NULL, n INTEGER NOT NULL, created TEXT, closed TEXT, merged TEXT, draft INTEGER NOT NULL DEFAULT 0, updated TEXT, PRIMARY KEY (repo, n))'],
    ['CREATE TABLE IF NOT EXISTS svc_inputs (k TEXT PRIMARY KEY, at TEXT NOT NULL, data TEXT NOT NULL)'],
    ['CREATE TABLE IF NOT EXISTS deploys (worker TEXT NOT NULL, at TEXT NOT NULL, build TEXT, ok INTEGER NOT NULL DEFAULT 1, PRIMARY KEY (worker, at))'],
  ];
  if (body.type === 'pr') S.push([`INSERT INTO gh_prs (repo, n, created, closed, merged, draft, updated) VALUES (?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT (repo, n) DO UPDATE SET closed = excluded.closed, merged = excluded.merged, draft = excluded.draft, updated = excluded.updated
    WHERE excluded.updated >= COALESCE(gh_prs.updated, '')`, [repo, body.number, body.created, body.closed, body.merged, body.draft ? 1 : 0, body.at ?? now]]);
  if (body.type === 'pr' && body.fixes?.length) { // after the upsert: reconcile() replays statements(...).slice(3)
    S.push(['CREATE TABLE IF NOT EXISTS pr_fixes (repo TEXT NOT NULL, n INTEGER NOT NULL, task TEXT NOT NULL, PRIMARY KEY (repo, n, task))']);
    for (const t of body.fixes) S.push(['INSERT OR IGNORE INTO pr_fixes (repo, n, task) VALUES (?, ?, ?)', [repo, body.number, t]]);
  }
  if (body.type === 'board') {
    S.push(["INSERT OR REPLACE INTO svc_inputs (k, at, data) VALUES ('map', ?, ?)", [now, JSON.stringify(body.map)]]);
    S.push(["INSERT OR REPLACE INTO svc_inputs (k, at, data) VALUES ('board', ?, ?)", [now, JSON.stringify(body.board)]]);
  }
  if (body.type === 'deploy') S.push(['INSERT OR IGNORE INTO deploys (worker, at, build, ok) VALUES (?, ?, ?, ?)', [body.worker, body.at, body.build ?? null, body.ok === false ? 0 : 1]]);
  return S;
}

/** PR numbers D1 still has open that GitHub no longer lists as open (dbOpen, ghOpen: arrays of numbers). */
export function staleOpen(dbOpen, ghOpen) { const g = new Set(ghOpen.map(Number)); return [...new Set(dbOpen.map(Number))].filter((n) => !g.has(n)); }

async function d1db(token) {
  const api = (p, init = {}) => fetch('https://api.cloudflare.com/client/v4' + p, { ...init, headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' }, signal: AbortSignal.timeout(15000) }).then((r) => r.json());
  const acct = (await api('/accounts')).result?.[0]?.id;
  const db = (await api(`/accounts/${acct}/d1/database?name=gg-telemetry`)).result?.find((d) => d.name === 'gg-telemetry')?.uuid;
  if (!acct || !db) return null;
  return async (sql, params = []) => { const r = await api(`/accounts/${acct}/d1/database/${db}/query`, { method: 'POST', body: JSON.stringify({ sql, params }) }); if (!r.success) throw new Error(`D1 error ${r.errors?.[0]?.code ?? '?'}`); return r.result?.[0]?.results ?? []; };
}

async function d1(token, stmts) {
  const q = await d1db(token); if (!q) return 'no database';
  try { for (const [sql, params = []] of stmts) await q(sql, params); } catch (e) { return e.message; }
  return 'ok';
}

/** Heal missed closes: D1's open rows for this repo vs GitHub's open list; each stale one is fetched and written as a 'pr' event. */
async function reconcile(token, repo, ghToken) {
  const gh = (p) => fetch(`https://api.github.com/repos/${repo}${p}`, { headers: { authorization: `Bearer ${ghToken}`, accept: 'application/vnd.github+json', 'user-agent': 'factory-events' }, signal: AbortSignal.timeout(15000) }).then((r) => (r.ok ? r.json() : Promise.reject(new Error(`GitHub ${r.status}`))));
  const q = await d1db(token); if (!q) return 'no database';
  const dbOpen = (await q('SELECT n FROM gh_prs WHERE repo = ? AND closed IS NULL AND merged IS NULL', [repo])).map((r) => r.n);
  if (!dbOpen.length) return 'nothing open';
  const ghOpen = []; for (let p = 1; p <= 5; p++) { const a = await gh(`/pulls?state=open&per_page=100&page=${p}`); ghOpen.push(...a.map((x) => x.number)); if (a.length < 100) break; }
  const stale = staleOpen(dbOpen, ghOpen).slice(0, 5); // 5: the job has 3 min, each call up to 15 s; the rest heal at the next event
  for (const n of stale) { const body = await eventBody('pull_request', { pull_request: await gh(`/pulls/${n}`) }); for (const [sql, params] of statements(body, repo).slice(3)) await q(sql, params); }
  return stale.length ? `healed ${stale.map((n) => `#${n}`).join(', ')}` : 'in step';
}

const isMain = process.argv[1] && new URL(import.meta.url).pathname === fs.realpathSync(process.argv[1]);
if (isMain) {
  try {
    const ev = JSON.parse(fs.readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'));
    const body = await eventBody(process.env.GITHUB_EVENT_NAME, ev);
    const token = process.env.CLOUDFLARE_API_TOKEN;
    if (!body) console.log('factory-events: nothing to send');
    else if (!token) console.log('factory-events: no CLOUDFLARE_API_TOKEN secret in this repo; the daily sweep covers it');
    else console.log(`factory-events: ${body.type} -> ${await d1(token, statements(body, process.env.GITHUB_REPOSITORY))}`);
    if (body?.type === 'pr' && token && process.env.GITHUB_TOKEN) {
      try { console.log(`factory-events: reconcile -> ${await reconcile(token, process.env.GITHUB_REPOSITORY, process.env.GITHUB_TOKEN)}`); } catch (e) { console.log(`factory-events: reconcile failed (${String(e.message).split('\n')[0]})`); }
    }
  } catch (e) { console.log(`factory-events: failed (${String(e.message).split('\n')[0]})`); }
  process.exit(0);
}
