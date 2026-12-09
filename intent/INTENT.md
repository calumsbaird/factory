# Intent

> Say why something should exist, clearly enough that a person gets it in a minute and an agent could rebuild it from scratch.

## Need

An agent can build almost anything you can describe. The hard part is the describing: what you want, for whom, and why. Say it badly and the factory builds the wrong thing, quickly.

An intent document is the shortest clear statement of why a project exists. It is the input to the factory, and the one thing you would keep if you threw the code away.

### Mission pages turn into specs

They grow sections, measures and roadmaps until nobody reads them.

### One page has two readers

People skim and want the point. Agents want structure. A document written for one fails the other.

### Saying how locks in a solution

Prescribing the method stops the factory finding a better one.

### Intent lives in chat

It is scattered across threads, so each new session starts by guessing.

### Code outlives its reasons

Without the why, nobody can tell which parts matter when starting over.

## Assumptions and constraints

- **Constraint: one markdown file.** `INTENT.md` at the root of the repo is the source. Pages are generated from it.
- **Constraint: two minutes to read.** Detail goes in the docs it links to.
- **Assumption: agents build better when they know why.** Given the purpose, they choose the method well.
- **Assumption: rebuilding is cheap.** Code can be regenerated. Clear intent can't.

## Goals

### G1. A person gets it in a minute

Measure: time for a new reader to say the need back in their own words.

- The need reads as prose, a hook rather than a heading
- Problems, givens and goals as cards with a line each
- Unbuilt objectives shown in place, greyed and marked planned

### G2. An agent can act on it without asking

Measure: questions an agent asks about intent before it starts.

- One plain markdown file with a fixed outline
- One measure per goal, so done is checkable

### G3. A fresh factory could rebuild it from scratch

Measure: a rebuild from `INTENT.md` alone meets every goal's measure.

- Says why and what good looks like, never how
- Constraints only where they are real: hosting, budget, law
- A rebuild test: hand the file to a fresh agent and compare (planned)
