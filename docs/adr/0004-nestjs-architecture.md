# ADR-0004: NestJS architecture

Status: Accepted baseline (reconstructed summary; see verification).

## Decision
Feature modules with thin controllers, DTOs, services, policies, selective repositories and mappers; DI and explicit module exports.

## Consequences and boundaries
Not strict Clean Architecture; simple queries may use Prisma directly; no generic repository or circular dependencies.
