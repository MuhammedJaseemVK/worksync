# Development Setup

## 1. Development Architecture

WorkSync uses a hybrid local development environment within a pnpm monorepo.

- React frontend, NestJS API and future background worker run directly on the host machine with hot reload.
- PostgreSQL, Redis and Mailpit run through Docker Compose.
- MinIO and optional ClamAV will be introduced when required.
- Docker named volumes provide persistent storage but are not substitutes for backups.
- Host applications connect to infrastructure through localhost.
- Containerized applications communicate through Docker service DNS.

## 2. Local Port Configuration

| Service | Host Port | Container Port | Status |
|---|---:|---:|---|
| React (Vite) | 5173 | — | Implemented |
| NestJS API | 3000 | — | Implemented |
| PostgreSQL | 5433 | 5432 | Implemented and verified |
| Redis | 6380 | 6379 | Planned |
| Mailpit SMTP | 1025 | 1025 | Planned |
| Mailpit UI | 8025 | 8025 | Planned |
| MinIO API | 9000 | 9000 | Planned |
| MinIO Console | 9001 | 9001 | Planned |

Infrastructure ports must be bound to the loopback interface (`127.0.0.1`) during local development.

### Port Conflict Resolution

Native PostgreSQL and Redis installations remain available on the development machine.

- Native PostgreSQL: 5432
- Native Redis: 6379
- WorkSync PostgreSQL: 5433
- WorkSync Redis: 6380

Alternative host ports prevent conflicts without modifying existing native services or other projects.

## 3. Docker Compose

### Directory Structure

```text
infrastructure/
├── compose.yaml
├── .env.example
└── .env
```

- Compose project name: `worksync`
- Compose configuration and environment templates are version controlled.
- Local environment files containing credentials are excluded from Git.
- Docker commands may require `sudo`, depending on host permissions.

### PostgreSQL

| Property | Configuration |
|---|---|
| Image | postgres:17-bookworm |
| Verified version | 17.12 |
| Compose service | postgres |
| Container | worksync-postgres-1 |
| Host address | 127.0.0.1 |
| Host port | 5433 |
| Container port | 5432 |
| Database | worksync |
| Development user | worksync |
| Named volume | worksync_postgres_data |
| Data directory | /var/lib/postgresql/data |
| Health check | pg_isready |

The initial development user has superuser privileges. Production database roles must follow the principle of least privilege.

Database schema changes will be managed through Prisma migrations.

### PostgreSQL Verification

- Container startup verified.
- Container health verified.
- Internal database connectivity verified.
- Host connectivity through port 5433 verified.
- Database persistence across container recreation verified.
- Temporary verification tables removed.
- Existing native database services remain unchanged.

### Redis

Redis will be added to the existing Compose configuration during Phase 7.7.

Detailed image selection, persistence configuration, authentication and health checks will be documented during implementation.

## 4. Infrastructure Lifecycle

Execute the following commands from the `infrastructure/` directory.

```bash
# Validate configuration
sudo docker compose config --quiet

# Start infrastructure
sudo docker compose up -d

# Check service status
sudo docker compose ps

# View logs
sudo docker compose logs

# Stop services
sudo docker compose stop

# Remove containers while retaining named volumes
sudo docker compose down
```

Avoid `docker compose down -v` unless intentional deletion of project data is required.

Global Docker cleanup commands must be used carefully because the development machine contains infrastructure belonging to other projects.

## 5. Environment Configuration

- Track `.env.example` files.
- Exclude actual credentials and local `.env` files from Git.
- Validate application environment variables at startup.
- Treat all `VITE_` environment variables as publicly accessible.
- Use compatible dependency versions and a frozen pnpm lockfile in CI.
- Do not use production credentials in development or testing.

## 6. Frontend Development Proxy

Vite provides a development proxy for backend communication.

- `/api` — REST API requests.
- `/socket.io` — Real-time communication.

The API proxy is configured during frontend setup. Socket.IO proxy configuration will be introduced when real-time functionality is implemented.

## 7. Testing Infrastructure — Planned

- Separate disposable `compose.test.yaml` configuration.
- Isolated test databases and infrastructure.
- Real PostgreSQL integration testing.
- Controlled migrations and test fixtures.
- No shared production credentials or production data.

## 8. Production Infrastructure — Planned

- Multi-stage Docker builds.
- Non-root application containers.
- Same-origin routing through Nginx.
- Background worker without a public port.
- Application health and readiness checks.
- Graceful shutdown.
- Controlled database migrations.
- Appropriate database roles and secret management.

## 9. Implementation Status

| Component | Status |
|---|---|
| pnpm monorepo | Completed |
| React frontend foundation | Completed |
| NestJS backend foundation | Completed |
| Docker prerequisites | Completed |
| PostgreSQL infrastructure | Implemented and verified |
| Redis infrastructure | Pending |
| Prisma integration | Pending |
| Mailpit infrastructure | Pending |
| Isolated testing infrastructure | Pending |
| Production Docker configuration | Pending |

## 10. Architecture Notes

The original development architecture remains unchanged.

Exact Docker image versions, service configuration and infrastructure settings are selected incrementally during implementation and documented here.

The original Docker design details were not fully recovered. Unresolved implementation decisions must be reviewed before introducing additional infrastructure.

### Redis

- Image: redis:7.4-alpine
- Compose service: redis
- Host address: 127.0.0.1
- Host port: 6380
- Container port: 6379
- Named volume: worksync_redis_data
- Data directory: /data
- Persistence: AOF enabled
- Eviction policy: noeviction
- Authentication: password required
- Health check: authenticated redis-cli PING

Native Redis remains available on port 6379.

Redis supports caching, atomic rate limiting and BullMQ
background jobs. PostgreSQL remains authoritative.

Cache TTLs, production memory limits, ACLs and potential
separation of cache and queue instances will be
evaluated during implementation.