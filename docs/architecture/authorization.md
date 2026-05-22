# Authorization

## Model

Choose the simplest model that satisfies product and compliance needs:

- RBAC for role-based access.
- ABAC for attribute and context-based decisions.
- ReBAC for relationship-based systems.

## Rules

- Authorize on the server for every protected operation.
- Keep permissions close to domain actions.
- Deny by default.
- Test cross-tenant and privilege escalation scenarios.
- Emit audit logs for sensitive actions.

## Example Policy

```text
user can refund order when:
  user.tenantId == order.tenantId
  and user has permission "orders.refund"
  and order.status == "paid"
```
