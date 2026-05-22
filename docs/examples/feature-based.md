# Feature-Based Organization

## Goal

Group code by product capability so changes are easier to locate and review.

## Example

```text
src/features/checkout/
  api/
  components/
  hooks/
  services/
  tests/
```

## Rules

- Keep feature internals private unless intentionally exported.
- Move shared code only after real reuse appears.
- Avoid a dumping ground called `common`.
