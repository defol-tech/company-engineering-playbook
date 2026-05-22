# Naming Conventions

## General Rules

- Use names that reveal domain intent, not implementation trivia.
- Avoid abbreviations unless they are standard in the domain.
- Name booleans as predicates: `isActive`, `hasPermission`, `canRetry`.
- Name collections as plural nouns: `orders`, `activeUsers`.
- Name functions with verbs: `calculateInvoiceTotal`, `publishOrderCreated`.

## Repository Names

Use lowercase kebab-case:

```text
payments-api
customer-web
identity-mobile
fraud-model-service
```

## Branch Names

```text
feature/checkout-discounts
fix/payment-timeout
chore/upgrade-node-22
docs/api-versioning
```

## API Fields

Prefer stable, descriptive names and avoid leaking database terminology.

```json
{
  "customerId": "cus_123",
  "createdAt": "2026-05-22T10:00:00Z",
  "status": "active"
}
```

## Anti-Patterns

- `data`, `info`, `obj`, `manager`, `helper` without a domain qualifier.
- Renaming public API fields without versioning or migration.
