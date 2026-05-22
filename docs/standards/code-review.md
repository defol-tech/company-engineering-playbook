# Code Review

## Review Goals

- Correctness.
- Maintainability.
- Security and privacy.
- Test coverage.
- Operational behavior.
- Consistency with architecture and standards.

## Reviewer Checklist

- Does the change solve the stated problem?
- Are edge cases and failure modes handled?
- Are tests meaningful and located at the right level?
- Are logs, metrics, traces, and alerts updated when behavior changes?
- Are migrations backward compatible?
- Are secrets, PII, and authorization rules handled safely?

## Author Checklist

- Keep PRs small and coherent.
- Explain context, risk, rollout, and test evidence.
- Respond to comments with either a change or a clear rationale.

## Comment Style

Use prefixes when useful:

- `blocker`: must change before merge.
- `suggestion`: recommended improvement.
- `question`: clarify intent or trade-off.
- `nit`: minor cleanup.
