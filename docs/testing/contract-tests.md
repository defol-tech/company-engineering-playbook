# Contract Tests

## Purpose

Contract tests prevent producer and consumer changes from silently breaking integrations.

## Rules

- Define contracts for APIs, events, and SDKs.
- Verify producers against published contracts.
- Verify consumers against provider behavior or generated stubs.
- Version contracts and deprecate fields intentionally.

## Example Contract Concern

A producer may add optional response fields, but must not remove or change required fields without a new version.
