# ADR-0002: Modular monolith

Status: Accepted baseline (reconstructed summary; see verification).

## Decision
React Vite SPA, NestJS REST and Socket.IO, PostgreSQL authoritative, Redis, private S3, separate worker process in same application codebase.

## Consequences and boundaries
Microservices deferred; transaction plus durable event before async dispatch.
