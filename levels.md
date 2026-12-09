# Maturity levels

A project is at the highest level whose test it passes. Each level is roughly ten times the output of the one before, for the same owner attention. Placeholder examples.

## L0. Owner does everything

The owner writes, tests and ships; agents answer questions.

- **Test:** the owner authored most changes in the last two weeks.
- **To move up:** add a smoke test and a one-command build, so agent changes feel safe.

## L1. Assisted

Agents write the changes; the owner reviews, merges and deploys each one.

- **Test:** agents author most changes, but the owner touches every merge or deploy.
- **To move up:** a fresh reviewer agent per change, and a coordinator that merges.

## L2. Coordinated

One coordinator briefs workers, gets fresh reviews and merges. The owner gives intent only.

- **Test:** no pull requests reviewed by the owner in a week; every ask logged with an id.
- **To move up:** script the ship train; ask for permissions once, batched.

## L3. Measured flow

No owner steps; the measures publish themselves daily.

- **Test:** measures update daily without hand edits; no owner manual steps in seven days.
- **To move up:** link every failure and report to the task that caused it.

## L4. Self-healing

Failing tests and repeat reports reopen work; five whys change the process.

- **Test:** the last three regressions were reopened and fixed before the owner noticed.
