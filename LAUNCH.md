# Launch plan (draft, dependent on verification)

This is a plan, not evidence of demand. Do not publish pricing or performance claims until the platform results support them.

## Days 1–7

Finish platform, charge-cap, failure, repeat-run and cost tests. Complete payout and publishing setup. Verify the live page and an independent test run, then create a daily health check and failure notification if the account supports them. Document actual compute and storage costs.

## Days 8–14

Ask a few recruitment researchers or B2B operators how they currently track public career boards. Use only permission-based channels; record actual objections and do not claim customer testimonials. Draft post:

> Tracking hiring changes across public career boards? I built a small tool that compares a Greenhouse board with its last successful check and returns added, changed and missing job postings as JSON. Missing doesn't mean filled. I'd welcome feedback on the output and edge cases. [Store link after verification]

## Days 15–21

Review run failures, board-level usage and customer issues. Make a short demo using public data. Draft post:

> A practical way to monitor a public Greenhouse board: save a baseline, run the same watchlist on a schedule, and inspect the changes. Here's the output format and its limitations: [verified link].

## Days 22–30

Compare actual revenue, platform costs, number of repeat paid users and support time. Ask existing users which boards or fields matter; add only changes that address an observed problem.

## Decision thresholds

After 30 days, improve reliability immediately if successful runs fall below 95% excluding confirmed upstream blocks. Reprice only after measuring full platform cost and checking competitor tariffs and Apify's pricing-change rules. At day 90, consider retiring the project if it has fewer than three repeat paying users or negative net contribution after infrastructure, commission and meaningful support time; this is a decision rule, not a forecast.

## Weekly maintenance

Inspect failed runs and Apify maintenance status; review issues; check the Greenhouse API and terms for changes; verify pricing and profit per 1,000 successful checks; inspect queue and state growth; test one fresh baseline and one repeat run; verify alerts and schedule status. Track time spent.
