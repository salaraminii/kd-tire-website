# RAHVAR TIRE Agents — Phase 2

## What is live in Phase 2

Phase 2 adds a usable admin workflow without giving agents production-write access.

### Admin page

Open:

`/fa/admin/agents`

The page is intentionally not linked from public navigation and is marked `noindex,nofollow`.

### Persistent task queue

The task queue is persisted in browser `localStorage`.

This is suitable for Phase 2 because it requires no database and works on the current Vercel deployment.

Limitations:
- It is persistent only in the same browser/profile.
- It is not yet shared between Saman/Salar/devices.
- A database-backed queue belongs in Phase 3.

### Admin token

Set this secret in Vercel and `.env.local`:

`AGENT_ADMIN_TOKEN=<long-random-secret>`

The UI asks you to enter this value. It is stored only in `sessionStorage`.

The API compares it server-side using a timing-safe check.

### First executable agent: SEO Audit Agent

The SEO agent is read-only.

It:
1. Reads `/sitemap.xml`.
2. Audits up to 15 same-origin URLs.
3. Checks:
   - HTTP status
   - title
   - meta description
   - canonical
   - robots noindex
   - hreflang count
   - H1 count
4. Returns findings to the task queue.
5. Does not edit files or deploy anything.

### Approval behavior

- Low-risk read-only SEO audit can be run directly.
- Medium-risk proposal tasks are created as `waiting_approval`.
- Approve/Reject decisions are recorded in each task's audit log.
- Restricted actions remain blocked.

### Still blocked in Phase 2

- push to main
- production deploy
- product-spec publication
- price changes
- customer quote sending
- page deletion
- unverified claims

## Next phase

Phase 3 should add:
- shared durable database queue
- user/admin authentication
- shared audit history
- Search Console connector
- research-agent execution
- developer-agent branch/PR execution under approval
