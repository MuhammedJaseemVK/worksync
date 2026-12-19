# ADR-0014: REST contracts

Status: Accepted baseline (reconstructed summary; see verification).

## Decision
/api/v1, plural kebab-case resources, explicit tenant routes, action endpoints; data/meta envelope, 204 empty, binary/CSV exceptions.

## Consequences and boundaries
RFC9457 problem+json, DTO whitelist/forbid/transform, explicit mapping, Axios, OpenAPI, request IDs, idempotency and OCC.
