# ADR-0013: File storage

Status: Accepted baseline (reconstructed summary; see verification).

## Decision
Private S3-compatible storage, MinIO local, AWS S3 candidate production; PostgreSQL metadata; backend-mediated upload/download.

## Consequences and boundaries
Atomic quota reservation, validate before availability, scan before production, unique keys, no reusable presigned download URLs; ongoing stream revocation unresolved.
