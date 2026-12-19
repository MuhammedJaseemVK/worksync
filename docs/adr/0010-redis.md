# ADR-0010: Redis

Status: Accepted baseline (reconstructed summary; see verification).

## Decision
Selective cache-aside, tenant-aware keys, postcommit invalidation, bounded TTL, atomic distributed rate limits.

## Consequences and boundaries
No initial permission/session/task detail/audit/download URL cache; safe DB fallback for cache, fail closed critical limits. TTLs and numeric limits provisional.
