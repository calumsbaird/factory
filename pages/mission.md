# Mission

> Turn scarce human attention into working product. The human spends time only on intent and customers; the factory does the rest.

## What the human does

| Spends time on | Never spends time on |
|---|---|
| Intent: the need, goals, decisions only they can make | Reviewing PRs, approving merges, running deploys |
| Customers: talking, watching, deciding what matters | Commands, tokens, dashboards, manual checks |
| Answering one batched question when truly stuck | Reading status they did not ask for |

## Three headline measures

| Measure | Definition | Good direction | How to measure |
|---|---|---|---|
| Owner minutes per shipped change | Owner time (typing, reading, approving) ÷ changes deployed | Down | Human turns and words read per day ÷ deploys per day |
| Ask-to-live time | From the owner's ask (chat or report) to the change live for customers | Down; median and p90 | Every ask logged with a time; deploys stamped; link by `Fixes: <id>` |
| Repeat-report rate | Share of shipped changes reported broken again, or reopened by tests | Down | Reopened tasks ÷ shipped tasks, per week |

## Rules of thumb

- If a measure isn't recorded automatically, it isn't measured. Write "not measured".
- One number per measure on the home dashboard; the detail goes one click deeper.
- A target only counts when the owner sets it. Log it as a decision.
- All three can improve together. If one gets worse while another gets better, look for a hidden queue.

Next: [Principles](../principles/) · [Bottlenecks](../bottlenecks/)
