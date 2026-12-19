# ADR-0019: CI/CD and deployment

Status: Accepted baseline (reconstructed summary; see verification).

## Decision
GitHub Actions, GHCR, Docker Compose, Linux VPS, Nginx, automated staging and approved production release.

## Consequences and boundaries
Immutable digests, controlled migrations, rollback only if schema compatible; single server not HA; provider and sizing deferred.
