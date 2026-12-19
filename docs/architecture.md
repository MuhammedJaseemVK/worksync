# Architecture baseline — Phase 3

Approved 2026-12-12. See ADR register and verification.

```mermaid
flowchart TD
 Browser --> Nginx
 Nginx --> Web[React static assets]
 Nginx --> API[NestJS REST and Socket.IO]
 API --> PG[(PostgreSQL)]
 API --> Redis[(Redis)]
 API --> S3[Private object storage]
 Worker --> PG
 Worker --> Redis
 Worker --> S3
 Worker --> Email
```

## 3.1 — Modular monolith
React Vite SPA, NestJS REST and Socket.IO, PostgreSQL authoritative, Redis, private S3, separate worker process in same application codebase.

Microservices deferred; transaction plus durable event before async dispatch.

## 3.2 — Monorepo
pnpm workspaces: apps/web, apps/api, packages/contracts, infrastructure, docs, .github. Independent builds; shared public contracts only.

No Nx/Turbo or shared UI package initially; root lockfile and scripts.

## 3.3 — NestJS architecture
Feature modules with thin controllers, DTOs, services, policies, selective repositories and mappers; DI and explicit module exports.

Not strict Clean Architecture; simple queries may use Prisma directly; no generic repository or circular dependencies.

## 3.4 — React architecture
Feature-based selective FSD: app, pages, features, shared; public feature interfaces and downward dependencies.

No mandatory entities/widgets layers; justified cross-feature public imports; composition and hooks first.

## 3.5 — Database access
PostgreSQL + Prisma, reviewed committed migrations, parameterized SQL selectively, real PostgreSQL tests.

Explicit select/mapping, constraints, indexes and transactions; no production db push/reset.

## 3.6 — Tenant isolation
Shared schema/database; explicit TenantContext userId/orgId/membershipId/role, tenant-scoped queries, composite FKs, authorization on every access.

RLS production hardening candidate with transaction-local context and nonowner runtime; no ALS initially.

## 3.7 — Authentication and sessions
Short-lived access JWT in memory, opaque rotating refresh token in HttpOnly Secure SameSite cookie, hashed refresh, PostgreSQL session validation on protected requests.

Same-origin proxy, CSRF protection for cookie endpoints, coordinated refresh, no org authority in JWT; exact lifetimes and hashing choice verify.

## 3.8 — Authorization
Hybrid RBAC, ABAC and resource relationships; guards, centralized policies, field checks, backend capabilities.

Deny by default; UI permissions are not security; inaccessible resources 404, visible forbidden 403.

## 3.9 — Redis
Selective cache-aside, tenant-aware keys, postcommit invalidation, bounded TTL, atomic distributed rate limits.

No initial permission/session/task detail/audit/download URL cache; safe DB fallback for cache, fail closed critical limits. TTLs and numeric limits provisional.

## 3.10 — WebSockets
Socket.IO, one authenticated connection per tab, authorized user/session/org/project/admin rooms, REST business operations.

Committed events, dedup/version/gap handling, reconnect/refetch, no replay guarantee; Redis adapter later, revalidate revocation.

## 3.11 — Background jobs
BullMQ Redis workers and PostgreSQL transactional outbox; dedicated API/worker processes.

Durable processing state, idempotent consumers, retry and recovery; exact retry schedules not recovered.

## 3.12 — File storage
Private S3-compatible storage, MinIO local, AWS S3 candidate production; PostgreSQL metadata; backend-mediated upload/download.

Atomic quota reservation, validate before availability, scan before production, unique keys, no reusable presigned download URLs; ongoing stream revocation unresolved.

## 3.13 — REST contracts
/api/v1, plural kebab-case resources, explicit tenant routes, action endpoints; data/meta envelope, 204 empty, binary/CSV exceptions.

RFC9457 problem+json, DTO whitelist/forbid/transform, explicit mapping, Axios, OpenAPI, request IDs, idempotency and OCC.

## 3.14 — UI architecture
Tailwind, shadcn/ui owned components, Radix, Figma tokens, Storybook, React Hook Form + Zod.

Responsive and WCAG 2.2 AA target; introduce supporting libraries as needed; measured performance.

## 3.15 — Testing
Risk-based layered tests: Jest, Supertest, Vitest, RTL, MSW, Playwright, real isolated infrastructure.

Selective TDD; critical authorization/concurrency tests mandatory; coverage targets provisional.

## 3.16 — Docker and environments
Hybrid local development: host apps hot reload, Docker Compose infrastructure; isolated disposable test environment; production multi-stage images.

Exact original environment decision text not recovered; details in development setup are proposed where not corroborated.

## 3.17 — Observability
Progressive Pino structured logs, correlation IDs, Prometheus, Grafana, Sentry, selective OpenTelemetry.

No secrets/private content in logs; exact alert thresholds and original detailed rules not recovered.

## 3.18 — CI/CD and deployment
GitHub Actions, GHCR, Docker Compose, Linux VPS, Nginx, automated staging and approved production release.

Immutable digests, controlled migrations, rollback only if schema compatible; single server not HA; provider and sizing deferred.

## 3.19 — Architecture baseline freeze
Option B explicitly approved: freeze core stack, boundaries and standards; defer implementation details; significant changes supersede ADRs.

No new scope or premature package/version/provider decisions; seven incremental releases.
