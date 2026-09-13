# RAHVAR TIRE — SEO Crawl Priority & Internal Linking

## Why this pass exists

Google Search Console currently reports important URLs as:

`Discovered - currently not indexed`

Live URL tests are green, which means Google can access the pages.
The sitemap is also valid and currently exposes the site URLs.

At this stage, the correct response is not to mass-request indexing.
Instead, this pass strengthens contextual internal links from important,
frequently visited pages to the highest-value commercial pages.

## New static crawl paths

### Homepage
Links directly to:
- `/products`
- `/wholesale`
- `/solutions/315-80r22-5-truck-tires`
- `/guides`

### Products catalogue
Links directly to:
- `/solutions/315-80r22-5-truck-tires`
- `/solutions/truck-tires-by-axle`
- `/wholesale`
- `/guides`

### Wholesale
Links directly to:
- `/products`
- `/solutions/bulk-container-truck-tire-orders`
- `/solutions/long-haul-regional-mixed-service`
- `/solutions/315-80r22-5-truck-tires`

All links:
- are normal Next.js links,
- are present in rendered page content,
- use localized `/fa`, `/en`, `/ar` paths,
- do not depend on JavaScript click handlers,
- are useful to human buyers as well as crawlers.

## What was deliberately NOT changed

- No fake sitemap freshness was added.
- No mass `lastModified: new Date()` values were added.
- No keyword stuffing.
- No hidden links.
- No change to canonical/noindex behavior.
- No automatic indexing API.
- No AI Agent changes.

## Search Console follow-up

Do not repeatedly press Request Indexing while quota is exhausted.

Recommended:
1. Keep sitemap submitted.
2. Let Google recrawl the stronger internal-link graph.
3. Recheck Page Indexing after several days.
4. Compare `Discovered - currently not indexed` count.
5. Use Request Indexing only for a small number of priority URLs when quota is available.
