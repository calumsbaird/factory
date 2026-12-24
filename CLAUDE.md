# factory
The factory model as plain markdown: what should I do now? Write down your intent, find the bottleneck, fix it. Generic: never one product.

## Layout
- `README.md`: the overview and contents. Each directory has a `README.md` that gives its point and links to the pages under it; each page covers one idea.
- `INTENT.md`: this project's own intent. `intent/`: how to write one, the template, customer conversations. `bottleneck/`: model, measure, examples. `levels.md`, `setup.md`.
- The website (factory.csbaird.com) is built from these files by `factory/` in the csbaird.com repo. Keep the `INTENT.md` outline (`## Need` as prose; `## Problems` with a `###` each; `## Assumptions and constraints` as `- **Constraint|Assumption: title.** line`; `## Goals` with `### G1. …`, a `Measure:` line, and `#### O1.1 …` objectives with one line each, `(planned)` at the end of unbuilt ones), because its parser depends on it. `README.md`'s first `#` heading is the home page's question, and its diagram is `factory.svg`.

## Rules
- Succinct: a README fits on one screen; a page reads in under 3 minutes. No tables, no HTML.
- Cite sources where they're used, with a link; no separate inspiration section.
- Generic only: no project-specific detail (game terms, task ids, hosts, ports, dollar figures from one project).
- Nothing private: no emails, IPs, tokens, account or database ids.
- `node .github/check-links.mjs` must pass (the merge script runs it).
- A fresh reviewer agent checks every change for leakage and privacy.
- Commit with `git -c user.name=Claude -c user.email=noreply@anthropic.com commit` and a `Fixes: <id>` line; work on `claude/<task>` branches, PR to `main`.
