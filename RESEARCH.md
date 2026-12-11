# Market research and decision

Snapshot: 11 December 2026. Store user figures are 30-day active accounts, not paying customers or revenue. Search rank is not a market census. Prices are Free-tier event prices unless stated; competing listings may include start charges. Full first-three search results and tariff details are in `store-snapshot.json`. Scores are judgments, not measured outcomes. No running cost has yet been measured.

## Decision

Prototype **Greenhouse Hiring Signals**, a small public-board monitoring Actor for recruitment agencies and B2B teams. It accepts board identifiers, records baseline and subsequently reports new, changed and postings missing from the latest successful response. Its proposed advantage is a focused workflow with transparent incomplete-board and removal semantics, not a unique feature. Pricing hypothesis: $10 per 1,000 successful board checks, with no start charge. Verify costs and caps before publication; revise if economics fail. No validated demand or paid customers yet.

TypeScript is available in this workspace and the official Apify SDK provides Actor storage, datasets and pricing support. The public Greenhouse JSON API needs no browser or proxy, keeping deployment simple.

## Shortlist

Scores use 1–5, where 5 is best: demand 30%, competition gap 25%, margin 20%, maintenance 15%, legal risk 10%. Cost is an unmeasured relative estimate. Difficulty and maintenance are estimates; pricing and users below are observed, not estimates. A zero rating with zero reviews means unrated. Absence of a complaint is not proof of satisfaction.

| Idea | Evidence and named competitors | Cost / build / upkeep / legal | D / gap / margin / upkeep / risk | Weighted /5 |
|---|---|---|---|---|---|
| Greenhouse hiring changes | [Greenhouse Jobs API](https://apify.com/fantastic-jobs/greenhouse-jobs-api): 105 monthly users, 3/5 (1), $2/1k jobs; [Hiring Signal Monitor](https://apify.com/handa-labs/hiring-signal-monitor): 1 monthly user, unrated, from $10/1k company summaries, under maintenance. [ATS change monitor](https://apify.com/ivymeng/ats-job-change-monitor) also offers verified removals. No specific written complaint verified. | Low HTTP / medium / medium / low-moderate: check API terms, no applicants or access bypass. | 4/3/4/4/4 | 3.75 |
| Sitemap inventory | [Apify sitemap](https://apify.com/apify/sitemap-extractor): 57 users, 3.24/5 (8), $0.50/1k; [Boxbox10](https://apify.com/boxbox10/sitemap-extractor): 37 users, unrated, free; no written reviews verified. | Low HTTP / medium / low / low-moderate: public files and site rules. | 3/2/2/4/4 | 2.80 |
| RSS feed monitor | [RSS reader](https://apify.com/santamaria-automations/rss-feed-reader): 72 users, unrated, $2/1k feeds plus $0.001 start; [another reader](https://apify.com/automation-lab/rss-feed-reader): 39 users, unrated, $1.15/1k items plus $0.035 start. Different units prevent direct comparison. Complaints unknown. | Low HTTP / medium / low / low-moderate: feed use and licensing. | 3/2/3/4/4 | 3.00 |
| Pricing page change monitor | [Diff tracker](https://apify.com/ryanclinton/website-change-monitor): 12 users, unrated, $100/1k checks plus start; [other monitor](https://apify.com/addleymour/website-change-monitor): 0 users, unrated, $2/1k. No complaints verified. | Low-medium HTTP / medium / medium / moderate: public-page terms. | 2/2/3/3/3 | 2.45 |
| Broken link audit | [Broken Link Checker](https://apify.com/khadinakbar/broken-link-checker): 40 users, unrated, $1/1k plus start. [Regression monitor](https://apify.com/mmdincer/broken-link-regression-monitor): 1 user, unrated, from $1.40/1k. Complaints unknown. | Medium network / medium / medium / moderate: host restrictions. | 3/2/2/3/3 | 2.55 |
| Robots and AI crawler audit | [Robots AI crawler audit](https://apify.com/jetlaunch/robots-ai-crawl-auditor): 1 user, unrated, from $10/1k; Store search first three robots actors each show 1 user and no reviews; tariffs in snapshot. Complaints unknown. | Low HTTP / medium / medium / low: public declarations. | 1/2/4/3/4 | 2.45 |
| Website-to-Markdown for AI | [Apify Website Content Crawler](https://apify.com/apify/website-content-crawler): 12,043 users, 4.59/5 (235), free Actor fee plus platform usage. Other competing tariffs and ratings in snapshot. Complaints not examined. | Medium-high HTTP/browser / high / high / moderate: rights and host restrictions. | 5/1/2/2/3 | 2.75 |
| Government company registry feed | [US new business leads](https://apify.com/lergassy/us-business-filings) is a potential category; the snapshot gives actual Store URL and shows 38 users, 5/5 (3), pay per event. Free-tier price $4/1k leads; verify source licensing before development. Complaints unknown. | Low-medium API / high / medium / moderate-high: registry terms, personal data. | 3/2/3/3/2 | 2.65 |
| Sports scores MCP server | [ESPN MCP](https://apify.com/mrbridge/espn-mcp-server): 115 users, unrated, $5/1k reads or $10/1k detailed calls plus start. Complaints unknown. | Low-medium API / medium / medium / elevated: upstream terms and data rights. | 4/2/3/3/2 | 2.95 |
| Retail price scraper | Snapshot search found [Google Travel Hotel Prices](https://apify.com/store) (428 users, 5/5 (1)); identify the exact listing and tariff in snapshot. This broad query contains unrelated travel and retail targets. Complaints unknown. | Medium-high proxies/browser / high / high / elevated: anti-bot and platform terms. | 4/1/1/1/1 | 1.90 |

Some competitor links can have pricing tiers that differ from the advertised 'from' price; always compare the applicable tier and unit. Several opportunities are rejected because they require handling access restrictions, uncertain rights, extensive maintenance or have no demonstrated differentiation. The selected concept is still crowded, and a small number of observed users on competitors does not validate monetization.

## Rules and evidence

- [Apify Ideas](https://apify.com/ideas) is a public idea and voting board, not customer validation.
- [Greenhouse job board API](https://docs.greenhouse.io/job-board.html) documents public read-only endpoints. Check the provider's current applicable terms before release.
- [Apify automated testing](https://docs.apify.com/actors/publishing/test) requires a successful default-input run and non-empty default dataset within five minutes.
- [Monetization](https://docs.apify.com/actors/monetize): Apify says it retains 20% and deducts platform costs from PPE payouts; own cloud tests use prepaid usage.
- YouTube transcript: not yet retrieved. No statement about its contents is made.

## Risks and gates

Never mark absent jobs as removed following a failed, truncated, malformed, or blocked board response. Cap runs and use conservative retry limits. Avoid storing applicant, candidate, recruiter or contact details. Do not claim removed means filled. Measure cloud cost for at least 1,000 real results and test charging caps before setting a final price. Confirm upstream rights and any payout requirements before publication.


