# factory
Reference site for the factory model: you run the factory that builds the product; human attention is the bottleneck. Home: factory.csbaird.com. Game-agnostic: the intent, model and influences, never one product.

## Layout
- `pages/*.md`: one page each (inspiration, examples, levels, setup; the setup page includes `prompt/factory-setup.md`); subpages in `pages/<name>/*.md`, shown as cards on the parent. Diagrams are inline SVG in the page. Title = first `# `, lede = first `> `.
- `intent/INTENT.md`: the factory's own intent (it replaced the Mission page; `/mission/` 301s here), and the source of `/intent/`: `build.mjs` turns it into a presentation (`src/intent.html`) and also serves it raw at `/intent.md`. `intent/TEMPLATE.md` is the copyable template. Keep the outline (Need with problems as `###`, Assumptions and constraints as `- **Constraint|Assumption: title.** line`, Goals as `### G1. …` with `Measure:` and bullets, `(planned)` at the end of unbuilt ones), because the parser depends on it.
- `src/home.html`: the interactive map (home page). Plain HTML + inline JS; the build only injects the nav.
- `src/page.css`, `src/nav.css`, `src/favicon.svg`: shared look.
- `worker/index.js`, `wrangler.jsonc`: deploy (see `DEPLOY.md`).
- `build.mjs`: `npm run build` → `dist/` (git-ignored). Add a page = add it to `PAGES` and to `pages/`.

## Rules
- Tables and one-liners, no essays. Each page reads in under 3 minutes (~700 words max).
- Generic only: no project-specific detail (game terms, task ids, hosts, ports, dollar figures from one project).
- Nothing private: no emails, IPs, tokens, account or database ids.
- Inspiration subpages: 2–4 bullets, paraphrase only.
- Before pushing: `npm run build`, then screenshot every page at 375 and 1280 px and check for horizontal overflow.
- A fresh reviewer agent checks every change for leakage and privacy.
- Commit with `git -c user.name=Claude -c user.email=noreply@anthropic.com commit` and a `Fixes: <id>` line; work on `claude/<task>` branches, PR to `main`.
