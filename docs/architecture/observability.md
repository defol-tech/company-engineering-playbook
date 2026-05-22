# Observability

## Signals

- Logs: structured events for debugging.
- Metrics: trends, SLOs, alerts.
- Traces: request flow across services.
- Events: business and audit facts.

## Required Fields

- `timestamp`
- `level`
- `service`
- `environment`
- `traceId`
- `spanId`
- `requestId`
- `tenantId` when safe
- `userId` only when policy allows

## Service Dashboard

- Request rate, error rate, latency percentiles.
- Saturation: CPU, memory, queues, connection pools.
- Dependency health.
- Business KPIs.
- SLO burn rate.
