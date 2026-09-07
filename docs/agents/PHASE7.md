# RAHVAR TIRE Agents — Phase 7

## AI Patch Planner

Phase 7 removes the need to manually type exact `find` / `replace` patches for normal approved tasks.

Workflow:

completed intelligence task
→ Orchestrator proposal
→ Human task approval
→ AI Patch Planner
→ visible patch proposal
→ SECOND human patch approval
→ Phase 6 safety engine
→ branch
→ real source edit
→ Pull Request
→ GitHub Actions build
→ Vercel Preview
→ human review
→ optional manual merge

## Important: two separate approvals

Approval 1:
- approves the task / objective

Approval 2:
- approves the exact AI-generated source patch

The patch cannot execute without both.

## AI model

The planner uses the OpenAI Responses API.

Required server-only variable:

`OPENAI_API_KEY`

Optional config:

`AI_PATCH_MODEL=gpt-5.6-terra`

The default is `gpt-5.6-terra`.

## What source can the AI see?

The planner fetches a small candidate set from GitHub.

Allowed:
- `src/app/[locale]/`
- `src/components/`
- `src/config/`

Blocked:
- `.env`
- secrets / credentials
- `.github/`
- package files
- `next.config*`
- `vercel.json`
- `src/data/`
- `src/agents/`
- `src/app/api/`

The AI is never given blocked files.

## Proposal limits

The AI prompt is limited to:
- max 2 proposed files
- max 3 operations

Before a proposal is accepted by the server:
- Phase 6 patch policy validates it
- every path is rechecked
- exact `find` text must exist in the supplied source
- exact `find` text must occur exactly once

Execution later revalidates the patch again against the current repository source.

## No automatic execution

The AI only proposes.

The admin panel shows:
- reasoning
- risk notes
- exact source path
- exact text to find
- exact replacement

The human must click:

`Approve AI Plan`

Only then does:

`Execute Approved AI Patch`

become available.

## Still blocked

- high / critical tasks
- direct main push
- auto merge
- production deploy
- secret/env changes
- agent self-modification
- API route changes
- GitHub workflow changes
- package changes
- product data changes
- invented product specs / certifications / prices / stock / lead times

## Recommended model

For a balance of coding quality and cost:

`AI_PATCH_MODEL=gpt-5.6-terra`

You can later change this config without changing the architecture.
