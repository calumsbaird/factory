# Ideas to track

> A menu, not a checklist. Pick the few that show a project's current constraint; drop them when it moves.

## Cost and capacity

| Measure | Tells you | Source |
|---|---|---|
| Token breakdown: input, cache write, cache read, output | Where spend goes; cache reads grow with context × turns | API usage per call |
| Spend by agent kind: coordinator, worker, helper | Whether the coordinator is doing work it should delegate | Usage tagged by task id |
| Cost per shipped change | Efficiency of the whole line | Spend ÷ deploys |
| Plan-limit use (5-hour, weekly) | How close you are to being throttled | Rate-limit events |
| Model mix | Expensive models used for mechanical work | Usage by model |
| Peak context per agent | Handoff discipline | Usage per call |
| Idle gaps over 5 min | Paying to re-warm caches after waiting | Gaps between calls |
| Cloud dollars by service | Hosting, storage, GPU spend | Provider billing |
| CPU, RAM and disk per host and container | Host contention; memory kills; flaky timing tests | System monitor samples |

## Flow

| Measure | Tells you | Source |
|---|---|---|
| Lead time by stage: asked, briefed, PR, merged, live | Which stage holds work longest | Task board timestamps, PRs, deploy log |
| Work in progress | Too many parallel bets | Tasks started, not merged |
| Arrivals vs completions per day | Whether the backlog is growing | Task board |
| Rework rate | Fix-of-fix PRs, reverts, PRs sent back | PR names and trailers |
| Test suite duration and rerun rate | Whether the train is the long pole | CI logs |
| Waiting-on-owner hours | Attention as a queue | Session transcripts |
| Permission prompts per day | Missing allow rules | Session transcripts |

## Owner attention

| Measure | Tells you | Source |
|---|---|---|
| Words per reply (median, p90, % over limit) | Reading load on the owner | Assistant text |
| Read : written ratio | Words the owner reads per word they type | Transcripts |
| Repeated asks | Intake losing items | Owner messages vs board |
| Repeated "for you" items | Questions that should have been decided | Reply text |
| Questions asked vs decisions logged | Decide-rather-than-ask discipline | Replies; decision log |

## Product

| Measure | Tells you | Source |
|---|---|---|
| Use after each deploy | Whether shipped work reaches people | Analytics |
| Repeat-report rate | Fixes that didn't hold | Bug reports matched to shipped tasks |
| Health counters with rules | Silent breakage, e.g. inputs that never reach the app | Field telemetry |

Next: [Setup prompt](../setup/)
