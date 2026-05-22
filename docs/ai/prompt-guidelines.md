# Prompt Guidelines

## Good Prompt Structure

Include:

- Goal.
- Context and constraints.
- BRDD feature brief or acceptance scenarios.
- Relevant files or APIs.
- Expected output.
- Quality bar.
- Verification steps.

## Example

```text
Update the checkout API to require idempotency keys for POST /payments.
Keep the existing error response shape.
Add unit tests for missing, duplicate, and valid keys.
Do not change public field names.
After editing, run npm test and npm run lint.
```

## BRDD Prompt

```text
Use the BRDD scenarios below as the source of truth.
Implement only the listed behavior.
Map each scenario to the appropriate test level.
Preserve existing public contracts unless the scenario requires a versioned change.
Update observability for new failure modes.
Run the local verification commands and summarize results.
```

## Review Prompt

```text
Review this PR for correctness, security, race conditions, and missing tests.
Prioritize findings with file and line references.
```
