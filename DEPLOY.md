# Deploy

Worker **factory-site** serves `dist/` on factory.csbaird.com (`wrangler.jsonc`).

| Step | |
|---|---|
| 0 | Normally nothing: each merge to `main` runs `.github/workflows/deploy.yml` (build, `wrangler versions upload`, smoke the new version at 0% with a version override, 10% for 2 min, 100%; a failed smoke puts the old version back). Rollback: Actions → **rollback** → Run workflow. Needs repo secret `CLOUDFLARE_API_TOKEN`; without it the workflow skips. Flow and scopes: generative-game `factory/deploy/ci.md`. Steps 1-3 are the manual fallback. |
| 1 | `npm ci && npm run build` |
| 2 | `npx wrangler deploy` (or the Cloudflare API: upload `dist/` as assets with `html_handling: auto-trailing-slash`, `not_found_handling: none`, module `worker/index.js`, service binding `OLD` → `gg-factory`) |
| 3 | Check: `/`, every page in `build.mjs` → 200; `/usage-export.mjs` → 200 JavaScript without `-L`; `/api/health` → 200; `/board/` → 301 to factory.game.csbaird.com/board/ |

## Domain switch (one time)
factory.csbaird.com was a second custom domain on `gg-factory`. Detach it there, then attach it to `factory-site` (step 2 does this through `routes`). Order: deploy `factory-site` first on its workers.dev URL and run the step 3 checks there, then move the domain, then rerun step 3 on factory.csbaird.com.

## Transitional paths
`worker/index.js` forwards `/api/*` and `/usage-export.mjs` to `gg-factory` and 301s every other unknown path there. Drop the forward once nothing fetches the old URLs (workers use factory.game.csbaird.com/usage-export.mjs).
