# Mission

## Need

**A framework for maximally leveraging AI to achieve outcomes that matter.**

## How we work

The owner and the agents share one job: find the bottleneck and fix it. Every ask, the owner's included, is checked against the critical path; one off it is called out, with a proposal for what is on it. Both sides push back when the direction is wrong. Work in progress is limited to 4 pieces; finish before starting.

## Problems

### Mushy humans

The human in the loop is the least reliable part of the system.

- Limited attention: tired evenings, context switches, days away.
- Rambling minds: ideas arrive as a stream, and asks get lost or repeated.
- Biases: love of your own idea, sunk cost, optimism, seeing what you hoped to see ([Thinking, Fast and Slow](../inspiration/thinking-fast-and-slow/)).

### Limited human bandwidth

- A human reads, writes and thinks slowly. AI systems can read, write and check far more, in parallel, without tiring.
- Every word the human has to read or type comes out of the scarcest budget. Push everything else to the AI.

### Solve the right problem

- Just because we can build it doesn't mean we should.
- Every piece of work should answer: what need does it meet, for whom, and how will we know it worked ([NASA SE Handbook](../inspiration/nasa-se-handbook/), [The Mom Test](../inspiration/mom-test/), [Lean Startup](../inspiration/lean-startup/)).

### Solve it quickly

- Speed comes from working on the constraint in small batches, not from working harder everywhere ([Theory of constraints](../inspiration/theory-of-constraints/), [Flow](../inspiration/flow/)).
- Treat the work as a [case study factory](../inspiration/case-study-factory/): one repeatable customer success, produced again and again, with effort aimed at the factory's constraint.

### Find the bottleneck

- The constraint moves, and it's rarely where it feels like it is.
- Without data on where work waits, effort goes to the wrong step.

<figure class="fig">
<svg class="arch" viewBox="0 0 400 130" role="img" aria-label="Three stages in a row. Five items wait in front of the middle stage, so it has the highest score: waiting count times age of the oldest"><defs><marker id="bn-m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M1 1L9 5L1 9z" class="am"/></marker></defs><path d="M120 62L146 62" class="em" marker-end="url(#bn-m)"/><path d="M254 62L280 62" class="em" marker-end="url(#bn-m)"/><rect x="8" y="34" width="112" height="56" rx="6" class="nm"/><text x="64" y="58" text-anchor="middle" class="nt">Build</text><text x="64" y="76" text-anchor="middle" class="ns">1 waiting · 0.5 h</text><rect x="148" y="34" width="106" height="56" rx="6" class="nb"/><text x="201" y="58" text-anchor="middle" class="nt">Review</text><text x="201" y="76" text-anchor="middle" class="ns">5 waiting · 6 h</text><rect x="282" y="34" width="110" height="56" rx="6" class="nm"/><text x="337" y="58" text-anchor="middle" class="nt">Deploy</text><text x="337" y="76" text-anchor="middle" class="ns">0 waiting</text><text x="201" y="22" text-anchor="middle" class="el">score 5 × 6 = 30 item-hours</text><text x="201" y="112" text-anchor="middle" class="el">the bottleneck is where the score is highest</text></svg>
<figcaption>Illustrative numbers. Review (red outline) is the bottleneck.</figcaption>
</figure>

#### How it is measured

Every item gets a timestamp each time it enters a stage. For each stage, count what is waiting in front of it:

| Measure | Meaning |
|---|---|
| Queue | Items waiting to enter the stage. |
| Oldest wait | Age of the longest-waiting item. |
| Median and p90 | Time items spend in the stage once started. |
| **Score** | Queue × oldest wait, in item-hours. |

- **The highest score is the bottleneck.** The product catches both a long queue and a stuck item. Use one rule everywhere, so the dashboard and any API name the same stage.
- **Limits are warnings, not score.** Quotas such as CI minutes or an AI plan show as % used with a run-out date, because they cap every stage rather than queue in one.
- **Re-measure.** Fixing the top stage moves the constraint, so the ranking changes ([Theory of constraints](../inspiration/theory-of-constraints/)).

### Messy bug reports

- Reports arrive incomplete, vague or duplicated, and the easy response is a band-aid.
- Five whys gets to the process cause, so the same problem doesn't come back ([Five whys](../inspiration/five-whys/)).
- Capture context where the report starts (page, build, device, the visit behind it), so fewer arrive messy. [fieldreport](https://fieldreport.csbaird.com/) is one example kit for user feedback and analytics on Worker sites.

## Assumptions

### A1. Every factory is unique

- Each factory is shaped by the problem it solves, its customers and its tools. That's why there's no off-the-shelf answer, and why you have to build your own.

### A2. The constraint can be anywhere

- Owner attention, the coordinator, review, deploys, compute, tokens or customer demand. It moves as each one is fixed.

### A3. AI keeps getting cheaper and better

- Generation stops being the limit; judgment, coordination and demand become it.

### A4. Demand is found, not made

- You can't push customers into wanting something. You find the ones with PULL and build for them ([The Power of PULL](../inspiration/power-of-pull/)).

## Goals and objectives

Each goal has a measure of effectiveness (MOE: is the goal achieved?). Each objective has measures of performance (MOPs: is the system doing the things that make the MOE likely?).

### G1. Spend human bandwidth only where it counts

MOE: owner minutes per outcome delivered.

- **O1.1 The owner gives intent and talks to customers; AI does the rest.** MOPs: owner words read and typed per day; manual steps asked of the owner (target 0).
- **O1.2 The factory never waits on the owner.** MOPs: questions to the owner per day; time work spends blocked on the owner.

### G2. Solve the right problem

MOE: share of delivered work that customers use or ask for again.

- **O2.1 Every piece of work traces to a stated need and goal.** MOP: share of tasks linked to a goal.
- **O2.2 Decide on customer evidence, not opinion.** MOPs: customer conversations per week; bets with a measure and a kill rule set in advance.

### G3. Deliver quickly

MOE: lead time from a need being stated to the outcome in customers' hands (median and p90).

- **O3.1 Work at the constraint first.** MOP: share of effort spent on the current constraint.
- **O3.2 Keep batches small and work in progress low.** MOPs: work in progress; task size; time per stage.

### G4. Always know where the bottleneck is

MOE: the current bottleneck is named, backed by data less than a day old.

- **O4.1 Timestamp every item at every stage** (asked, started, reviewed, merged, live). MOP: share of items with complete timestamps.
- **O4.2 Measure waits and loads.** The bottleneck is the stage where work waits longest, or the resource that stays busy while others sit idle. MOPs: wait time per stage; use of each resource (owner attention, tokens, compute, review).
- **O4.3 Measure each flow's size and quality.** Size is how much a flow carries per day; quality is how much of it is right first time. A human flow only grows with more hours, so improve its quality instead. MOPs: items per day per flow; share redone, repeated or corrected.

### G5. Fix problems at the root

MOE: repeat-report rate (share of delivered work reported broken again).

- **O5.1 Five whys on every bug report, including the messy ones.** MOP: share of bugs closed with a why-chain and a process fix.
- **O5.2 A problem that repeats becomes an automated check.** MOP: repeats of the same cause after a check exists.
