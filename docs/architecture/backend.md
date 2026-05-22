# Backend Architecture

## Goals

Backends should expose stable contracts, protect data integrity, handle failure gracefully, and be observable in production.

## Recommended Layers

```text
src/
  api/              # controllers, routes, DTOs
  application/      # use cases and orchestration
  domain/           # entities, policies, value objects
  infrastructure/   # database, queues, HTTP clients
  config/           # typed configuration
  observability/    # logging, metrics, tracing
```

## Practices

- Validate input at the boundary.
- Enforce authorization in application or policy layers, not only in controllers.
- Use transactions for consistency boundaries.
- Prefer idempotency keys for externally retried writes.
- Expose readiness and liveness endpoints.

## Production Checklist

- Database migrations are backward compatible.
- Timeouts and retries are configured for every outbound call.
- Structured logs include correlation IDs.
- Metrics cover request rate, latency, errors, saturation, and business outcomes.
