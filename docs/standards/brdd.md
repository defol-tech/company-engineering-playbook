# BRDD Standard

BRDD means Business Requirements Driven Development in this playbook. It is the default way to transform business intent into testable behavior, delivery scope, and production acceptance.

## Why BRDD

BRDD reduces ambiguity before implementation starts. A feature is ready for development when product, design, engineering, QA, data, security, and operations can agree on the expected behavior, acceptance examples, risks, and release approach.

## Required Artifacts

Every meaningful feature, workflow, integration, or platform capability must include:

- Business outcome.
- Users or systems affected.
- Scope and non-goals.
- Behavior scenarios.
- Acceptance criteria.
- Data and API contract changes.
- Security, privacy, and compliance considerations.
- Observability expectations.
- Rollout, migration, and rollback plan.
- Test strategy.

## BRDD Workflow

1. Discover the business problem and success metrics.
2. Describe behavior with concrete examples.
3. Identify edge cases, permissions, failure modes, and operational impact.
4. Convert scenarios into acceptance criteria and tests.
5. Implement the smallest production-safe change.
6. Verify behavior in CI, staging, and production telemetry.
7. Update documentation, ADRs, and runbooks when the behavior becomes a durable standard.

## Feature Brief Template

```markdown
# Feature: Short Name

## Business Outcome

As a [user or stakeholder], we need [capability] so that [measurable outcome].

## Success Metrics

- Primary metric:
- Guardrail metric:
- Operational metric:

## Scope

- In scope:
- Out of scope:

## Assumptions

- TODO:

## Dependencies

- Product:
- Design:
- Backend:
- Frontend:
- Mobile:
- Data:
- Security:
- Platform:

## Behavior Scenarios

Scenario: Successful happy path
Given [precondition]
When [action]
Then [expected result]
And [observable side effect]

Scenario: Permission denied
Given [actor without permission]
When [action]
Then [safe denial behavior]
And [audit event is emitted]

Scenario: Dependency failure
Given [external dependency is unavailable]
When [action]
Then [fallback or retry behavior]
And [user receives safe message]

## Acceptance Criteria

- [ ] Behavior scenarios are implemented.
- [ ] Unit, integration, contract, or E2E tests cover critical behavior.
- [ ] Logs, metrics, traces, dashboards, and alerts are updated.
- [ ] Security and privacy requirements are satisfied.
- [ ] Rollout and rollback plan is documented.
```

## Scenario Writing Rules

- Use real domain language.
- Prefer concrete examples over abstract statements.
- Include negative, permission, boundary, and failure scenarios.
- Include observable side effects such as events, emails, audit logs, metrics, or database state.
- Avoid implementation details unless they are part of the user-visible or operational contract.

## Example

```gherkin
Feature: Refund a paid order

Scenario: Support agent refunds a paid order within the refund window
  Given an order was paid 10 days ago
  And the support agent has the "orders.refund" permission
  When the support agent refunds the order
  Then the order status becomes "refunded"
  And a refund transaction is created
  And an "OrderRefunded" event is published
  And an audit log entry records the agent, order, and reason

Scenario: Support agent cannot refund an order outside the refund window
  Given an order was paid 45 days ago
  And the support agent has the "orders.refund" permission
  When the support agent refunds the order
  Then the refund is rejected with "refund_window_expired"
  And no refund transaction is created
```

## From BRDD to Tests

Map scenarios to the cheapest reliable test level:

- Domain rules: unit tests.
- Database constraints, transactions, queues, and external clients: integration tests.
- API and event compatibility: contract tests.
- Critical user journeys: E2E tests.
- Latency, throughput, or concurrency risks: performance tests.

## From BRDD to AI-Assisted Development

When using an AI assistant, provide the feature brief, relevant scenarios, impacted files, and verification commands.

```text
Implement the "refund_window_expired" scenario from the BRDD brief.
Follow the existing order domain patterns.
Add unit tests for the domain policy and an API test for the error response.
Do not change public API field names.
Run npm test and report what changed.
```

## Definition of Ready

A work item is ready for implementation when:

- Business outcome and non-goals are clear.
- At least one happy path and one failure scenario are documented.
- Security, privacy, authorization, and data implications are known.
- Test level is agreed for each important scenario.
- Rollout and rollback approach is understood.

## Definition of Done

A work item is done when:

- BRDD scenarios pass through automated tests or documented manual verification.
- Production telemetry can confirm behavior and detect failure.
- Documentation, runbooks, and ADRs are updated when needed.
- Any TODOs are tracked with owners and dates.

## Anti-Patterns

- Starting implementation from vague requirements.
- Treating BRDD as a ceremony with no tests or verification.
- Writing scenarios that only describe UI clicks instead of business behavior.
- Ignoring failure, authorization, migration, and observability scenarios.
