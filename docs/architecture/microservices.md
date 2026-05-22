# Microservices

## Use Microservices When

- Independent scaling, deployment, ownership, or data lifecycle is required.
- Domain boundaries are stable enough to support separate services.
- The organization can operate distributed systems responsibly.

## Rules

- Each service owns its data.
- Communicate through versioned APIs or events.
- Avoid distributed transactions; use sagas or compensating actions.
- Use service-to-service authentication and authorization.
- Define SLOs and dashboards per service.

## Anti-Patterns

- Splitting before domain boundaries are understood.
- Sharing databases across services.
- Creating synchronous call chains without timeouts and fallbacks.
