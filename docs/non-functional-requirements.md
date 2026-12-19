# Non-functional requirements
Recovered baseline; original numerical performance/availability targets not verified.
- Security: tenant isolation, server-side authorization, verified identity, secure credential handling, session revocation, input validation, XSS and CSV injection protection, private files, rate limits, no secrets in logs, fail closed where required.
- Consistency: PostgreSQL authoritative, atomic invariants, version checks, transactional audit/activity/event records, idempotent processing; Redis not sole authority for critical state.
- Reliability: online-first, bounded retries, reconnect/refetch, health checks, graceful degradation, no blind mutation retries, safe cleanup and reconciliation.
- Performance: server filtering/pagination, stable sorting, measured indexes and selective caching, avoid duplicate client state; exact targets pending verification.
- Accessibility: responsive layouts, keyboard-accessible alternatives to drag/drop, loading/empty/error states, accessible forms and dialogs.
- Maintainability: TypeScript, modular monolith, React composition/hooks, NestJS modules and dependency injection, shared contracts and tests; no premature microservices.
- Operations: Docker Compose development, CI/CD, integration and failure tests, restricted operational logs, backups separate from user exports. Exact deployment/backup targets deferred.
