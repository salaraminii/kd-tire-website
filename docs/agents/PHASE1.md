# Phase 1 — Agent Foundation

## What is live after this phase

The codebase now contains a safe agent contract: identities, permissions, restricted actions, task states, an orchestrator task planner, and a technical product-data validator.

The GitHub QA workflow runs the production build on pull requests and blocks obvious stale-brand or production-auto-deploy mistakes.

## What is deliberately NOT connected yet

- LLM/API provider
- Google Search Console API
- Analytics API
- GitHub write token
- Vercel deploy token
- Persistent task database
- Email sending by agents
- Automatic customer quotation

This is intentional. The next phase should connect one capability at a time.

## Recommended Phase 2

1. Persistent task queue (database or GitHub Issues).
2. Admin approval UI.
3. Orchestrator execution endpoint.
4. SEO Agent read-only Search Console connector.
5. Research Agent web-search capability.
6. Developer Agent branch/PR automation, still no direct `main` merge.

## Recommended first real task

`SEO-001`: Review Search Console indexing after the site has accumulated data and produce a task proposal only. Do not change pages automatically.
