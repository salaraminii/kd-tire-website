# RAHVAR TIRE - Website Audit Implementation

This pack implements the useful remaining recommendations from the external website audit without reopening areas that are already solved in the current site.

## Already strong / already implemented before this pack

The audit correctly identified several strengths that are already present:

- Next.js App Router + React + Tailwind architecture
- Three-language structure: Persian, English, Arabic
- B2B product catalogue and product naming under `/products`
- RFQ basket and container calculator
- clean multilingual canonical URLs and hreflang
- clean sitemap with canonical/static URLs only
- filtered catalogue URLs are `noindex` and canonicalized to the clean catalogue URL
- `/wholesale` exists as a commercial landing page
- product, brand, guide and solution SEO landing pages
- Product/Breadcrumb/Organization/WebSite structured data
- hero image uses `next/image` and is marked as the LCP priority image
- Quote, Compare and Agent Admin are intentionally non-indexable

## Implemented in this pack

### 1. Smart multilingual fallback routing

Added `src/proxy.ts` for Next.js 16.

Behavior:

- `/` redirects to the remembered or browser-preferred language
- `/products` -> `/{locale}/products`
- `/wholesale` -> `/{locale}/wholesale`
- other unprefixed page paths preserve their path instead of falling into a locale 404
- language choice is remembered in the `NEXT_LOCALE` cookie
- static assets, API routes, sitemap, robots, llms and AI manifest are excluded

This directly addresses the audit's concern about root/fallback multilingual routing.

### 2. Better LCP resource prioritization

- The hero remains the single high-priority visual and now explicitly uses `fetchPriority="high"`.
- Removed `priority` from the small header logo so it does not compete with the real LCP hero image.

### 3. Stronger B2B wholesale landing page

The `/wholesale` landing page now adds:

- buyer-segment qualification
- RFQ information checklist
- direct catalogue CTA
- direct embedded inquiry form on the same high-intent page
- improved English/Persian/Arabic commercial copy
- stronger wholesale metadata

This addresses the audit's recommendation to build a dedicated high-intent wholesale lead page rather than relying only on a generic contact path.

### 4. Lead attribution / conversion readiness

Added first-touch lead attribution:

- `utm_source`
- `utm_medium`
- `utm_campaign`
- `utm_term`
- `utm_content`
- `gclid`
- initial referrer
- landing page
- submit page

The data is stored only for the browser session and is sent with RFQ/inquiry submissions.

The inquiry email now contains a `Lead Attribution` section when tracking data exists.

Successful inquiries also emit a standard `generate_lead` event when Google Analytics / Google Tag Manager is connected (`gtag` or `dataLayer`). This means GA/GTM can be added later without rewriting the forms.

### 5. RFQ lead tracking

Both flows now carry attribution:

- single-product/general inquiry
- multi-product RFQ basket

### 6. Brand cleanup in inquiry email system

Removed remaining `KD Tire` branding from the inquiry backend and email templates. Emails now use `RAHVAR TIRE` consistently.

### 7. Centralized contact details

The public Contact page now reads Saman and Salar's phone/WhatsApp details from `SITE_CONFIG` instead of duplicating hard-coded values.

This reduces the risk of future inconsistent contact information.

## Audit points that should NOT be reimplemented

### Query parameter SEO

The report warns about faceted catalogue URLs. The current site already has the safer implementation:

- filtered product URLs are shareable for users
- filtered pages are `noindex`
- canonical points to the clean `/products` URL
- parameter URLs are not generated in the sitemap

Do not add robots.txt `Disallow` rules for these URLs because crawlers need to be able to see the `noindex` directive.

### XSS / injection

The current public catalogue does not query a SQL database from filter parameters. The inquiry backend also HTML-escapes submitted values before inserting them into email HTML.

Continue validating any future database/filter input server-side if a database is introduced.

## Manual/external item still required

The audit mentions legacy/demo URLs being indexed. Code in the current site cannot remove an unknown historical deployment from Google.

When the final custom domain is ready:

1. make the final domain canonical in `NEXT_PUBLIC_SITE_URL`
2. redirect every controllable old domain/alias to the final domain with permanent redirects
3. remove or password-protect obsolete demo deployments
4. use Google Search Console removal only for obsolete URLs that cannot be redirected immediately
5. resubmit the clean sitemap on the final domain

Do not create duplicate production copies of the site on multiple indexable domains.
