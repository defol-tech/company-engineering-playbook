# API Versioning

## Compatibility First

Prefer additive changes:

- Add optional request fields.
- Add response fields that clients can ignore.
- Add new endpoints.
- Add new enum values only when clients are tolerant.

## Breaking Changes

A breaking change requires:

- New major version or explicit migration path.
- Deprecation announcement.
- Usage telemetry.
- Client migration guide.
- Removal date approved by service owner.

## REST Recommendation

Use path major versions for public APIs:

```text
/v1/customers
/v2/customers
```
