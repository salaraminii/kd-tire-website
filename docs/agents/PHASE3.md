# RAHVAR TIRE Agents — Phase 3

## Shared durable queue

Phase 3 replaces browser-only localStorage persistence with a GitHub Issues backed queue.

Each agent task is stored as a GitHub Issue whose title starts with:

`[RAHVAR AGENT]`

The issue body contains a human-readable summary and a machine-readable JSON block.

Advantages:
- shared across devices
- durable
- auditable
- visible in GitHub
- no extra database required
- integrates naturally with the later Developer Agent / pull-request workflow

## Required environment variables

Keep the existing:

`AGENT_ADMIN_TOKEN`

Add:

`GITHUB_AGENT_TOKEN`
`GITHUB_REPO_OWNER`
`GITHUB_REPO_NAME`

Recommended values for this project:

`GITHUB_REPO_OWNER=salaramini1993`
`GITHUB_REPO_NAME=kd-tire-website`

## GitHub token permissions

Create a fine-grained GitHub Personal Access Token restricted to this repository.

Repository permission required:

- Issues: Read and write
- Metadata: Read-only (automatically available)

Do NOT give the token:
- Administration
- Contents write
- Actions write
- Secrets write

Phase 3 does not need permission to modify code.

## Security

`GITHUB_AGENT_TOKEN` is server-only.

Never prefix it with `NEXT_PUBLIC_`.

The browser only sends `AGENT_ADMIN_TOKEN` to the protected API. The GitHub token never reaches the client.

## Admin workflow

Open:

`/fa/admin/agents`

1. Enter AGENT_ADMIN_TOKEN.
2. Click `Test GitHub`.
3. It should report the connected repository.
4. Click `New SEO Audit`.
5. A GitHub Issue is created.
6. Click `Run Audit`.
7. Status + audit result are saved back into that issue.
8. Reload from another device and click Refresh: the task remains available.

## Archive

Archive closes the backing GitHub Issue and removes the task from the active panel.

## Still blocked

Phase 3 still does not allow:
- push to main
- production deploy
- code modification
- price changes
- customer quote sending
- publishing product specifications
- unverified claims

## Next phase

Phase 4 for agents can add:
- Search Console data ingestion
- Research Agent runs
- scheduled monitoring
- Orchestrator-created proposals
- Developer Agent that can create a branch/PR after explicit approval
