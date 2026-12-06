// Live factory stats (factory:svclive): posts one content-free event to gg-factory from GitHub Actions (.github/workflows/factory-events.yml).
// Same file in all four calumsbaird repos (copies). Writes D1 gg-telemetry through api.cloudflare.com with the repo's CLOUDFLARE_API_TOKEN
// secret (D1 Edit); a repo without it logs and skips (the daily sweep seeds its PRs).
//   pull_request(_target) -> {type: 'pr', number, created, closed, merged, draft, at}    (no titles, bodies or branch names)
//   push to main (umbrella only) -> {type: 'board', map, board}               (board queues, same buildMap the site build runs)
//   workflow_run of a "deploy gg-*" workflow -> {type: 'deploy', worker, at, build, ok}
// Never fails the run: any error is logged and the step exits 0.
import fs from 'node:fs';

const iso = (t) => (t ? new Date(t).toISOString() : null);

async function eventBody(name, ev) {
  if (name === 'pull_request' || name === 'pull_request_target') { // _target: runs for conflicted PRs too (factory:flowbn1)
    const p = ev.pull_request;
    return { type: 'pr', number: p.number, created: iso(p.created_at), closed: iso(p.closed_at), merged: iso(p.merged_at), draft: !!p.draft, at: iso(p.updated_at) };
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
  if (body.type === 'board') {
    S.push(["INSERT OR REPLACE INTO svc_inputs (k, at, data) VALUES ('map', ?, ?)", [now, JSON.stringify(body.map)]]);
    S.push(["INSERT OR REPLACE INTO svc_inputs (k, at, data) VALUES ('board', ?, ?)", [now, JSON.stringify(body.board)]]);
  }
  if (body.type === 'deploy') S.push(['INSERT OR IGNORE INTO deploys (worker, at, build, ok) VALUES (?, ?, ?, ?)', [body.worker, body.at, body.build ?? null, body.ok === false ? 0 : 1]]);
  return S;
}

async function d1(token, stmts) {
  const api = (p, init = {}) => fetch('https://api.cloudflare.com/client/v4' + p, { ...init, headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' }, signal: AbortSignal.timeout(15000) }).then((r) => r.json());
  const acct = (await api('/accounts')).result?.[0]?.id;
  const db = (await api(`/accounts/${acct}/d1/database?name=gg-telemetry`)).result?.find((d) => d.name === 'gg-telemetry')?.uuid;
  if (!acct || !db) return 'no database';
  for (const [sql, params = []] of stmts) {
    const r = await api(`/accounts/${acct}/d1/database/${db}/query`, { method: 'POST', body: JSON.stringify({ sql, params }) });
    if (!r.success) return `D1 error ${r.errors?.[0]?.code ?? '?'}`;
  }
  return 'ok';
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
  } catch (e) { console.log(`factory-events: failed (${String(e.message).split('\n')[0]})`); }
  process.exit(0);
}
