# Testing Strategy

## Pyramid

- Many unit tests for domain logic and pure transformations.
- Focused integration tests for database, queues, and external boundaries.
- Contract tests for service-to-service and producer-consumer compatibility.
- A small number of E2E tests for critical user journeys.
- Performance tests for latency, throughput, and capacity risk.

## Required CI Checks

- Lint.
- Format check.
- Type check or compile.
- Unit tests.
- Integration tests where dependencies can be provided reliably.
- Security and dependency scan.

## Test Quality

Good tests fail for real behavior regressions, not incidental implementation details.
