# Action plan — getting the 41 URLs crawled

Ordered by impact ÷ effort. Evidence in `FULL-AUDIT-REPORT.md`.

**Do not** treat this as a bug hunt. Nothing on the site is blocking indexing;
the job is to earn crawl priority.

---

## 1 · Do NOT click "Validate Fix" yet — request indexing instead

The screenshot shows a **VALIDATE FIX** button. Skip it. Validation asks Google
to re-check that a *problem* was corrected; nothing was broken, so it starts a
multi-day cycle that reports the same state.

Do this instead, today:

1. GSC → **URL Inspection** → paste a URL → **Request Indexing**
2. Roughly **10 per day** are accepted; spend them on the highest-value pages first

Suggested order (commercial intent first, then the strongest evidence pages):

| Day | URLs |
|---|---|
| 1 | `/platform` · `/platform/podos-pod` · `/engineering` · `/deploy` · `/use-cases` |
| 2 | `/engineering/direct-to-chip-liquid-cooling` · `/engineering/data-center-power-architecture` · `/compare/modular-ai-data-center-vs-traditional-data-center` · `/compare/liquid-cooling-vs-air-cooling` · `/use-cases/enterprise-ai` |
| 3 | `/insights/why-ai-infrastructure-is-moving-to-liquid-cooling` · `/insights/kv-cache-memory-bottleneck` · `/resources/ai-infrastructure-glossary` · `/engineering/high-density-gpu-infrastructure` · `/deploy/site-power-readiness` |

Leave `/privacy`, `/terms`, `/cookies` last — they carry no search value and
would waste a daily slot.

**Effort:** ~15 min/day for 3 days. **Impact:** high — this is the one direct
lever on crawl scheduling.

---

## 2 · Ship the `lastmod` fix ✅ done in code, needs deploy

Already implemented and building clean:

- `scripts/gen-lastmod.mjs` → `src/data/route-lastmod.json`
- `src/app/sitemap.ts` reads real per-page dates

Was: 43 URLs, 1 identical timestamp. Now: 6 distinct timestamps.

**Re-run after any content change**, then commit the JSON:

```bash
node scripts/gen-lastmod.mjs
```

**Effort:** already done. **Impact:** medium — restores a prioritisation signal
Google was discounting.

---

## 3 · Earn external links — the actual unlock

Internal linking is fixed and the pages still are not crawled. Inbound links
from other domains are what move a new host up the queue.

The site already has genuinely linkable assets that most competitors do not:

- The fan-power square-law figure and worked calculation
  (`/insights/why-ai-infrastructure-is-moving-to-liquid-cooling`)
- The KV-cache arithmetic (`/insights/kv-cache-memory-bottleneck`)
- The readiness checklist and the glossary

Concrete, non-spammy places to place them:

- Submit the worked calculations to relevant engineering communities and
  newsletters where the arithmetic itself is the contribution
- Get the company listed in modular-datacenter / AI-infrastructure directories
- LinkedIn company page linking to specific technical pages, not just the domain
- Ask any supplier, partner, or advisor with a website for a link

**Effort:** ongoing. **Impact:** highest — and the only one that compounds.

---

## 4 · Give Google reasons to come back

Crawl frequency follows observed change. A site that never changes gets visited
less.

- Publish on a predictable cadence rather than in bulk drops
- When you update a page's substance, re-run `gen-lastmod.mjs` so the date moves
- Do **not** touch pages just to refresh dates — Google detects that and it
  costs trust

---

## 5 · Don't submit another 40 URLs at once

The remaining planned pages (more use-cases, comparisons, insights) should go
out in small batches — roughly 3–5 per week — rather than one bulk drop. Bulk
submission on a low-authority host is what produced this queue.

---

## What NOT to do

| Don't | Why |
|---|---|
| Add `llms.txt` for indexing | Google has stated it does not use it for Search |
| Resubmit the sitemap repeatedly | No effect; Google already has all 43 URLs |
| Add FAQ schema for rich results | Restricted to government/health sites since 2023 |
| Buy backlinks | Fastest route to a manual action |
| Rewrite pages that were never crawled | Google has not read them; content is not the reason |

---

## How to tell it is working

Check GSC weekly and watch **`Last crawled`**, not the affected-page count:

- **Good:** rows start showing real crawl dates; count drops
- **Also good:** pages move to "Crawled – currently not indexed" — that means
  Google fetched them and is deciding, a step forward
- **Investigate:** still `never crawled` after ~4 weeks *with* requests
  submitted and some external links landed

Re-run the technical checks any time with:

```bash
node scripts/verify-seo.mjs https://www.podosai.com
```
