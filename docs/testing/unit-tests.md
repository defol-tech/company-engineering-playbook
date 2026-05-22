# Unit Tests

## Scope

Test pure domain logic, validation, policies, and transformations without network or database dependencies.

## Rules

- Use descriptive test names.
- Cover edge cases and error paths.
- Avoid over-mocking internals.
- Keep tests deterministic.

## Example

```ts
it("rejects refunds after the refund window expires", () => {
  const order = paidOrder({ paidAt: daysAgo(45) });
  expect(canRefund(order, now())).toBe(false);
});
```
