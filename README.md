# What should I do?

The point of the factory is to answer this question.

The factory is based on the [Theory of Constraints](https://en.wikipedia.org/wiki/Theory_of_constraints), this idea that there is one "weakest link" that is slowing down the system you are managing.

![You send intent to the factory and get briefs back; the factory ships product to the customer and gets feedback; conversations flow from the customer back to you.](factory.svg)

Easier to read at [factory.csbaird.com](https://factory.csbaird.com/).

1. [Write down your intent](#1-write-down-your-intent)
2. [Find the bottleneck](#2-find-the-bottleneck)
3. [Fix it](#3-fix-it)

Then repeat: fixing it moves the bottleneck.

[Setup prompt](setup.md) · [Maturity levels](levels.md) · [This project's intent](INTENT.md)

## 1. Write down your intent

What are we trying to do, and why? Write it in one short file, `INTENT.md`, that you, your team and your agents all work from. Say why and what good looks like, never how, so whoever builds it can find the best way.

### What goes in it

The need, the problems, assumptions and constraints, and goals with measures. See [the intent document](intent/).

### Keep it current

Talk to customers about their problems, not your idea, and write what you learn back in. When an assumption breaks, rewrite it. See [customer conversations](intent/conversations.md).

## 2. Find the bottleneck

Where is work waiting right now? One step sets the pace, and it's rarely the one that feels slow.

### Draw your factory

Every person, agent and tool, and the flows between them: intent, product, feedback, briefs and conversations. See [model your factory](bottleneck/model.md).

### Measure where work waits

Timestamp each item at every stage. The stage with the most work waiting longest is the bottleneck. Let CI/CD and user feedback report themselves. See [measure it](bottleneck/measure.md).

### Dig for the cause

The slow step is often a symptom. Ask why until you reach the flaw in the factory underneath it, such as a missing check, an unclear intent or a step nobody owns ([Five whys](https://en.wikipedia.org/wiki/Five_whys)).

### Watch it

Keep the model and its numbers where you look every day, such as an ops dashboard. See [examples](bottleneck/examples/).

## 3. Fix it

What would make it wait less? Fix the cause, and leave everything else alone.

- **You:** sharpen the intent; batch questions and briefs.
- **Review:** automate the checks.
- **Shipping:** smaller releases, a faster pipeline, automatic rollback.
- **Demand:** talk to customers before building more.

Then go back to step 2, because the bottleneck has moved.
