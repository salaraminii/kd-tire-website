# RAHVAR TIRE Agents — Phase 4

Phase 4 adds read-only Search Console performance, public-URL research, and orchestrator-generated proposals.

## Search Console setup
Required env vars:
- GOOGLE_SERVICE_ACCOUNT_EMAIL
- GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY
- GSC_PROPERTY_URL=https://kd-tire-website.vercel.app/

Create a Google Cloud service account, enable the Search Console API, then add the service-account email as a user in Search Console: Settings -> Users and permissions.

Vercel types:
- GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY = Secret
- GOOGLE_SERVICE_ACCOUNT_EMAIL = Config
- GSC_PROPERTY_URL = Config

The agent is read-only and reads query/page clicks, impressions, CTR and average position.

## Research Agent
Paste up to five public HTTP/HTTPS URLs in the admin panel. It reads HTTP status, title, meta description, first H1 and approximate visible word count.

## Orchestrator
After SEO/GSC/Research tasks complete, click Generate Proposals. Medium-risk proposals are written to the shared GitHub queue and remain waiting for human approval.

## Still blocked
No code edits, deploys, price changes, product-spec publication, customer quote sending, or unverified claims.
