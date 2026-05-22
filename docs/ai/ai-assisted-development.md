# AI-Assisted Development

## Purpose

AI tools can accelerate implementation, tests, documentation, and review, but engineers remain accountable for correctness, security, and maintainability.

## Approved Uses

- Generate boilerplate and tests.
- Explore implementation alternatives.
- Explain unfamiliar code.
- Draft documentation and migration notes.
- Review code for likely bugs and missing tests.

## Required Human Checks

- Run tests and linters.
- Review generated code line by line.
- Verify licensing and dependency choices.
- Validate security-sensitive logic manually.
- Confirm behavior against product requirements.

## Anti-Patterns

- Pasting secrets, customer data, or confidential source into unapproved tools.
- Accepting code that is not understood by the author.
- Using generated tests that only assert implementation details.
