# ADR-0011: WebSockets

Status: Accepted baseline (reconstructed summary; see verification).

## Decision
Socket.IO, one authenticated connection per tab, authorized user/session/org/project/admin rooms, REST business operations.

## Consequences and boundaries
Committed events, dedup/version/gap handling, reconnect/refetch, no replay guarantee; Redis adapter later, revalidate revocation.
