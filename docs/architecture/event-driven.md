# Event-Driven Architecture

## Event Types

- Domain events: meaningful business facts, such as `OrderPaid`.
- Integration events: external contracts for other systems.
- Commands: requests for work, such as `SendReceiptEmail`.

## Event Rules

- Events are immutable facts.
- Include schema version, event ID, timestamp, producer, and correlation ID.
- Make consumers idempotent.
- Use dead-letter queues with alerting.
- Keep event contracts backward compatible.

## Example

```json
{
  "eventId": "evt_123",
  "type": "OrderPaid",
  "version": 1,
  "occurredAt": "2026-05-22T10:00:00Z",
  "correlationId": "req_456",
  "data": { "orderId": "ord_789", "amount": 12900, "currency": "USD" }
}
```
