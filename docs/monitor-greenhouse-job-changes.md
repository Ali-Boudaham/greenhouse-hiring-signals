# How to track changes on a Greenhouse job board

A list of today's job postings answers “what is open?” A saved comparison answers “what changed since my last check?” This guide shows the second workflow using [Greenhouse Hiring Signals on Apify](https://apify.com/alli_mbou/greenhouse-hiring-signals).

Disclosure: this guide belongs to the Actor's developer. The hosted Actor costs $0.01 per successful board check. This guide was prepared with AI assistance and checked against the repository's implementation. It is not a customer case study.

## 1. Confirm that the company uses Greenhouse

Open the company's public careers page, then a posting. A URL such as `https://job-boards.greenhouse.io/gitlab/jobs/...` identifies `gitlab` as its board token. Enter the token, not the full URL, in this Actor.

Only Greenhouse public boards are supported. A company name or domain is not automatically a valid token. A company can change recruiting systems, so verify your watchlist.

For a one-off list, the [official Greenhouse Job Board API](https://docs.greenhouse.io/job-board.html) may be sufficient. Its public listing endpoint is:

```text
https://boards-api.greenhouse.io/v1/boards/gitlab/jobs
```

The Actor reads that public data and manages the snapshots and comparison. It does not access applicants or require a Greenhouse login.

## 2. Start with one board

Open the [ready-made GitLab task](https://apify.com/alli_mbou/greenhouse-hiring-signals/examples/track-gitlab-hiring-changes), or use the following input on the Actor page:

```json
{
  "boards": ["gitlab"],
  "monitorId": "recruiter-watchlist"
}
```

Set the run's maximum charge to `$0.01`, then start it. A successful run writes one row for the board. Check the log as well: when monitoring multiple boards, a completed run can contain fewer rows than requested if some boards fail.

## 3. Understand the baseline

The first successful check stores the current postings for comparison. It returns `baseline: true`, an `openJobs` count, and empty `added`, `changed` and `missing` arrays. It does **not** return the entire current job list in those arrays.

This is a fictional format example, not a live GitLab result:

```json
{
  "board": "example-company",
  "checkedAt": "2026-01-02T08:00:00.000Z",
  "previousCheckedAt": null,
  "openJobs": 12,
  "baseline": true,
  "added": [],
  "changed": [],
  "missing": []
}
```

## 4. Compare a later check

Run again later using the same `monitorId` in the same account. Changing the monitor ID creates a separate comparison history. The new row reports:

| Field | Meaning | How to use it |
| --- | --- | --- |
| `added` | Posting IDs absent from the previous successful snapshot | Review new postings that match your research |
| `changed` | Existing postings whose stored fields changed | Inspect title, location, URL or update timestamp |
| `missing` | Previously observed IDs absent from the current response | Verify on the careers page before interpreting |
| `previousCheckedAt` | Time of the comparison snapshot | Check how long the observation interval was |

Missing does not mean filled. A company may remove, replace or temporarily hide a posting. A changed timestamp alone can produce a `changed` item. Counts describe public postings, not headcount, hires, spend or purchase intent.

No changes between two runs is a valid result. Do not rerun repeatedly just to force a nonempty change array.

## 5. Schedule a small watchlist

Save your input as a task and create a daily schedule in Apify Console. Keep its monitor ID stable and prevent overlapping runs. Start with one to three boards, check the output, then expand up to 50 boards per input.

The [three-company task](https://apify.com/alli_mbou/greenhouse-hiring-signals/examples/compare-tech-company-hiring) uses GitLab, Figma and Stripe. The names demonstrate input only; these companies are not affiliated with this Actor.

At the [current published price](https://apify.com/alli_mbou/greenhouse-hiring-signals/pricing):

```text
Monthly event charges = boards × checks per day × days × $0.01
10 boards × 1 check/day × 30 days × $0.01 = $3.00
```

Each successful check is charged even if nothing changed. Failed or blocked checks are not charged. The event price includes Apify platform usage; optional downstream services and applicable taxes are separate. Plan credits may cover usage, but this is a paid Actor, not an unlimited free service. Disable the schedule when you stop using it.

## 6. Turn the results into a research queue

Review `added` first, filter titles and locations in your own reporting tool, and inspect the original posting before acting. Retain the board and both timestamps so another researcher can understand the observation. Read structured JSON from the dataset; nested change arrays are best handled in JSON.

This Actor does not include job-change email delivery, built-in role filters, automatic company discovery, or a verified Clay/n8n integration. Those can be separate downstream steps. Do not treat Apify's run-failure notifications as job alerts.

## Tell us whether the output fits

Try one public board and a later repeat check. If the output blocks your workflow, [share feedback](https://github.com/Ali-Boudaham/greenhouse-hiring-signals/issues/new?template=watchlist-feedback.yml): what you were trying to do, the missing field or step, and a sanitized example. Do not include credentials, applicant data or private client lists.

[Start with the GitLab example](https://apify.com/alli_mbou/greenhouse-hiring-signals/examples/track-gitlab-hiring-changes)
