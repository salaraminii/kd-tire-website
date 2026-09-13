# RAHVAR TIRE — Domain & Duplicate Indexing Guard

This implements the remaining domain/indexing item from the external website audit.

## What is protected now

The canonical production hostname is read from:

`NEXT_PUBLIC_SITE_URL`

Current fallback:

`https://kd-tire-website.vercel.app`

Any request served on another hostname (for example a random Vercel deployment URL)
receives:

`X-Robots-Tag: noindex, nofollow, noarchive`

This protects Preview/demo/deployment hosts from becoming competing indexed copies.

## Important SEO detail

Do NOT block alternate deployment URLs in robots.txt.

Search engines need to be able to crawl a duplicate URL to see the `noindex` header.
Blocking it in robots.txt can prevent them from seeing that instruction.

## Current production setup

For now keep:

`NEXT_PUBLIC_SITE_URL=https://kd-tire-website.vercel.app`

and either omit:

`ENFORCE_CANONICAL_HOST`

or set:

`ENFORCE_CANONICAL_HOST=false`

The main Vercel domain remains the canonical/indexable site.

Random Vercel deployment hosts remain crawlable but carry `noindex`.

## When the final custom domain is ready

Example only:

`https://rahvartire.com`

Do these steps in this order:

1. Add and verify the custom domain in Vercel.
2. Confirm HTTPS works.
3. Change Vercel:
   `NEXT_PUBLIC_SITE_URL=https://rahvartire.com`
4. Redeploy.
5. Confirm canonical tags, sitemap and robots use the final domain.
6. Add:
   `ENFORCE_CANONICAL_HOST=true`
7. Redeploy again.
8. Test:
   - `https://kd-tire-website.vercel.app/fa/...`
   - random Vercel deployment aliases
   - any known old/demo host
9. They should return a permanent 308 redirect to the same path on the final domain.
10. Add the final domain to Google Search Console.
11. Submit the final-domain sitemap.
12. Keep old host redirects active long term.

## Why redirect enforcement is OFF now

The current Vercel URL is still the live canonical site.
Turning canonical-host enforcement on before a final domain exists would add no benefit.

The switch is included now so the future migration is one environment-variable change,
not another code rewrite.

## Google Search Console cleanup

After the final-domain migration:

- inspect known old/demo URLs in Search Console,
- confirm Google sees the redirect,
- request indexing for a small number of important final-domain URLs,
- submit the new sitemap,
- allow Google to recrawl old URLs naturally.

Do not mass-request hundreds of URLs.

## Current public search spot-check

A public web search performed during this implementation did not surface indexed results
for the exact current Vercel domain queries used. Search-engine operator results are not
a complete index report, so Google Search Console remains the authoritative place to
confirm indexed/duplicate URLs.
