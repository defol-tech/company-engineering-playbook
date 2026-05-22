# AI Code Review

## Review Focus

- Logic bugs.
- Race conditions.
- Security and authorization gaps.
- Missing or weak tests.
- Backward compatibility.
- Observability and operational risks.

## Prompt

```text
Act as a senior code reviewer.
Find concrete bugs and risks first.
Include file and line references.
Do not summarize the code unless it helps explain a finding.
```

## Human Follow-Up

AI review is advisory. A human reviewer must decide which findings are valid and whether the PR is mergeable.
