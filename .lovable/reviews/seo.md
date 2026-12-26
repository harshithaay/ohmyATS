# ohmyATS search visibility review

2 stored findings are failing. All listed scanners are stale; these states are historical, not a fresh verdict.

| Finding | Level | State |
|---|---|---|
| Headings and form labels need structural fixes | mid | failing |
| Site icon is missing | mid | failing |
| Page metadata describes the site clearly | low | passing |
| Social link previews look good | low | passing |
| Structured data is set up for rich search results | low | passing |
| Home page is reachable | low | passing |
| AI assistants can see your site as markdown | low | passing |
| Search engines see your fully-rendered pages | low | passing |
| Crawler rules look good | low | passing |
| Sitemap looks good | low | passing |
| Page basics are set | low | passing |
| Home page search metadata is set | low | passing |
| Social preview basics are set | low | passing |
| Google Search Console isn't fully set up | mid | fixed |

## Current evidence — 26 December 2026

- Search Console's stored homepage inspection reports Submitted and indexed. For 26 November–23 December 2026, it reports 14 impressions, 0 clicks and an average position of 11.93. The query “cv scanner” accounts for 10 reported impressions at average position 11.8. This is a small sample, not a ranking trend or a site-wide indexing inventory.
- Native website analytics records 38 visits and 45 pageviews for 26 November–26 December 2026, with 1.18 pageviews per visit. Visits are sessions, not unique people. Direct means no referrer was recorded.
- The live homepage uses “Made for ATS” in its title and site-name metadata, while its visible logo says oh my ATS.
- The live site check found no linked site icon, two description tags, and repeated social metadata across the five sampled pages. This conflicts with some historical passing states above.
- The homepage skips from H1 to tool-card H3 headings. The remaining forms and controls in the composite historical finding need fresh inspection before fixing or marking the whole finding resolved.
- The live sitemap returns valid XML with 20 same-origin URLs. Crawler rules allow access. These do not need recreating.
- The homepage, scanner and tracker load. Get Started opens the scanner without sign-in; the tracker intentionally asks users to sign in.
- Markdown requests receive useful rendered content. Ordinary non-JavaScript HTML is nearly empty. This does not establish that Google sees an empty page: Google's homepage inspection passes.
- A nonexistent address responds with HTTP 200 in the site check. Its search treatment needs further investigation before claiming Google classifies it as a soft 404.
- Earlier checks in this conversation confirmed that the live GTM-KV4XJPSM container loads after analytics consent and sends a page_view request accepted with HTTP 204. This does not confirm that the owner is viewing the same Analytics stream, or explain the exact warning in their account.

## Recommended order

1. Make search presentation consistently ohmyATS, remove conflicting metadata, improve the free-scanner introduction and show an anonymised sample report. Preserve honest scoring; do not promise an interview or claim an independently measured accuracy percentage.
2. Choose an owned custom domain for recognition and continuity. No custom domain is currently listed. A domain is not a guarantee of better rankings.
3. Improve the existing scanner page before adding more tools: explain CV/JD matching, evidence-based edits, score limitations, and how students can use the report before applying. Make free access and no sign-in for scans explicit; make the main button “Check my CV for free”.

Semrush's France database estimates 260 monthly searches for “cv scanner”, 880 for “ATS CV checker” and 720 for “ATS resume checker”. These are market estimates, not this website's traffic or guaranteed opportunities. France is used because the project targets French/EU students; other markets may differ.

No website content, tracking configuration, Search Console setup or finding state was changed during this review. AI generation and the account-specific Analytics warning were not exercised in this review.