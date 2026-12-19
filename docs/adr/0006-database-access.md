# ADR-0006: Database access

Status: Accepted baseline (reconstructed summary; see verification).

## Decision
PostgreSQL + Prisma, reviewed committed migrations, parameterized SQL selectively, real PostgreSQL tests.

## Consequences and boundaries
Explicit select/mapping, constraints, indexes and transactions; no production db push/reset.
