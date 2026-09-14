# RAHVAR TIRE — Final Website Audit

## Audit scope

Final pass after:
- external developer PDF recommendations
- multilingual routing improvements
- SEO/commercial landing work
- wholesale conversion work
- security hardening
- GA4 conversion tracking
- Cookie Consent + Consent Mode v2
- duplicate-indexing protection
- internal-link crawl priority

## Final issues found and fixed

### 1. Possible duplicate GA4 page_view after Accept
The consent handler sent a page_view and then the analytics state effect could send the
same current-route page_view again.

Fixed:
- consent handler now only updates consent/state
- one page-view effect owns page_view sending

### 2. Privacy settings button overlapped the floating Contact button
Visible in production screenshots, especially bottom-left.

Fixed:
- Privacy settings now sits above the floating Contact control instead of on top of it.

### 3. Consent component could read localStorage during render
The old component called `getStoredConsent()` inside JSX rendering for the settings button.
That can produce server/client rendering differences.

Fixed:
- stored consent is read only after hydration
- UI renders from React state

### 4. No dedicated privacy information page
The site uses GA4, Consent Mode, lead attribution and commercial inquiry forms, but there
was no localized privacy-information route linked from the consent UI.

Added:
- `/fa/privacy`
- `/en/privacy`
- `/ar/privacy`
- canonical + hreflang metadata
- footer link
- cookie-banner link
- sitemap inclusion

The page describes only behaviors supported by the current code. It does not invent legal
entities, addresses, retention periods or compliance claims.

### 5. Footer contact data was still duplicated
Footer phone/WhatsApp/email values were hardcoded even though `SITE_CONFIG` already
centralizes these contacts.

Fixed:
- Footer now reads Saman, Salar and email data from `SITE_CONFIG`

## Current assessment

Technical SEO:
Strong foundation. Sitemap, localized alternates, commercial landing pages, canonical
strategy, preview-host noindex protection and crawl-priority internal links are in place.

Conversion:
Strong for a B2B quote-driven site. Wholesale page, RFQ basket, inquiry forms, contact
buttons, container calculator and lead attribution are connected.

Analytics:
GA4 and Google Consent Mode v2 are verified through Tag Assistant. Final audit removes a
possible duplicate page-view path.

Security:
Public inquiry/RFQ endpoint has bounded JSON parsing, field validation, origin checks,
honeypot and first-layer burst limiting. Distributed/WAF rate limiting remains the future
high-traffic upgrade.

Trust:
Dedicated privacy information is now present. Final custom domain remains the biggest
remaining trust/brand upgrade.

## Remaining future items (not defects)

1. Final custom domain
   - connect domain
   - update NEXT_PUBLIC_SITE_URL
   - verify canonical/sitemap
   - enable ENFORCE_CANONICAL_HOST=true
   - add final-domain Search Console property

2. Distributed rate limiting / WAF
   - only necessary as traffic/spam increases

3. Search Console indexing maturity
   - Google currently discovers pages and Live Test is green
   - allow crawling/indexing time instead of repeated manual indexing requests

4. AI Agents
   - intentionally paused by owner request
   - resume from Phase 7 when desired
