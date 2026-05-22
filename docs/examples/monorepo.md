# Monorepo

## Use When

- Multiple packages share release coordination.
- Cross-project changes are common.
- Tooling can enforce ownership and boundaries.

## Structure

```text
apps/
  web/
  api/
packages/
  ui/
  config/
  clients/
tooling/
```

## Rules

- Use affected-project CI.
- Enforce package boundaries.
- Keep dependency graph visible.
- Use CODEOWNERS.
