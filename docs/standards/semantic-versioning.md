# Semantic Versioning

Use `MAJOR.MINOR.PATCH` for libraries, SDKs, APIs, and reusable packages.

## Rules

- `MAJOR`: incompatible public contract changes.
- `MINOR`: backward-compatible functionality.
- `PATCH`: backward-compatible bug fixes.

## Examples

- `1.4.2` to `1.4.3`: bug fix.
- `1.4.2` to `1.5.0`: new compatible endpoint.
- `1.4.2` to `2.0.0`: removed field or changed behavior.

## Deprecation

- Announce removal date.
- Provide migration guide.
- Add telemetry to measure remaining usage.
- Keep compatibility until the agreed date unless there is a security emergency.
