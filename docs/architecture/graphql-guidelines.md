# GraphQL Guidelines

## Use GraphQL When

- Clients need flexible querying across related resources.
- Schema governance and performance controls are in place.

## Rules

- Keep schema names domain-oriented.
- Avoid exposing persistence models directly.
- Enforce query depth and complexity limits.
- Use persisted queries for public or high-traffic clients.
- Avoid N+1 queries with batching and dataloaders.

## Example

```graphql
type Customer {
  id: ID!
  name: String!
  orders(first: Int!, after: String): OrderConnection!
}
```
