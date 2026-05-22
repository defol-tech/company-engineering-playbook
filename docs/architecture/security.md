# Security Architecture

## Baseline

- Use least privilege.
- Encrypt data in transit and at rest.
- Store secrets in approved secret managers.
- Validate and sanitize input at trust boundaries.
- Log security-relevant events without exposing secrets or sensitive data.

## Threat Modeling

Run threat modeling for:

- Public APIs.
- Payment, identity, authentication, or authorization flows.
- Systems processing sensitive personal data.
- New third-party integrations.

## Checklist

- Authentication and authorization tested.
- Dependency vulnerabilities reviewed.
- Rate limits and abuse controls defined.
- Audit events emitted for sensitive actions.
