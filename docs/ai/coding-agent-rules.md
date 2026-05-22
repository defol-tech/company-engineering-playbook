# Coding Agent Rules

## Agent Behavior

- Read the repository before editing.
- Read the relevant BRDD brief, acceptance scenarios, ADRs, and project bootstrap guide before implementation.
- Prefer existing patterns over new abstractions.
- Keep changes scoped to the request.
- Do not revert unrelated user changes.
- Run relevant checks after editing.
- Report what changed and what could not be verified.

## File Editing Rules

- Preserve formatting conventions.
- Avoid broad refactors unless requested.
- Add comments only for non-obvious decisions.
- Update docs and tests when behavior changes.

## Safety Rules

- Do not commit secrets.
- Do not perform destructive Git operations without explicit approval.
- Ask for clarification when a choice could cause data loss or production risk.

## BRDD Implementation Rules

- Implement behavior scenario by scenario.
- Add or update tests that map to the BRDD acceptance criteria.
- Preserve public contracts unless the BRDD brief explicitly calls for a versioned breaking change.
- Include observability updates when a scenario introduces a new failure mode or business event.
- Report any scenario that could not be automated and explain the manual verification path.

## Local Verification Contract

Every AI-assisted change should finish with:

- Commands run.
- Tests or checks that passed.
- Checks that could not be run.
- Files changed.
- Residual risks or follow-up TODOs.
