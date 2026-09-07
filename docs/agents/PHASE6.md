# RAHVAR TIRE Agents — Phase 6

## Constrained source-code patches

Phase 6 adds real source-code editing, but only through a strict exact-match patch engine.

Workflow:

approved low/medium task
→ Safe Code Patch
→ exact file/path validation
→ exact text match
→ branch
→ source change
→ pull request
→ GitHub Actions build
→ human diff review
→ optional human merge

## Allowlist

Allowed prefixes:
- `src/app/[locale]/`
- `src/components/`
- `src/config/`

Allowed extensions:
- `.ts`
- `.tsx`
- `.css`

## Protected / blocked

The Phase 6 patch engine blocks:
- `.env`
- secrets / credentials
- `.github/`
- `package.json`
- `package-lock.json`
- `next.config*`
- `vercel.json`
- `src/data/`
- `src/agents/`
- `src/app/api/`
- high/critical risk tasks

## Limits

Per patch:
- max 3 files
- max 5 exact-match operations
- max 18,000 changed characters
- each find string must match exactly once

## Why exact-match replacement?

It is deterministic and reviewable.
The agent cannot freely rewrite arbitrary repository content.

## Important

This Phase 6 engine does NOT yet call an external LLM to invent code patches automatically.
The patch plan is explicit and human-visible.

A later phase can add an AI patch planner, but its proposed patch must still pass this exact same policy engine before a PR can be created.

## Still impossible

- direct push to main
- auto-merge
- production deploy
- env/secrets modification
- GitHub workflow modification
- API route modification
- product-data modification
- high/critical automatic execution
