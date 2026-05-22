# Pull Request Guidelines

## PR Size

Keep pull requests focused. If a change mixes refactoring, behavior, and formatting, split it.

## Required Description

- What changed.
- Why it changed.
- How it was tested.
- Rollout and rollback plan for production changes.
- Screenshots or recordings for UI changes.

## Merge Readiness

- CI is green.
- Required reviews are approved.
- Feature flags are configured where needed.
- Migrations are backward compatible.
- Monitoring and alerts are ready.

## Anti-Patterns

- "Drive-by" unrelated refactors.
- Giant PRs that cannot be reviewed carefully.
- Merging with unresolved production risks.
