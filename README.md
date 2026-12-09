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

Say why the project exists and what good looks like, never how. Keep it in one short file that you, your agents and your team all work from, and change it as you learn.

- [The intent document](intent/): the outline, after the NASA Systems Engineering Handbook.
- [Customer conversations](intent/conversations.md): how intent gets better.

## 2. Find the bottleneck

Draw your factory, then measure where work waits.

- [Model your factory](bottleneck/model.md): every actor and flow, as a box or a line.
- [Measure it](bottleneck/measure.md): timestamps, a score per stage, and automated feedback from CI/CD and users.
- [Examples](bottleneck/examples/): factories and where they back up.

## 3. Fix it

Ask why five times so the fix sticks ([Five whys](https://en.wikipedia.org/wiki/Five_whys)), then measure again.

Fix the slowest step, at its cause. Some common ones:

- **You:** sharpen the intent, and batch questions and briefs.
- **Review:** automate the checks, with a fresh reviewer agent per change.
- **Shipping:** smaller releases, a faster pipeline, automatic rollback.
- **Demand:** talk to more customers before building more.
