# Example architectures

> Two ways to run the same factory. Draw every service and every flow as a box or a line: each one can back up, so each one gets a measure.

## 1. Cloud: chat coordinator, cloud sessions, hosted services

The owner talks to one coordinator in a chat app; every worker is a fresh cloud session; code, compute and sites live with hosted providers. No machine at home.

<figure class="fig">
<svg class="arch" viewBox="0 0 400 368" role="img" aria-label="Cloud example: owner, claude.ai coordinator, Claude Code cloud sessions, model plan, Modal, GitHub, Cloudflare and users, joined by flows"><defs><marker id="ac-m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M1 1L9 5L1 9z" class="am"/></marker><marker id="ac-h" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1L9 5L1 9z" class="ah"/></marker></defs><path d="M148 26L229 26" class="eh" marker-end="url(#ac-h)"/><text x="190" y="20" text-anchor="middle" class="el">asks</text><path d="M232 42L151 42" class="eh" marker-end="url(#ac-h)"/><text x="190" y="56" text-anchor="middle" class="el">decisions</text><path d="M302 60L302 105" class="em" marker-end="url(#ac-m)"/><text x="308" y="86" text-anchor="start" class="el">briefs</text><path d="M232 134L151 134" class="em" marker-end="url(#ac-m)"/><text x="190" y="128" text-anchor="middle" class="el">tokens</text><path d="M302 160L302 205" class="em" marker-end="url(#ac-m)"/><text x="308" y="186" text-anchor="start" class="el">push, PR</text><path d="M232 154L151 216" class="em" marker-end="url(#ac-m)"/><text x="202" y="200" text-anchor="start" class="el">jobs</text><path d="M302 260L302 305" class="em" marker-end="url(#ac-m)"/><text x="308" y="286" text-anchor="start" class="el">deploy</text><path d="M148 254L229 316" class="em" marker-end="url(#ac-m)"/><text x="182" y="302" text-anchor="end" class="el">artifacts</text><path d="M232 326L151 326" class="em" marker-end="url(#ac-m)"/><text x="190" y="320" text-anchor="middle" class="el">serve</text><path d="M148 342L229 342" class="em" marker-end="url(#ac-m)"/><text x="190" y="356" text-anchor="middle" class="el">telemetry</text><path d="M372 334L394 334L394 34L375 34" class="em" marker-end="url(#ac-m)"/><text x="390" y="204" text-anchor="end" class="el">stats</text><rect x="8" y="8" width="140" height="52" rx="6" class="nh"/><text x="78" y="29" text-anchor="middle" class="nt">Owner</text><text x="78" y="47" text-anchor="middle" class="ns">phone or browser</text><rect x="232" y="8" width="140" height="52" rx="6" class="nm"/><text x="302" y="29" text-anchor="middle" class="nt">claude.ai</text><text x="302" y="47" text-anchor="middle" class="ns">coordinator chat</text><rect x="8" y="108" width="140" height="52" rx="6" class="nc"/><text x="78" y="129" text-anchor="middle" class="nt">Model plan</text><text x="78" y="147" text-anchor="middle" class="ns">token limits</text><rect x="232" y="108" width="140" height="52" rx="6" class="nm"/><text x="302" y="129" text-anchor="middle" class="nt">Claude Code cloud</text><text x="302" y="147" text-anchor="middle" class="ns">one session per task</text><rect x="8" y="208" width="140" height="52" rx="6" class="nm"/><text x="78" y="229" text-anchor="middle" class="nt">Modal</text><text x="78" y="247" text-anchor="middle" class="ns">GPU jobs</text><rect x="232" y="208" width="140" height="52" rx="6" class="nm"/><text x="302" y="229" text-anchor="middle" class="nt">GitHub</text><text x="302" y="247" text-anchor="middle" class="ns">repos, PRs, CI</text><rect x="8" y="308" width="140" height="52" rx="6" class="no"/><text x="78" y="329" text-anchor="middle" class="nt">Users</text><text x="78" y="347" text-anchor="middle" class="ns">use, report bugs</text><rect x="232" y="308" width="140" height="52" rx="6" class="nm"/><text x="302" y="329" text-anchor="middle" class="nt">Cloudflare</text><text x="302" y="347" text-anchor="middle" class="ns">sites, D1, R2</text></svg>
<figcaption>Solid: machine flow. Dashed red: human flow (scarce). Dashed box: outside your control.</figcaption>
</figure>

| Box or line | Can back up when | Measure |
|---|---|---|
| Owner → asks, decisions | Questions pile up while the owner is away | Open decisions; age of the oldest |
| claude.ai coordinator | One session triages, briefs, reviews and merges everything | Inbox count and age; ask → brief time; context size |
| Model plan | Many sessions share one token limit | 5-hour and 7-day use; sessions paused on limits |
| Claude Code cloud | Sessions wait on a permission, a sibling or a slow run | Running sessions; brief → PR time; sessions blocked |
| GitHub | PRs wait for review or CI; checks flake | Open PRs and age; PR → merge time; CI failure rate |
| Modal | Jobs queue for a GPU; cold starts; spend caps | Queue wait; job time; failures; GPU-hours and cost |
| Cloudflare | Deploys fail or wait; database or storage limits | Merge → live time; deploy failures; DB size and rows |
| Users → telemetry | Reports arrive but nobody links them to work | Unlinked reports and age; crash rate |
| Stats → coordinator | Numbers exist but nobody reads them | Age of the newest snapshot the coordinator used |

Every provider has its own limits (rate limits, quotas, plan caps, outages). Record each call's time and result so a slow or failing provider shows up as a red line, not a mystery.

## 2. Local: every session on one machine

The owner runs the coordinator and workers as local sessions; builds, tests and browsers run in containers on the same host. The host is the shared constraint: every worker competes for the same RAM, CPU, disk and GPU.

<figure class="fig">
<svg class="arch" viewBox="0 0 400 368" role="img" aria-label="Local example: owner, coordinator session, worker sessions, model plan, host RAM CPU disk GPU, containers, local preview and git remote, joined by flows"><defs><marker id="al-m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M1 1L9 5L1 9z" class="am"/></marker><marker id="al-h" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1L9 5L1 9z" class="ah"/></marker></defs><path d="M148 26L229 26" class="eh" marker-end="url(#al-h)"/><text x="190" y="20" text-anchor="middle" class="el">asks</text><path d="M232 42L151 42" class="eh" marker-end="url(#al-h)"/><text x="190" y="56" text-anchor="middle" class="el">decisions</text><path d="M302 60L302 105" class="em" marker-end="url(#al-m)"/><text x="308" y="86" text-anchor="start" class="el">briefs</text><path d="M232 134L151 134" class="em" marker-end="url(#al-m)"/><text x="190" y="128" text-anchor="middle" class="el">tokens</text><path d="M302 160L302 205" class="em" marker-end="url(#al-m)"/><text x="308" y="186" text-anchor="start" class="el">run</text><path d="M232 154L151 216" class="em" marker-end="url(#al-m)"/><text x="202" y="200" text-anchor="start" class="el">memory</text><path d="M232 234L151 234" class="em" marker-end="url(#al-m)"/><text x="190" y="250" text-anchor="middle" class="el">load</text><path d="M232 254L151 316" class="em" marker-end="url(#al-m)"/><text x="170" y="300" text-anchor="end" class="el">serve</text><path d="M372 134L394 134L394 334L375 334" class="em" marker-end="url(#al-m)"/><text x="390" y="274" text-anchor="end" class="el">push</text><rect x="8" y="8" width="140" height="52" rx="6" class="nh"/><text x="78" y="29" text-anchor="middle" class="nt">Owner</text><text x="78" y="47" text-anchor="middle" class="ns">at the terminal</text><rect x="232" y="8" width="140" height="52" rx="6" class="nm"/><text x="302" y="29" text-anchor="middle" class="nt">Coordinator</text><text x="302" y="47" text-anchor="middle" class="ns">Claude Code, local</text><rect x="8" y="108" width="140" height="52" rx="6" class="nc"/><text x="78" y="129" text-anchor="middle" class="nt">Model plan</text><text x="78" y="147" text-anchor="middle" class="ns">token limits</text><rect x="232" y="108" width="140" height="52" rx="6" class="nm"/><text x="302" y="129" text-anchor="middle" class="nt">Worker sessions</text><text x="302" y="147" text-anchor="middle" class="ns">one worktree each</text><rect x="8" y="208" width="140" height="52" rx="6" class="nb"/><text x="78" y="229" text-anchor="middle" class="nt">Host</text><text x="78" y="247" text-anchor="middle" class="ns">RAM · CPU · disk · GPU</text><rect x="232" y="208" width="140" height="52" rx="6" class="nm"/><text x="302" y="229" text-anchor="middle" class="nt">Containers</text><text x="302" y="247" text-anchor="middle" class="ns">builds, tests, browsers</text><rect x="8" y="308" width="140" height="52" rx="6" class="nm"/><text x="78" y="329" text-anchor="middle" class="nt">Local preview</text><text x="78" y="347" text-anchor="middle" class="ns">dev servers</text><rect x="232" y="308" width="140" height="52" rx="6" class="nm"/><text x="302" y="329" text-anchor="middle" class="nt">Git remote</text><text x="302" y="347" text-anchor="middle" class="ns">optional backup</text></svg>
<figcaption>The host (red) is the constraint every other box shares. Dashed box: outside your control.</figcaption>
</figure>

| Box or line | Can back up when | Measure |
|---|---|---|
| Host RAM | Parallel builds, browsers or training run out of memory; the kernel kills one | Free memory; out-of-memory kills; peak per container |
| Host CPU | Tests slow down and time out under load; flaky gates | Load average; test reruns that pass |
| Host disk | Images, caches and datasets fill the disk; writes fail | Free space; growth per day |
| Host GPU | One small GPU, one job at a time | GPU memory; jobs waiting |
| Containers | Jobs without limits starve each other | Memory and CPU limit per container; jobs queued on a lock |
| Worker sessions | More sessions than the host can feed | Sessions running vs. host headroom |
| Local preview, git remote | The owner can't test while the host is busy; work is lost if the disk dies | Preview uptime; unpushed commits |
| Model plan | Same as cloud | Same as cloud |

Rules that keep a local factory alive: a memory limit on every container; one heavy job (browser, training) at a time behind a lock; a watchdog that stops the biggest container when memory runs low; cap parallel workers to what the host can feed.

## Choosing

| | Cloud | Local |
|---|---|---|
| Binding constraint | Owner attention, provider limits, plan tokens | Host RAM, CPU, disk, GPU |
| Scales by | Adding sessions and paid capacity | Buying a bigger machine |
| Fails as | A provider is slow, down or out of quota | The host runs out of memory or disk |
| Needs the owner's machine | No | Yes, always on |
| Cost shape | Pay per use | Hardware up front, power |
| Good for | Many parallel workers; phone-only owners | Private data; big local datasets; offline work |

Either way, the [map](../) should show every box above with its queue and age, so the next [bottleneck](../bottlenecks/) is visible before it hurts.
