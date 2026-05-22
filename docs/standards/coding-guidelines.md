# Coding Guidelines

## Baseline

- Write code for the next maintainer, not only the compiler.
- Keep functions small enough to understand in one screen when practical.
- Push domain rules into explicit domain code rather than scattering them across controllers.
- Prefer immutable data and pure functions for transformations.
- Treat warnings from type checkers, linters, and security scanners as actionable.

## Error Handling

- Use typed or structured errors.
- Do not swallow exceptions without logging or recovery.
- Include safe context in errors, never secrets or PII.

## Configuration

- Read configuration from environment or approved config providers.
- Validate configuration at startup.
- Fail fast when required configuration is missing.

## Example

```ts
const port = Number(process.env.PORT);
if (!Number.isInteger(port) || port <= 0) {
  throw new Error("PORT must be a positive integer");
}
```

## Definition of Done

- Tests added or updated.
- Observability added for new failure modes.
- Security implications considered.
- Documentation updated when behavior or setup changes.
