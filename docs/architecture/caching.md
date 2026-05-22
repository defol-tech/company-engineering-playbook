# Caching

## Cache Only With an Invalidation Strategy

Caches improve latency and reduce load, but stale data can break user trust and business rules.

## Patterns

- Cache-aside for read-heavy data.
- Write-through when consistency is important.
- Request coalescing to avoid cache stampedes.
- CDN caching for public static and cacheable API content.

## Rules

- Set TTLs explicitly.
- Include cache keys in logs for debugging.
- Avoid caching authorization-sensitive data without tenant and permission dimensions.
- Monitor hit rate, eviction, latency, and stale reads.

## Example Key

```text
customer-profile:v2:tenant:{tenantId}:customer:{customerId}
```
