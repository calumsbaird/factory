# Mission

> What the factory is for, in the shape of a NASA systems engineering mission statement: need, problems, mission, goals, constraints, concept of operations, measures.

## Need

**A framework for thinking about how to get the most out of AI: turning it into outputs that matter, with the least human time.** AI can now produce more than one person can direct, check and ship. Without a framework, the human becomes the limit, and the human is the least reliable part of the system.

### Problems the need covers

| Problem | What it looks like | What the factory does |
|---|---|---|
| Mushy humans | Limited attention, tired evenings, constant context switches | Spends owner time only on intent and customers; agents do the rest |
| Rambling minds | Ideas arrive as a stream; asks get lost in chat and repeated | Logs every ask as a tracked item before replying |
| Biases | Love of your own idea, sunk cost, optimism, seeing what you hoped | Kill rules set in advance; a fresh reviewer; customer evidence over opinion |
| Work that doesn't matter | Polishing, building what nobody asked for, busy work | Every task traces to a goal and a customer; bets carry a measure |
| Hidden bottlenecks | Effort spent everywhere except the step that limits output | Measures flow and waits; works on the one constraint first |
| Mistakes at machine speed | Confident, wrong output, produced in bulk | Tests, fresh review and repeat reports reopen work automatically |
| Lost learning | The same bug twice; context resets between sessions | Five whys per bug; one-line lessons; rules broken twice become checks |
| Coordination cost | Many agents waiting on each other, on reviews or on the owner | One coordinator; small batches; ship trains; agents never wait on the owner |
| Manual toil | The owner runs commands, pastes tokens, watches dashboards | No manual steps for the owner; ask once, batched, only for what only they can do |
| Invisible cost | Nobody knows where tokens and hours go | Every session records time and tokens; the numbers drive the next fix |

## Mission

Turn scarce human attention into working outputs that customers value, as fast and cheaply as the current constraint allows, and keep moving the constraint.

## Goals and objectives

| Goal | Objectives (each has a measure) |
|---|---|
| G1 Leverage | Owner time per shipped change falls every month; the owner reviews no PRs and runs no commands |
| G2 Outputs that matter | Every task links to an ask, a goal or customer evidence; bets have a measure and a kill rule |
| G3 Flow | Ask-to-live time falls; the bottleneck is named and measured at all times |
| G4 Quality | Repeat reports fall; every bug gets a process fix, not only a code fix |
| G5 Learning | Each lesson lands as a check or a rule; the same cause doesn't repeat |

## Constraints

| Constraint | Consequence |
|---|---|
| Owner attention is small and intermittent | The factory never waits on the owner; it decides, logs and continues |
| Agents start each session with no memory | Everything they need is in files: short rules, a board, decisions, lessons |
| Tokens, compute and plan limits are finite | Small batches, cheap models for mechanical work, measured spend |
| Customers are outside your control | Evidence comes from what they do, not what they say they'll do |
| Some steps can't be undone | Production changes, spending and outside messages wait for the owner's yes |

## Concept of operations

<figure class="fig">
<svg class="arch" viewBox="0 0 400 410" role="img" aria-label="You give the factory intent and decisions and get results back; inside the factory a coordinator briefs agents, agents send changes through the pipeline, and the pipeline releases to customers, whose feedback returns to the coordinator; you also talk to customers directly"><defs><marker id="mi-m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M1 1L9 5L1 9z" class="am"/></marker><marker id="mi-h" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1L9 5L1 9z" class="ah"/></marker></defs><rect x="30" y="96" width="340" height="214" rx="8" class="nf"/><text x="42" y="116" class="ft">Factory</text><path d="M185 60V121" class="eh" marker-end="url(#mi-h)"/><text x="179" y="92" text-anchor="end" class="el">intent, decisions</text><path d="M215 124V63" class="eh" marker-end="url(#mi-h)"/><text x="221" y="92" text-anchor="start" class="el">results, one question</text><path d="M150 176L118 233" class="em" marker-end="url(#mi-m)"/><text x="124" y="206" text-anchor="end" class="el">briefs</text><path d="M184 262H213" class="em" marker-end="url(#mi-m)"/><text x="199" y="254" text-anchor="middle" class="el">PRs</text><path d="M282 236L252 179" class="em" marker-end="url(#mi-m)"/><text x="274" y="206" text-anchor="start" class="el">checked</text><path d="M282 288L254 345" class="em" marker-end="url(#mi-m)"/><text x="274" y="330" text-anchor="start" class="el">releases</text><path d="M130 374H14V150H127" class="em" marker-end="url(#mi-m)"/><text x="20" y="332" text-anchor="start" class="el">feedback, usage</text><path d="M270 34H392V374H273" class="eh" marker-end="url(#mi-h)"/><text x="388" y="26" text-anchor="end" class="el">conversations</text><rect x="130" y="8" width="140" height="52" rx="6" class="nh"/><text x="200" y="29" text-anchor="middle" class="nt">You</text><text x="200" y="47" text-anchor="middle" class="ns">the owner</text><rect x="130" y="124" width="140" height="52" rx="6" class="nm"/><text x="200" y="145" text-anchor="middle" class="nt">Coordinator</text><text x="200" y="163" text-anchor="middle" class="ns">brief, review, merge</text><rect x="44" y="236" width="140" height="52" rx="6" class="nm"/><text x="114" y="257" text-anchor="middle" class="nt">Agents</text><text x="114" y="275" text-anchor="middle" class="ns">one task each</text><rect x="216" y="236" width="140" height="52" rx="6" class="nm"/><text x="286" y="257" text-anchor="middle" class="nt">Pipeline</text><text x="286" y="275" text-anchor="middle" class="ns">tests, review, deploy</text><rect x="130" y="348" width="140" height="52" rx="6" class="no"/><text x="200" y="369" text-anchor="middle" class="nt">Customer</text><text x="200" y="387" text-anchor="middle" class="ns">uses it, reports</text></svg>
<figcaption>Dashed red: human flows (scarce). Solid: machine flows. Dashed grey box: outside your control.</figcaption>
</figure>

| # | Step | Who |
|---|---|---|
| 1 | You state intent: a need, a goal, a decision only you can make | You |
| 2 | The coordinator logs it, picks work at the bottleneck, and briefs agents | Coordinator |
| 3 | Agents build in small batches; a fresh agent reviews each change | Agents |
| 4 | The pipeline tests merged work once and releases it | Pipeline |
| 5 | Customers use it; reports and usage flow back and reopen broken work | Customer, pipeline |
| 6 | You talk to customers about their past behaviour, and update intent | You |
| 7 | The coordinator reports results and at most one batched question | Coordinator |

## Success measures

Measures of effectiveness (is the mission met?):

| Measure | Definition | Good direction |
|---|---|---|
| Owner minutes per shipped change | Owner time (typing, reading, approving) ÷ changes live | Down |
| Ask-to-live time | From the owner's ask to the change live for customers; median and p90 | Down |
| Repeat-report rate | Share of shipped changes reported broken again or reopened by tests | Down |
| Customer pull | Customers who come back, pay or ask for more, without being chased | Up |

Measures of performance (is the factory running well?): questions to the owner per day, open asks and the oldest one's age, tokens and hours per shipped change, review findings per change, and the current bottleneck's queue. If a measure isn't recorded automatically, write "not measured".

Next: [Principles](../principles/) · [Influences](../influences/) · [Project instructions](../instructions/)
