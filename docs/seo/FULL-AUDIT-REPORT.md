# Discovered – currently not indexed (41 URLs) — diagnosis

**Property:** https://www.podosai.com
**GSC issue:** Discovered - currently not indexed · 41 affected pages
**GSC first detected:** 2026-09-04 · **Export:** 2026-09-08
**Audited:** 2026-09-08

---

## Verdict

**This is not a site defect.** Every technical precondition for indexing passes.
The 41 URLs are queued and simply have not been crawled yet.

The export makes that explicit: every row reads `Last crawled: 1969-12-31`,
which is Unix epoch 0 — GSC's placeholder for **never crawled**. Google has
not fetched these pages once, so it cannot have judged their content and
cannot be rejecting them on quality.

### Timeline

| Date | Event | Source |
|---|---|---|
| 2026-09-02 06:56 UTC | 41 pages went live | `<lastmod>` in the deployed sitemap |
| 2026-09-03 | GSC records 41 affected pages | `Chart.csv` |
| 2026-09-04 | GSC first flags the issue | screenshot |
| 2026-09-08 | Export taken | filename |

**Six days from deploy, four from discovery.** For a domain that published
41 URLs simultaneously with little crawl history and few external links,
days-to-weeks in this state is the expected path, not a failure.

---

## What was ruled out (measured, not assumed)

| Check | Method | Result |
|---|---|---|
| robots.txt blocking | fetched live | ✅ `Allow: /`, only `/api/` disallowed |
| `noindex` on pages | fetched 4 live pages | ✅ no robots meta on any |
| Canonical misdirection | fetched 4 live pages | ✅ self-referencing on all |
| HTTP status | live | ✅ 200 on all sampled |
| Server too slow for crawl | TTFB measured | ✅ 0.12–0.33 s |
| Sitemap validity | fetched live | ✅ 43 URLs, well-formed |
| `lastmod` churning per request | 2 requests, 3 s apart | ✅ stable |
| Orphan pages / no crawl path | live link graph | ✅ every page 2 clicks from home |
| Stale "in preparation" copy | live `/engineering` | ✅ none remaining |
| AI crawler blocks | robots_checker.py | ✅ all inherit `Allow: /` |

Live internal link graph, measured on production:

```
homepage → /engineering, /deploy, /use-cases, /platform,
           /privacy, /terms, /cookies, /resources/ai-infrastructure-glossary
/engineering → 8 children      /deploy → 6 children
/use-cases   → 4 children      /platform → 2 children
```

The orphan problem found in the previous audit (10 live pages with zero
inbound internal links) **is fixed in production**. That was the plausible
technical cause and it no longer applies.

---

## The one real defect found

**All 43 sitemap URLs carried an identical `<lastmod>`** — `2026-09-02T06:56:39.391Z`,
the build timestamp — because `src/app/sitemap.ts` used `lastModified: new Date()`.

Google honours `<lastmod>` only when the value is consistently and verifiably
accurate. A build stamp asserts that every page changed at the same instant,
which is untrue, so the value is discounted and a genuine crawl-prioritisation
signal is thrown away.

**Fixed.** `lastModified` now comes from the last git commit that touched each
page's own file:

- `scripts/gen-lastmod.mjs` → writes `src/data/route-lastmod.json`
- `src/app/sitemap.ts` reads it; unmapped routes fall back to build time
- Generated at authoring time and committed, because Vercel clones shallowly
  and `git log` cannot see history in CI

Result: **6 distinct timestamps across 2 calendar days** instead of 1 identical
value. Still coarse — many pages shipped in the same commits — but now true.

This did not cause the non-indexing. It removes a wasted signal.

---

## Why Google is holding back

With no technical barrier, the remaining explanation is crawl budget, which
Google allocates on demand and host health:

1. **Bulk submission.** 41 URLs appeared at once. Google throttles that shape
   on a new host rather than crawling it all immediately.
2. **Little crawl history.** The scheduler has no track record showing these
   URLs are worth fetching.
3. **Few or no external links.** This is the dominant lever. Pages with no
   inbound links from other domains sit lowest in the queue. Internal links
   are necessary but not sufficient — they were fixed and the pages still
   have not been crawled.

Note the tell: the only two indexable URLs *not* in the affected list are the
homepage and `/invest` — the two oldest pages on the domain. Crawl attention
is tracking age and history, not page quality.

---

## Environment limitations

- **PageSpeed / Core Web Vitals: not measured.** Google's API rate-limited the
  request and no key is configured. TTFB was measured directly instead
  (0.12–0.33 s), which is the crawl-relevant figure; CWV affects ranking, not
  whether a URL gets fetched.
- **Backlink profile: not measured.** No backlink API is configured. The
  "few or no external links" statement is inferred from the crawl pattern and
  the domain's age, and is labelled **Likely**, not confirmed.
- `robots_checker.py` crashed on first run (Windows cp1252 cannot encode its
  emoji output). Re-run with `PYTHONIOENCODING=utf-8`. Script bug, not a site
  issue.

---

## Confidence

| Claim | Confidence |
|---|---|
| No technical barrier to indexing | **Confirmed** — measured on production |
| Cause is crawl budget / host authority | **Likely** — consistent with all evidence, and the only remaining explanation once technical causes are excluded |
| Few or no external backlinks | **Likely** — not directly measured |
| Will resolve with time + the actions in ACTION-PLAN.md | **Likely** |
