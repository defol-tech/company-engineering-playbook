# Distributed Systems

## Realities

Networks fail, retries duplicate work, clocks drift, messages arrive late, and partial failure is normal.

## Design Rules

- Use explicit timeouts and deadlines.
- Make write operations idempotent where clients or queues can retry.
- Use correlation IDs across service boundaries.
- Prefer eventual consistency when strong consistency is not required.
- Avoid synchronous chains on critical paths.
- Design reconciliation jobs for missed events or failed workflows.

## Data Consistency Patterns

- Transactional outbox.
- Saga with compensating actions.
- Change data capture.
- Periodic reconciliation.
