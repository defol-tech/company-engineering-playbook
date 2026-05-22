# Integration Tests

## Scope

Verify behavior across real boundaries such as database, cache, queue, filesystem, and HTTP clients.

## Rules

- Prefer disposable containers or managed test environments.
- Reset state between tests.
- Verify migrations against realistic schemas.
- Keep external third-party calls stubbed unless running a dedicated certification suite.

## Checklist

- Database constraints tested.
- Transaction behavior tested.
- Retry and timeout behavior tested.
