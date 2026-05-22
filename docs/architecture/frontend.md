# Frontend Architecture

## Goals

Frontends should be accessible, fast, testable, consistent, and resilient to partial backend failures.

## Recommended Structure

```text
src/
  app/              # routing and app shell
  features/         # feature modules
  components/       # reusable UI
  design-system/    # tokens and primitives
  services/         # API clients
  state/            # shared state
  tests/            # test helpers
```

## Practices

- Keep server state in a query/cache library rather than global UI state.
- Validate API responses at boundaries for critical flows.
- Use semantic HTML and accessible controls.
- Budget JavaScript size and monitor Core Web Vitals.
- Handle loading, empty, error, and permission states.

## Production Checklist

- Accessibility checks pass.
- Bundle analysis reviewed.
- Error monitoring configured.
- Critical flows covered by E2E tests.
