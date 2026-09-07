# RAHVAR TIRE Agents — Phase 5

## Controlled Developer Agent

Phase 5 adds the first controlled execution path:

approved task
→ Developer Agent
→ GitHub branch
→ implementation manifest
→ Pull Request
→ GitHub Actions build
→ human review

### Important limitation

The Phase 5 Developer Agent does NOT rewrite production source code automatically.

It proves the secure branch/PR/CI workflow before autonomous code patches are enabled.

## Required GitHub token permissions

Update the existing fine-grained `GITHUB_AGENT_TOKEN`.

Repository access:
- ONLY `kd-tire-website`

Repository permissions:
- Metadata: Read-only
- Issues: Read and write
- Contents: Read and write
- Pull requests: Read and write

Do NOT grant:
- Administration
- Actions write
- Secrets
- Environments
- Webhooks

## How to test

1. Approve a LOW or MEDIUM task.
2. `Developer PR` appears.
3. Click it.
4. The task moves to `QA`.
5. Open the PR from the panel.
6. GitHub Actions runs `npm run build`.
7. Review manually.
8. Merge only if you explicitly want to.

No auto-merge or production deploy exists.
