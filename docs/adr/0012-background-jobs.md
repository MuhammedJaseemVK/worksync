# ADR-0012: Background jobs

Status: Accepted baseline (reconstructed summary; see verification).

## Decision
BullMQ Redis workers and PostgreSQL transactional outbox; dedicated API/worker processes.

## Consequences and boundaries
Durable processing state, idempotent consumers, retry and recovery; exact retry schedules not recovered.
