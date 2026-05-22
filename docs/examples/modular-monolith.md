# Modular Monolith

## Structure

```text
src/modules/
  orders/
    api/
    application/
    domain/
    infrastructure/
  billing/
  identity/
```

## Boundary Rules

- Modules communicate through explicit interfaces or events.
- One module does not query another module's tables directly.
- Shared kernel must stay small and stable.
- Module ownership is documented.
