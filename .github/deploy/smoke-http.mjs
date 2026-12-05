#!/usr/bin/env node
// HTTP smoke for one Worker version (used by rollout.mjs; doc factory/deploy/ci.md). Same copies as rollout.mjs.
//   node smoke-http.mjs --host game.csbaird.com [--marker /__version.txt=<text>] "/=200" "/og.png=200:image/png" "/api/bugs=401" ...
// Every request carries Cloudflare-Workers-Version-Overrides: $CF_OVERRIDE when it is set, so it reaches the version
// under test even at 0%. --marker first waits (up to 120 s, while the deployment spreads) until the path's body equals
// the text: proof that the override reached the new version. A check is path=status[|status...][:content-type prefix].
// The zone runs Bot Fight Mode, which challenges some requests from CI runners (403, cf-mitigated: challenge): those are
// retried, then skipped with a warning; the smoke fails if a check fails, or if every check was skipped.
const args = process.argv.slice(2);
let host = "", marker = null; const checks = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--host") host = args[++i];
  else if (args[i] === "--marker") { const [p, ...t] = args[++i].split("="); marker = { path: p, text: t.join("=") }; }
  else checks.push(args[i]);
}
if (!host) { console.error("--host is required"); process.exit(2); }
const headers = { "user-agent": "deploy-smoke/1 (github actions)", "cache-control": "no-cache" };
if (process.env.CF_OVERRIDE) headers["cloudflare-workers-version-overrides"] = process.env.CF_OVERRIDE;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const challenged = (r) => r.headers.get("cf-mitigated") === "challenge";
async function get(p) {
  let r;
  for (let t = 0; t < 4; t++) { r = await fetch(`https://${host}${p}`, { headers, redirect: "manual" }); if (!challenged(r)) return r; await r.arrayBuffer(); await sleep(4000); }
  return r;
}

if (marker) {
  const end = Date.now() + 120000; let last = "";
  for (;;) {
    try { const r = await get(`${marker.path}?t=${Date.now()}`); last = `${r.status} ${(await r.text()).trim().slice(0, 80)}`; if (r.status === 200 && last.slice(4) === marker.text) break; } catch (e) { last = e.message; }
    if (Date.now() > end) { console.log(`::error::${host}${marker.path} never served ${marker.text} (last: ${last}): the override did not reach the new version`); process.exit(1); }
    await new Promise((r) => setTimeout(r, 5000));
  }
  console.log(`ok   ${host}${marker.path} = ${marker.text}`);
}
let bad = 0, skipped = 0;
for (const c of checks) {
  const [p, want] = c.split("="), [status, type] = want.split(":");
  let got = "", ok = false, skip = false;
  try {
    const r = await get(p); const ct = r.headers.get("content-type") ?? ""; got = `${r.status} ${ct}`;
    skip = challenged(r); ok = status.split("|").includes(String(r.status)) && (!type || ct.startsWith(type)); await r.arrayBuffer();
  } catch (e) { got = e.message; }
  if (skip && !ok) { skipped++; console.log(`::warning::SKIP ${host}${p}: Cloudflare bot challenge on the CI runner (want ${want})`); continue; }
  console.log(`${ok ? "ok  " : "FAIL"} ${host}${p} want ${want} got ${got}`);
  if (!ok) bad++;
}
if (checks.length && skipped === checks.length) { console.log(`::error::every check on ${host} was challenged by bot protection`); bad++; }
process.exit(bad ? 1 : 0);
