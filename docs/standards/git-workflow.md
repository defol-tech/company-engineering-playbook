# Git Workflow

## Default Flow

1. Create a branch from the latest `main`.
2. Commit small, reviewable changes using conventional commits.
3. Open a pull request early when feedback is useful.
4. Keep the branch current with `main`.
5. Merge only after CI passes and required reviews are complete.

## Commands

```bash
git switch main
git pull --ff-only
git switch -c feature/add-refund-policy
git status
git add .
git commit -m "feat(payments): add refund policy validation"
git push -u origin feature/add-refund-policy
```

## Rules

- Do not force-push shared branches without coordination.
- Do not commit secrets, generated dependencies, or local machine config.
- Prefer squash merge for small feature branches unless release history requires individual commits.
