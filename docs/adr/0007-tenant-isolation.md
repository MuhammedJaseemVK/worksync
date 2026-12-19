# ADR-0007: Tenant isolation

Status: Accepted baseline (reconstructed summary; see verification).

## Decision
Shared schema/database; explicit TenantContext userId/orgId/membershipId/role, tenant-scoped queries, composite FKs, authorization on every access.

## Consequences and boundaries
RLS production hardening candidate with transaction-local context and nonowner runtime; no ALS initially.
