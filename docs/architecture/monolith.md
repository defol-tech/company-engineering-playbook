# Monolith Architecture

## Goal

A monolith can be a strong default when the product domain is evolving and team boundaries are not yet stable.

## Modular Monolith Rules

- Organize by domain modules, not technical layers alone.
- Keep module APIs explicit.
- Prevent cross-module database access through conventions or tests.
- Use internal events for loose coupling where useful.

## Example

```text
src/modules/
  billing/
    api/
    application/
    domain/
    infrastructure/
  identity/
  orders/
```

## Extraction Signals

- A module has independent scaling needs.
- Ownership and release cadence diverge.
- Data lifecycle differs from the rest of the application.
