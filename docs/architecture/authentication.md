# Authentication

## Standards

- Prefer OIDC/OAuth2 with short-lived access tokens.
- Use refresh token rotation where applicable.
- Require MFA for administrative access.
- Store passwords only with modern adaptive hashing when first-party passwords are unavoidable.
- Never log tokens, passwords, or session secrets.

## Token Claims

Validate issuer, audience, expiration, signature, and required scopes.

## Session Security

- Secure, HttpOnly, SameSite cookies for browser sessions.
- Device binding or risk checks for sensitive flows where appropriate.
- Explicit logout and session revocation.
