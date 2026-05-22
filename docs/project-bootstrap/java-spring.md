# Java Spring Boot Project Bootstrap

## 1. Recommended Folder Structure

```text
src/main/java/com/company/service/{api,application,domain,infrastructure,config,observability}
tests/
  unit/
  integration/
  e2e/
docs/
  adr/
```

Organize by domain capability first, then by technical boundary inside that capability.

## 2. Dependency Management

Maven or Gradle with locked plugin and dependency versions. Commit lockfiles. Renovate or Dependabot should open dependency updates with CI evidence.

## 3. Environment Strategy

Use `local`, `test`, `staging`, and `production`. Keep config environment-specific, but keep code and container images identical across environments.

## 4. Configuration Standards

Validate required configuration at startup. Do not default production secrets. Document every variable in `.env.example`.

## 5. Logging

Use structured JSON logs in non-local environments with `service`, `environment`, `traceId`, `requestId`, `level`, and safe domain identifiers.

## 6. Error Handling

Convert internal errors into stable API or UI error contracts. Preserve root causes in logs and traces. Never leak secrets or stack traces to clients.

## 7. Validation

Validate external input at boundaries and domain invariants in domain code.

```text
record CreateCustomerRequest(@NotBlank String name, @Email String email) {}
```

## 8. Security Practices

Enable dependency scanning, secret scanning, secure headers for web apps, input validation, output encoding, and least-privilege credentials.

## 9. Authentication

Prefer OIDC/OAuth2. Validate issuer, audience, expiration, signature, and token scopes. Mobile and browser clients must use platform-appropriate secure storage.

## 10. Authorization

Enforce authorization server-side for every protected action. Use policy names tied to domain actions, such as `orders.refund` or `customers.read`.

## 11. Testing Strategy

Add unit tests for domain rules, integration tests for persistence and external boundaries, contract tests for public contracts, and E2E tests for critical flows.

## 12. CI/CD

CI must install from lockfiles, lint, format-check, test, build, scan dependencies, and publish immutable artifacts. CD should promote the same artifact.

## 13. Containerization

Use multi-stage builds, non-root runtime users, small base images, health checks, and no secrets in image layers.

## 14. Linting

Use the ecosystem-standard linter and fail CI on warnings that represent correctness, security, or maintainability risks.

## 15. Formatting

Use an automatic formatter. Formatting-only changes should be isolated from behavior changes.

## 16. Performance Considerations

Define latency budgets for critical paths. Monitor P95 and P99 latency, memory, CPU, database queries, cache hit rate, and queue age where relevant.

## 17. Recommended Libraries

Spring Boot, Spring Web, Spring Validation, Spring Security, Spring Data, Flyway, Micrometer, OpenTelemetry, Testcontainers, JUnit 5.

## 18. Anti-Patterns

- Business logic in controllers or UI event handlers.
- Unbounded retries.
- Missing timeouts.
- Shared mutable global state.
- Logging sensitive data.
- Ignoring lockfiles.

## 19. Example Project Structure

```text
java-spring/
  README.md
  Dockerfile
  .env.example
  docs/adr/
  src/
  tests/
  .github/workflows/ci.yml
```

## 20. Production Checklist

- Health checks implemented.
- Logs, metrics, and traces configured.
- Error monitoring configured for UI or mobile.
- Secrets managed outside source control.
- Database migrations are backward compatible.
- Rollback or forward-fix path documented.
- Runbook linked from README.

## 21. AI Assistant Instructions

Ask AI assistants to follow local patterns, keep edits scoped, add tests, and report commands run. Do not allow AI tools to receive secrets or customer data.

## 22. Migration Strategy

Use expand-and-contract migrations: add compatible schema or API changes, deploy code that writes both when needed, backfill, migrate reads, then remove old fields later.

## 23. Scalability Considerations

Identify bottlenecks early: database indexes, connection pools, N+1 calls, cache strategy, queue consumers, and horizontal scaling constraints.

## 24. Observability

Instrument request rate, error rate, latency, saturation, dependency calls, business events, and SLO burn rate. Use OpenTelemetry-compatible tracing when possible.

## 25. Package Manager Recommendations

Use the package manager named in this guide for new projects unless the team has an approved exception. Commit lockfiles and configure automated updates.

## 26. Sample Commands

```bash
mvn test
mvn spring-boot:run
mvn -DskipTests package
```

## TODO

- TODO: Add organization-specific base image, artifact registry, CI reusable workflow, and deployment target.
