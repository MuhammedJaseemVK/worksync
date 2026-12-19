# ADR-0008: Authentication and sessions

Status: Accepted baseline (reconstructed summary; see verification).

## Decision
Short-lived access JWT in memory, opaque rotating refresh token in HttpOnly Secure SameSite cookie, hashed refresh, PostgreSQL session validation on protected requests.

## Consequences and boundaries
Same-origin proxy, CSRF protection for cookie endpoints, coordinated refresh, no org authority in JWT; exact lifetimes and hashing choice verify.
