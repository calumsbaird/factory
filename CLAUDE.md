# factory
Reference site for the factory model: you run the factory that builds the product; human attention is the bottleneck. Planned home: factory.csbaird.com (not deployed from here).

## Layout
- `pages/*.md`: one page each (mission, principles, bottlenecks, levels, architectures, ideas, setup, reading). Diagrams are inline SVG in the page. Title = first `# `, lede = first `> `.
- `src/home.html`: the interactive map (home page). Plain HTML + inline JS; the build only injects the nav.
- `src/page.css`, `src/nav.css`, `src/favicon.svg`: shared look.
- `build.mjs`: `npm run build` → `dist/` (git-ignored). Add a page = add it to `PAGES` and to `pages/`.

## Rules
- Tables and one-liners, no essays. Each page reads in under 3 minutes (~700 words max).
- Generic only: no project-specific detail (game terms, task ids, hosts, ports, dollar figures from one project).
- Nothing private: no emails, IPs, tokens, account or database ids.
- Principles keep the shape: rule, why, check, measure. Bottlenecks: symptom, measure, fix.
- Before pushing: `npm run build`, then screenshot every page at 375 and 1280 px and check for horizontal overflow.
- A fresh reviewer agent checks every change for leakage and privacy.
- Commit with `git -c user.name=Claude -c user.email=noreply@anthropic.com commit` and a `Fixes: <id>` line; work on `claude/<task>` branches, PR to `main`.
