# Setup prompt

> Paste this into a coding agent at the root of any project. It sets up a new project against the factory model, or audits an existing one. It is self-contained.

```text
Set up or audit this project against "the factory model": the owner runs a factory of agents that builds the product. Owner attention is the bottleneck; the owner spends time only on intent and customers.

Principles (rule | check):
1 Attention is the bottleneck | every owner touchpoint is intent or customers
2 Log every ask | every owner message is a tracked item before the reply
3 Decide rather than ask; log the decision | a question unanswered after one reply is decided and logged
4 No manual steps for the owner | no commands, tokens, dashboards or checklists asked of the owner
5 Short replies | replies of 120 words or fewer; results and decisions only
6 Short agent contexts and handoffs | agents hand off at a fixed context size; briefs point at files
7 Fresh reviewer on every change | a different agent reviews each change, given code and goal only
8 Ship trains | merge approved work, test main once, deploy once
9 Small batches | one feature plus tests per task, 2 hours or less
10 Assume shipped work works | failing tests and repeat reports reopen tasks; no owner checklist
11 Five whys on every bug, reopen and repeat | each carries a why-chain and a process change
12 Checks beat written rules | a rule broken twice becomes a hook, test or script
13 The coordinator coordinates | it briefs, reviews and merges; workers implement
14 Measures fail loudly | scripts that feed numbers exit non-zero on error

Levels (pass the test to be there):
L0 Owner does everything | the owner authored most changes in 2 weeks
L1 Assisted | agents author most changes; the owner touches every merge or deploy
L2 Coordinated | no PRs reviewed by the owner in a week; every ask logged with an id
L3 Measured flow | the 3 measures update daily by themselves; no owner steps in 7 days
L4 Self-healing | the last 3 regressions were reopened and fixed before the owner noticed

Measures: owner minutes per shipped change; ask-to-live time; repeat-report rate.

Steps:
1. Survey, read only: CLAUDE.md and agent rules, task board or issues, CI and deploy scripts, tests, 30 days of git log, PRs.
2. Principles: one line each: # | PASS / PARTIAL / FAIL / NOT MEASURED | evidence (file:line, PR, commit).
3. Level: the highest test passed and the first failed, with evidence.
4. Measures: current value, or "not measured" plus what it would take.
5. Constraint: the one bottleneck that holds work longest, with its measure.
6. Fixes: at most 8, ranked by owner minutes saved per week; each with files, effort (S/M/L) and the check that proves it.
7. Setup, if this is a new project or the owner approves: CLAUDE.md of 40 lines or fewer; a task board (id, time, PRs per ask); a decision log and a lessons file, one line per entry; "Fixes: <id>" on every commit; a ship-train script.

Rules: report in 30 lines or fewer, as tables. Never ask the owner to run commands, create tokens or open dashboards. Decide what you can and log why. Copy no secrets, emails, IPs or tokens.

Latest version (optional): https://factory.csbaird.com/setup/
```

Re-run it monthly, or after the constraint moves.
