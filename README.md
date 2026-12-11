# Greenhouse Hiring Signals

Prototype for tracking public Greenhouse job boards. Enter board tokens and run it on a schedule to see job postings added, changed or absent since the last successful check. The first run creates a baseline. A posting absent from a later response is **not necessarily filled**.

## Input

```json
{"boards":["gitlab"],"monitorId":"my-watchlist"}
```

`boards` accepts 1–50 Greenhouse board tokens. `monitorId` isolates the state of independent watchlists. Reuse it on every scheduled run. Run only one copy of the same monitor at a time.

## Output

One row per successfully checked board: `board`, `checkedAt`, `previousCheckedAt`, `openJobs`, `baseline`, and arrays of `added`, `changed` and `missing` jobs. Job objects contain public ID, title, location, posting URL and update timestamp. Initial baseline arrays are empty. Failed and blocked boards are logged and do not overwrite state.

## Limits

The Actor reads the public Greenhouse API only, without browser, login or proxy. It does not discover board tokens, collect applicants, or infer hiring outcomes. Each board has a 10,000-job limit and a 10 MB response limit. If a previously nonempty board returns zero jobs, the check is skipped and state is retained. Changes in timestamp may count as a change. The comparison is against the last successful complete run, not a guaranteed historical record. Interrupted or overlapping runs can produce repeated or inconsistent changes; do not overlap schedules. Fetches are retried on HTTP 429 and 5xx. If state storage fails after a result is delivered, the next run may repeat changes. State is stored in a named key-value store in the runner's account.

## Pricing status

This is an unpublished prototype. The proposed charge is one `board-checked` event per successfully delivered board summary; the price and spending-limit behavior are not yet verified on the platform. Failed board requests are not billed by this event. Actual costs, payment setup and final price remain to be established.

## FAQs

**Does it cover Lever, Ashby or Workday?** No, only Greenhouse public boards.

**Does missing mean filled?** No. A posting can be removed for many reasons.

**Can I fetch descriptions or candidate data?** No. This Actor stores a small set of public posting fields.

**Can I use it with automation or an AI agent?** Apify datasets and API can pass the resulting JSON to downstream tools. This prototype has not been tested with an MCP client.

**What if a board fails?** It is logged, its last good baseline remains intact, and processing continues for the other boards. Inspect logs for missing boards.

Not affiliated with Greenhouse or GitLab.
