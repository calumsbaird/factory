# Setup prompt

> Paste this into a coding agent at the root of any project. It sets up a new project against the factory model, or audits an existing one.

```text
You are setting up or auditing this project against "the factory model": https://factory.csbaird.com (source: github.com/calumsbaird/factory, pages/*.md). Read the Mission, Principles, Bottlenecks, Levels and Ideas pages first.

The model: the owner runs a factory of agents that builds the product.
Owner attention is the bottleneck. The owner spends time only on intent and customers.

1. Survey (read only). Read CLAUDE.md and any agent rules, the task board or issue list, CI and deploy scripts, test setup, the last 30 days of git log, and the PRs. Don't change anything yet.
2. Principles. For each numbered principle, report one line: <#> <rule> | PASS / PARTIAL / FAIL / NOT MEASURED | evidence (file:line, PR, commit)
3. Level. Give the project's level, L0 to L4, using each level's test. Quote the evidence for the highest test it passes and the first test it fails.
4. Headline measures. For owner minutes per shipped change, ask-to-live time and repeat-report rate: give the current value, or "not measured" and what would be needed to measure it.
5. Bottleneck. Name the current constraint from the Bottlenecks catalogue, with its measure. Pick one, not a list.
6. Gaps and fixes. List at most 8 fixes, ranked by owner minutes saved per week. For each: the gap, the fix, which files change, effort (S/M/L), and the check that proves it worked. Prefer checks (hooks, tests, scripts) to written rules.
7. Setup (only if the owner approves the list, or this is a new project):
   - CLAUDE.md of 40 lines or fewer, with a coordinator and worker section carrying the principles that apply;
   - a task board file where every ask has an id, a time and its PRs;
   - a decision log and a lessons file, one line per entry;
   - "Fixes: <id>" on every commit and PR;
   - a ship-train script: merge, test once, deploy once.

Rules for this run:
- Report in 30 lines or fewer, as tables. No essays.
- Don't ask the owner to run commands, create tokens or open dashboards.
- Decide what you can, and log each decision with a one-line reason.
- Don't copy secrets, emails, IPs or tokens into the report.
```

## What comes back

| Section | Shape |
|---|---|
| Principles | One row per principle: status and evidence |
| Level | L0 to L4, with the passing and failing test |
| Measures | Three values or "not measured" |
| Constraint | One bottleneck and its measure |
| Fixes | ≤ 8, ranked, each with a check |

Re-run it monthly, or after the constraint moves.
