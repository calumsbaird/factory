# Maturity levels

> Where a project sits, from "the owner does everything" to "self-healing". A project is at the highest level whose test it passes, and every level below it.

| Level | Name | What it looks like | Test for being here |
|---|---|---|---|
| L0 | Owner does everything | The human writes, tests and ships. Agents answer questions, if at all. | Most changes in the last 2 weeks were authored by the owner. |
| L1 | Assisted | Agents write code on request; the owner reviews every change, merges and deploys. | Agents author most changes, but the owner touches every merge or deploy. |
| L2 | Coordinated | One coordinator briefs workers, has fresh agents review, and merges. The owner gives intent only. | In the last week the owner reviewed no PRs, and every ask is logged with an id. |
| L3 | Measured flow | Ship trains, no owner steps; the three headline measures are published automatically. | The 3 measures update daily without hand edits, and no owner manual steps happened in the last 7 days. |
| L4 | Self-healing | Failing tests and repeat reports reopen work; five whys change the process; health rules file bugs. | The last 3 regressions were reopened and fixed before the owner noticed, and the repeat-report rate is falling. |

## Moving up

| From → to | Usually blocked by | First fix |
|---|---|---|
| L0 → L1 | No tests, so agent changes feel risky | Add a smoke test and a one-command build |
| L1 → L2 | The owner is the reviewer | A fresh reviewer agent per change; a coordinator role in CLAUDE.md |
| L2 → L3 | Manual deploys and permission prompts | Scripted ship train; a batched permission inventory |
| L3 → L4 | Nothing links failures to tasks | `Fixes: <id>` on every change; scripts that map failures and reports to tasks |

Next: [Ideas to track](../ideas/) · [Setup prompt](../setup/)
