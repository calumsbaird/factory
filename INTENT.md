# The factory model

> A way to decide what to do next, for anything that turns intent into results.

## Need

Anything that turns intent into results is a factory: a company, a team, a project, a set of agents, or one person with a list. One step sets its pace, and effort anywhere else barely changes the result.

The hard part is knowing, at any moment, which step that is and what to do about it.

## Problems

### Mushy humans

The least reliable part of the system: limited attention, a rambling mind, and the usual biases ([Thinking, Fast and Slow](https://en.wikipedia.org/wiki/Thinking,_Fast_and_Slow)).

### Limited human bandwidth

Every word a person reads or types comes out of the scarcest budget. Push everything else to the parts that scale.

### Solve the right problem

Being able to build it doesn't mean you should. Every piece of work needs a need, a customer and a measure ([The Mom Test](https://www.momtestbook.com/)).

### Solve it quickly

Speed comes from working on the constraint in small batches, not from working harder everywhere ([Little's law](https://en.wikipedia.org/wiki/Little%27s_law)).

### Find the bottleneck

It moves, and it's rarely where it feels like it is. Without data on where work waits, effort goes to the wrong step.

### Messy bug reports

Reports arrive vague or duplicated, and the easy fix is a band-aid. Ask why until you reach the process ([Five whys](https://en.wikipedia.org/wiki/Five_whys)).

## Assumptions and constraints

- **Constraint: people's hours don't scale.** Only the quality of what they put in can grow.
- **Assumption: every factory is unique.** It is shaped by its problem, customers and tools, so you build your own.
- **Assumption: the constraint can be anywhere.** Attention, review, shipping, money, tools or demand. It moves as each is fixed.
- **Assumption: the cheap parts keep getting cheaper.** Automation and AI improve fast; judgment, coordination and demand don't.
- **Assumption: demand is found, not made.** Build for the customers who already pull (Rob Snyder, *The Power of PULL*).

## Goals

### G1. Build the right thing

Measure: share of delivered work that customers use or ask for again.

#### O1.1 Talk to customers before building

Conversations per week, about their problems rather than our idea.

#### O1.2 Every bet has a measure and a kill rule

Share of bets with both, set before the work starts.

#### O1.3 Learn from use

Share of shipped work whose use is measured.

### G2. Intent is clear

Measure: a new reader, human or agent, can restate the need without asking.

#### O2.1 One short file per project

Share of projects with an `INTENT.md` that reads in under two minutes.

#### O2.2 People get it in a minute

Time for a new reader to restate the need.

#### O2.3 Agents act on it without asking

Clarifying questions about intent per task.

#### O2.4 All work traces to it

Share of tasks linked to a goal.

#### O2.5 A partial intent is still useful

Start with the need and the problems you know; it doesn't need to be complete to guide the work.

### G3. The bottleneck is always known

Measure: the bottleneck is named from data under a day old.

#### O3.1 The factory is drawn

Share of real flows that appear in the model.

#### O3.2 Every item is timestamped at every stage

Share of items with a complete history.

#### O3.3 Scores update themselves

Days without a hand edit to the dashboard.

#### O3.4 Failures report themselves

Share of failures found before a person notices.

#### O3.5 Look past the surface

Share of bottlenecks traced to a root cause with five whys.

### G4. The factory improves over time

Measure: outcomes per operator-hour, trending up week on week.

#### O4.1 Less operator time

Operator minutes per outcome.

#### O4.2 Fewer resources

Cost, compute or tokens per outcome.

#### O4.3 Faster delivery

Lead time from a stated need to the outcome in customers' hands, median and p90.

#### O4.4 Fixes stick

Repeat-problem rate.

#### O4.5 Every fix is checked

Share of fixes followed by a re-measure.
