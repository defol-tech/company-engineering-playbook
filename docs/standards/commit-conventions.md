# Commit Conventions

Use Conventional Commits.

## Format

```text
<type>(optional-scope): <description>
```

## Types

- `feat`: user-visible feature.
- `fix`: bug fix.
- `docs`: documentation only.
- `refactor`: behavior-preserving code change.
- `test`: tests only.
- `chore`: maintenance.
- `build`: build system or dependencies.
- `ci`: CI/CD changes.
- `perf`: performance improvement.

## Examples

```text
feat(checkout): support coupon expiration
fix(api): return 404 for missing customer
chore(deps): upgrade spring boot to 3.4.2
```

## Breaking Changes

```text
feat(api)!: remove legacy v1 customer endpoint

BREAKING CHANGE: clients must migrate to /v2/customers before 2026-09-01.
```
