# Find the bottleneck

> Every outcome comes out of a factory, and one step sets its pace. Find it, fix it, repeat.

**[factory.csbaird.com](https://factory.csbaird.com/)** · [Mission](https://factory.csbaird.com/mission/) · [Inspiration](https://factory.csbaird.com/inspiration/) · [Maturity levels](https://factory.csbaird.com/levels/) · [Setup prompt](https://factory.csbaird.com/setup/)

<p align="center"><a href="https://factory.csbaird.com/"><img src="docs/diagram.svg" width="640" alt="You, the factory and the customer, joined by intent, briefs, product, feedback and conversations"></a></p>

A framework for getting the most out of AI. A **factory** is anything that turns intent into results: a startup, a team, a project, a set of AI agents, or a mix of people and agents.

- **One step sets the pace.** The [theory of constraints](https://factory.csbaird.com/inspiration/theory-of-constraints/) says improving anything other than the bottleneck barely changes the output.
- **Your attention is usually that step.** The human parts don't scale. The rest increasingly does: AI can write more in an hour than you can read in a week.
- **The bottleneck moves.** Measure where time goes, fix the slowest step, and look again.

## What's here

| | |
|---|---|
| [Mission](https://factory.csbaird.com/mission/) | The need, the problems, assumptions, and goals with measures (MOEs and MOPs), in the style of the NASA systems engineering handbook |
| [Inspiration](https://factory.csbaird.com/inspiration/) | The ideas it borrows: theory of constraints, Lean Startup, The Mom Test, five whys and more |
| [Maturity levels](https://factory.csbaird.com/levels/) | Five levels, from the owner doing everything to a self-healing factory |
| [Setup prompt](https://factory.csbaird.com/setup/) | One markdown file to paste into a project to start or improve a factory ([raw](prompt/factory-setup.md)) |

## Build

```sh
npm ci
npm run build   # pages/*.md + src/ → dist/
```

Static site on a Cloudflare Worker; see [DEPLOY.md](DEPLOY.md). Layout and editing rules: [CLAUDE.md](CLAUDE.md).
