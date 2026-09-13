# RAHVAR TIRE — Security Audit & Hardening

This pass addresses the security concerns raised in the external Rahvar analysis,
with focus on the public inquiry/RFQ attack surface.

## Findings

### SQL / NoSQL injection
The current inquiry endpoint does not write to a SQL or NoSQL database, so there is
no direct SQL/NoSQL query injection surface in this route at present.

If a database is added later:
- use parameterized queries / ORM bindings,
- never concatenate request values into raw queries,
- validate enums and numeric ranges before persistence.

### Reflected / stored XSS
The email-generation route already escaped customer-controlled text before inserting
it into HTML email templates. React also escapes normal JSX text values by default.

This pass keeps that protection and adds stricter server-side length/type/range checks
before values reach the email rendering stage.

No `dangerouslySetInnerHTML`, `eval`, or dynamic code execution is needed for the
inquiry flow.

## Added in this hardening pass

1. JSON-only API requirement.
2. 96 KB hard request body limit.
3. Explicit input length limits.
4. RFQ item count limit (50).
5. Numeric sanity/range validation.
6. Locale and inquiry-type allowlists.
7. Browser cross-origin submission checks.
8. Hidden honeypot field on both inquiry forms.
9. Best-effort IP burst rate limiting: 8 submissions / 10 minutes.
10. Generic 500 responses so internal implementation errors are not leaked.
11. `Cache-Control: no-store` on security/error responses.
12. Existing HTML escaping remains in place.

## Important production recommendation

The in-code rate limiter is intentionally only a first layer. Vercel/serverless
instances are distributed, so a module-memory Map cannot be a globally reliable
anti-abuse control.

Before paid advertising or high traffic, enable one of:
- Vercel Firewall / WAF rate limiting for `/api/inquiry`, or
- a distributed limiter such as Upstash Redis.

Suggested initial rule:
- route: `/api/inquiry`
- method: POST
- roughly 8–15 requests per 10 minutes per IP
- monitor first, then tune based on real buyers and office/NAT traffic.

## Recommended next security checks

- Add CAPTCHA / Turnstile only if spam becomes material. Do not add friction before needed.
- Review Vercel deployment/security headers.
- Review dependencies with `npm audit` after each dependency update.
- Keep `RESEND_API_KEY`, GitHub tokens, Google credentials and future API keys server-only.
- Never prefix secrets with `NEXT_PUBLIC_`.
