# Principles

> Each one has a one-line rule, why it matters, how to check it, and what to measure. A check beats a written rule.

| # | Rule | Why | Check | Measure |
|---|---|---|---|---|
| 1 | **Attention is the bottleneck.** Spend owner time only on intent and customers. | Generation scales; the human doesn't. | Is every owner touchpoint either intent or customer? | Owner minutes per shipped change |
| 2 | **Log every ask.** Every owner message becomes a tracked item before the reply. | Asks left in chat get lost in summaries and have to be repeated. | Diff the owner's messages against the board; orphans = 0 | Unlogged asks; asks repeated |
| 3 | **Decide rather than ask, and log the decision.** Ask only for direction or hard-to-reverse choices. | Every question costs attention and stalls the line. | A question unanswered after one reply is decided and logged | Questions per day; decisions logged |
| 4 | **No manual steps for the owner.** No commands, tokens, dashboards or checklists. | A manual step is a queue on the scarcest resource. | Scan replies for instructions aimed at the owner | Manual steps requested per week (target 0) |
| 5 | **Short replies.** ≤ 120 words; results and decisions only. | Reading is attention. Long replies hide the one thing that matters. | Word count per reply; no reply to routine worker news | Median and p90 words per reply; % over limit |
| 6 | **Short agent contexts and handoffs.** Hand off at a fixed context size; brief by pointing at files. | Long contexts cost more on every call and drift. | Sample each agent's context size at check-ins | Peak context per agent; handoffs |
| 7 | **Fresh reviewer on every change.** A new agent, given the code and the goal, not the author's conclusions. | Authors show flattering evidence; fresh eyes find real defects. | Every merged change has a review by a different agent | Review findings per change; escaped defects |
| 8 | **Ship trains.** Merge what's approved, test merged main once, deploy once; bisect only on failure. | One full test and deploy per batch, not per change. | Deploys come from a train, not from ad hoc merges | Merge-to-live time; trains per day |
| 9 | **Small batches.** One feature plus its tests per task; ≤ 2 hours of work. | Small tasks finish, review fast and fail cheaply. | Task size in the brief; diff size at review | Lines changed per PR; task duration |
| 10 | **Assume shipped work works.** Tests and repeat reports reopen it; there's no owner checklist. | Confirmation by hand is the most expensive test there is. | Failing tests and matching reports reopen tasks automatically | Repeat-report rate |
| 11 | **Five whys on every bug, reopen and repeat.** Find the process cause, fix it, log one line. | Fixing only the symptom guarantees a repeat. | Every fix and reopen carries a why-chain and a process change | Repeats of the same cause |
| 12 | **Checks beat written rules.** When a rule is broken twice, turn it into a hook, test or script. | Agents and people skim rules; checks always run. | Lessons that recur have an automated check | Lessons repeated after a check exists |
| 13 | **The coordinator coordinates.** It briefs, reviews results and merges; workers implement. | A coordinator that builds stops listening and grows its context. | The coordinator's own edits are limited to tracking files and tiny fixes | Coordinator share of tokens |
| 14 | **Measures fail loudly.** A script that feeds a page exits non-zero on error. | Silent failures show wrong numbers that look right. | No suppressed error output in data pipelines | Pipeline failures caught vs found late |

Next: [Bottlenecks](../bottlenecks/) · [Maturity levels](../levels/)
