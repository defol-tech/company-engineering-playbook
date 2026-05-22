# Clean Code

## What Clean Means Here

Clean code is understandable, testable, easy to change, and honest about trade-offs.

## Practices

- Use domain names.
- Separate orchestration from business rules.
- Keep side effects near boundaries: controllers, gateways, repositories, queues.
- Make invalid states difficult to represent.
- Replace comments with clearer code when possible; keep comments for why, constraints, and non-obvious decisions.

## Refactoring Triggers

- A function needs more than one reason to change.
- Tests require excessive mocking.
- A change must be repeated in multiple unrelated places.
- A module hides network, database, or time dependencies.

## Example

```ts
// Prefer this
const canRefund = order.isPaid() && order.isWithinRefundWindow(now);

// Avoid this
const canRefund = order.status === "PAID" && Date.now() - order.paidAt < 2592000000;
```
