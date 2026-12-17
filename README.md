# RAHVAR TIRE – B2B website for wholesale truck tires

**Live site:** [kd-tire-website.vercel.app](https://kd-tire-website.vercel.app)

![RAHVAR TIRE home page](docs/screenshot.jpg)

RAHVAR TIRE supplies truck tires to distributors, transport companies and
fleets. This repository contains the full B2B website: product catalogue,
quote requests, buyer guides, a container calculator and an admin area
with AI agents for SEO and site maintenance.

## Features

- Three languages: English, Persian and Arabic (`next-intl`), with
  right-to-left layout for Persian and Arabic.
- Product catalogue: tire models, sizes, load index and ply rating. Filter
  by axle (steer, drive, trailer) and by application.
- Compare page for tire models.
- **Container calculator**: plan a 40HQ container order by quantity,
  weight and volume (CBM).
- Quote request form. Resend sends the email.
- Buyer guides and landing pages for important commercial sizes
  (for example 315/80R22.5).
- SEO: sitemap, robots rules, hreflang, `llms.txt` and an AI manifest.
- Cookie consent (Google Consent Mode v2) before Google Analytics loads.
- **Admin area with AI agents** (`src/agents/`):
  - SEO audit and research audit agents,
  - Google Search Console client,
  - a developer agent that plans small code patches and opens pull
    requests on GitHub,
  - a policy layer: each agent has fixed permissions, and restricted
    actions need a human to approve them.
- GitHub Actions run the production build on each pull request (QA gate).

## Tech stack

| Part | Tool |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Languages | next-intl (en, fa, ar) |
| Email | Resend |
| Analytics | Google Analytics 4 with Consent Mode v2 |
| SEO data | Google Search Console API |
| CI | GitHub Actions |
| Hosting | Vercel |

## Project structure

```
src/app/[locale]/  pages (products, compare, container-calculator, guides, quote ...)
src/app/api/       quote form and agent API routes
src/agents/        AI agents, policy, task queue and validators
src/data/          tire catalogue, guides and landing page data
src/messages/      texts in en.json, fa.json, ar.json
docs/              audits, SEO, analytics and agent phase notes
```

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build
```

The quote form and the agents need environment variables (Resend key,
admin token, Google service account). Keep them in `.env.local` or in the
Vercel project settings. Do not commit them.

## About this project

I designed and built this site for RAHVAR TIRE. I used AI coding
assistants (Claude, ChatGPT) to write much of the code. I wrote the
specifications, tested each change and deployed the site.

Author: [Salar Amini](https://www.linkedin.com/in/salar-amini/)
