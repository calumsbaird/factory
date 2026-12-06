// Live factory stats (factory:svclive): posts one content-free event to gg-factory from GitHub Actions (.github/workflows/factory-events.yml).
// Same file in all four calumsbaird repos (copies). Auth: this run's GitHub OIDC token (audience gg-factory), so no repo secret.
//   pull_request -> {type: 'pr', number, created, closed, merged, draft, at}    (no titles, bodies or branch names)
//   push to main (umbrella only) -> {type: 'board', map, board}               (board queues, same buildMap the site build runs)
//   workflow_run of a "deploy gg-*" workflow -> {type: 'deploy', worker, at, build, ok}
// Never fails the run: any error is logged and the step exits 0.
import fs from 'node:fs';

const ENDPOINT = process.env.FACTORY_EVENTS_URL || 'https://factory.game.csbaird.com/api/ingest/gh';
const iso = (t) => (t ? new Date(t).toISOString() : null);

async function eventBody(name, ev) {
  if (name === 'pull_request') {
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

try {
  const ev = JSON.parse(fs.readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'));
  const body = await eventBody(process.env.GITHUB_EVENT_NAME, ev);
  if (!body) { console.log('factory-events: nothing to send'); process.exit(0); }
  const t = await fetch(`${process.env.ACTIONS_ID_TOKEN_REQUEST_URL}&audience=gg-factory`, { headers: { authorization: `bearer ${process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN}` } }).then((r) => r.json());
  const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${t.value}` }, body: JSON.stringify(body), signal: AbortSignal.timeout(15000) });
  console.log(`factory-events: ${body.type} -> ${r.status}`);
} catch (e) { console.log(`factory-events: failed (${String(e.message).split('\n')[0]})`); }
process.exit(0);
