# Branching Strategy

## Default

Use trunk-based development with short-lived branches.

## Branch Types

- `main`: always releasable.
- `feature/*`: short-lived feature work.
- `fix/*`: bug fixes.
- `release/*`: optional stabilization branch for coordinated releases.
- `hotfix/*`: emergency production fixes.

## Feature Flags

Use feature flags for incomplete or risky behavior that must merge before it is fully released.

## Release Branches

Create release branches only when product, compliance, or mobile store constraints require them.

## Rules

- Protect `main`.
- Require CI and review before merge.
- Delete merged branches.
- Backport hotfixes through pull requests.
