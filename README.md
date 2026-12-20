# Greenhouse Hiring Signals

Track public Greenhouse job boards. Enter board tokens and run it on a schedule to see job postings added, changed or absent since the last successful check. The first run creates a baseline. A posting absent from a later response is **not necessarily filled**.

**[Run on Apify](https://apify.com/alli_mbou/greenhouse-hiring-signals)** · **[Try the GitLab example](https://apify.com/alli_mbou/greenhouse-hiring-signals/examples/track-gitlab-hiring-changes)** · **[Read the setup guide](https://github.com/Ali-Boudaham/greenhouse-hiring-signals/blob/master/docs/monitor-greenhouse-job-changes.md)**

## Who is it for?

Recruitment researchers and automation builders who already know which companies they want to follow and need a repeatable record of changes on their public Greenhouse boards. Use the results to prioritize manual research or feed an existing reporting workflow. A new posting is a reason to investigate, not proof of a budget, an open purchasing opportunity, or an actual hire.

The useful unit is **one board check**, regardless of the number of postings on that board, within the limits below. For example, 10 boards checked once daily for 30 days cost **$3 in Actor event charges**: 10 × 30 × $0.01. This assumes every check succeeds and excludes any optional downstream tools and applicable taxes. Apify plan credits may cover some usage; check your own account balance.

## Quick start

1. Open the [GitLab example](https://apify.com/alli_mbou/greenhouse-hiring-signals/examples/track-gitlab-hiring-changes) and copy the configuration into your own Apify account.
2. Keep `boards` as `["gitlab"]` for the first check. Use a stable `monitorId`, such as `recruiter-watchlist`.
3. Set the maximum charge to **$0.01** for one board. Start the run and inspect its dataset and log.
4. The first successful check returns `baseline: true` and empty change arrays. This is expected; it has no earlier snapshot to compare with.
5. Check the same board again later with the **same monitor ID**. Inspect `added`, `changed`, and `missing`. The arrays can still be empty when nothing has changed.
6. Once the result fits your workflow, save a task and schedule it daily. Avoid overlapping runs for the same monitor. A schedule continues consuming your account's credits until you disable it.

For a small multi-company example, try [GitLab, Figma and Stripe](https://apify.com/alli_mbou/greenhouse-hiring-signals/examples/compare-tech-company-hiring). Three successful checks cost $0.03 per run, or $0.90 over 30 daily runs. Company examples are not endorsements or customers.

## Input

```json
{"boards":["gitlab"],"monitorId":"my-watchlist"}
```

`boards` accepts 1–50 Greenhouse board tokens. `monitorId` isolates the state of independent watchlists. Reuse it on every scheduled run. Run only one copy of the same monitor at a time.

## Output

One row per successfully checked board: `board`, `checkedAt`, `previousCheckedAt`, `openJobs`, `baseline`, and arrays of `added`, `changed` and `missing` jobs. Job objects contain public ID, title, location, posting URL and update timestamp. Initial baseline arrays are empty. Failed and blocked boards are logged and do not overwrite state.

## Limits

The Actor reads the public Greenhouse API only, without browser, login or proxy. It does not discover board tokens, collect applicants, or infer hiring outcomes. Each board has a 10,000-job limit and a 10 MB response limit. If a previously nonempty board returns zero jobs, the check is skipped and state is retained. Changes in timestamp may count as a change. The comparison is against the last successful complete run, not a guaranteed historical record. Interrupted or overlapping runs can produce repeated or inconsistent changes; do not overlap schedules. Fetches are retried on HTTP 429 and 5xx. If state storage fails after a result is delivered, the next run may repeat changes. State is stored in a named key-value store in the runner's account.

## Pricing

Pay $0.01 for each successfully delivered board summary ($10 per 1,000 board checks). There is no Actor-start fee and no charge for invalid, blocked, or failed board checks. The event price includes platform usage. Set a maximum charge per run in Apify run options.

| Watchlist | Frequency | Successful checks over 30 days | Actor event charges |
| --- | --- | ---: | ---: |
| 1 board | Daily | 30 | $0.30 |
| 10 boards | Daily | 300 | $3.00 |
| 50 boards | Daily | 1,500 | $15.00 |

These are usage calculations, not subscription tiers or promised savings. A successful check is billable even when no postings changed. See the [live pricing page](https://apify.com/alli_mbou/greenhouse-hiring-signals/pricing).

## FAQs

**Does it cover Lever, Ashby or Workday?** No, only Greenhouse public boards.

**Does missing mean filled?** No. A posting can be removed for many reasons.

**Can I fetch descriptions or candidate data?** No. This Actor stores a small set of public posting fields.

**Can I use it with automation or an AI agent?** Apify datasets and API can pass the resulting JSON to downstream tools. This prototype has not been tested with an MCP client.

**What if a board fails?** It is logged, its last good baseline remains intact, and processing continues for the other boards. Inspect logs for missing boards.

**Why use this instead of the free Greenhouse endpoint?** The [public Job Board API](https://docs.greenhouse.io/job-board.html) is sufficient for fetching current postings. This Actor adds stored snapshots, comparison between checks, structured output and an Apify workflow you can schedule. If you already maintain these components, the direct API may be enough.

**Does it send job-change email alerts?** No built-in email delivery. Read the dataset or connect it to your own downstream workflow. A run-status notification is different from an alert about a new job.

**How do I get help?** Open an issue on the [Actor's Issues tab](https://apify.com/alli_mbou/greenhouse-hiring-signals/issues) or use [GitHub feedback](https://github.com/Ali-Boudaham/greenhouse-hiring-signals/issues/new?template=watchlist-feedback.yml). Share only public board tokens, the fields you need, and a sanitized error. Never post API tokens or private client lists.

Not affiliated with Greenhouse or GitLab.


