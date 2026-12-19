# ADR-0003: Monorepo

Status: Accepted baseline (reconstructed summary; see verification).

## Decision
pnpm workspaces: apps/web, apps/api, packages/contracts, infrastructure, docs, .github. Independent builds; shared public contracts only.

## Consequences and boundaries
No Nx/Turbo or shared UI package initially; root lockfile and scripts.
