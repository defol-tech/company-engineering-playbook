# REST Guidelines

## Resource Design

- Use nouns for resources: `/customers/{customerId}/orders`.
- Use HTTP methods consistently.
- Return stable JSON shapes.
- Use pagination for collections.
- Use idempotency keys for retried writes.

## Status Codes

- `200`: successful read or update.
- `201`: created.
- `202`: accepted for async processing.
- `400`: invalid request.
- `401`: unauthenticated.
- `403`: unauthorized.
- `404`: not found.
- `409`: conflict.
- `422`: semantically invalid input.
- `429`: rate limited.

## Error Shape

```json
{
  "error": {
    "code": "customer_not_found",
    "message": "Customer was not found.",
    "requestId": "req_123"
  }
}
```
