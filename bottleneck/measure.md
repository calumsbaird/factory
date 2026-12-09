# Measure it

Timestamp every item each time it enters a stage: asked, started, reviewed, merged, live. Then, for each stage:

- **Queue:** items waiting.
- **Oldest wait:** age of the longest-waiting item.
- **Score:** queue × oldest wait, in item-hours. The highest score is the bottleneck.

Quotas such as CI minutes or an AI plan cap every stage, so show them as % used with a run-out date, not as a score.

Automate the rest of the signal:

- **CI/CD:** build, test and deploy times, failed deploys and rollbacks ([DORA](https://dora.dev/)).
- **Users:** usage, crashes and reports, captured with context where they happen. [fieldreport](https://fieldreport.csbaird.com/) is one kit for Worker sites.
