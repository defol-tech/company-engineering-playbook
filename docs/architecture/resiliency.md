# Resiliency

## Required Controls

- Timeouts on every network call.
- Retries only for safe, transient failures.
- Circuit breakers for unstable dependencies.
- Bulkheads for critical resource isolation.
- Graceful degradation for non-critical features.
- Idempotency for retried writes.

## Retry Example

```text
maxAttempts: 3
backoff: exponential with jitter
retryOn: 408, 429, 500, 502, 503, 504
doNotRetry: validation errors, authorization errors
```

## Production Checklist

- Dependency failure scenarios tested.
- Fallback behavior documented.
- Alerts distinguish dependency failures from application bugs.
