# Bottlenecks

> Theory of constraints: the line moves at the speed of its tightest step. Find it, use it fully, feed it, then widen it. Then look for the next one.

## Five focusing steps

| Step | In a factory |
|---|---|
| 1. Identify | Measure where work waits longest. Don't guess. |
| 2. Exploit | Never let the constraint idle or do work that someone else could do. |
| 3. Subordinate | Pace everything else to it: fewer parallel workers if review is the limit. |
| 4. Elevate | Add capacity: automate, split, buy. |
| 5. Repeat | The constraint has moved. Go back to step 1. |

## Catalogue

| Bottleneck | Symptom | Measure | Fix |
|---|---|---|---|
| Intake and briefing | Owner repeats asks; asks sit in chat for hours | Ask → briefed time; asks never briefed | Log every ask before replying; split a batch message into items; triage within minutes |
| Owner confirmation | Shipped work waits for "it works"; most items never confirmed | Deployed → confirmed time; share unconfirmed | Assume it works; stop the clock at deployed + no repeat; tests and reports reopen it |
| Owner permissions | Agents idle on prompts; one-at-a-time grants | Time blocked on permission; grants asked per week | Inventory permissions up front; ask once, batched; design around a refusal |
| Coordinator context and tokens | Frequent compaction; lost asks; high cache-read spend | Peak context; compactions per day; coordinator share of tokens | Hand off at a fixed size; keep state in files, not context; delegate work |
| Worker cost and size | Sessions run far past the handoff size; long idle waits | Tokens per task; idle gaps; peak context | Smaller tasks; cheaper models for mechanical work; no idle polling |
| Flaky tests and gates | Reruns pass; checks are "advisory" under load | Rerun pass rate; advisory-only share | A check that can't run reliably is no check: give it a quiet slot or fix it |
| Review | PRs wait on the reviewer; defects escape | PR → merge time; defects found after merge | Fresh reviewer agent per PR; worst-case evidence in every report |
| Merge conflicts | Parallel workers edit the same files | Conflicts per train; extra merge rounds | Non-overlapping scopes; split shared files; cap parallel workers per area |
| Deploy | Deploys wait on a person or a retry | Merge → live time; deploy retries | Ship trains; deploy from a snapshot; scripted, no owner steps |
| Data dependencies | Work blocked on a missing dataset, schema or migration | Tasks blocked on data; time blocked | Migrations before code; idempotent schema; data checks in the train |
| Host dependencies | Work needs one machine that is busy, offline or out of memory | Tasks blocked on a host; host load and memory | Run in the cloud; resource limits per job; one heavy job at a time |

Next: [Maturity levels](../levels/) · [Ideas to track](../ideas/)
