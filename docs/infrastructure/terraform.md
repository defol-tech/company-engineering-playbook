# Terraform

## Rules

- Use remote state with locking.
- Keep modules small and versioned.
- Separate environments by workspace, directory, or account strategy.
- Run `terraform fmt`, `validate`, and plan in CI.
- Require review for plans that change production resources.

## Structure

```text
infra/
  modules/
  envs/
    dev/
    staging/
    prod/
```

## State Safety

Never edit state manually unless approved through an incident or platform procedure.
