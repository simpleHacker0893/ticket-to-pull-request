# Scaffold packages/memory with a SQL migration runner

**Labels:** `area/memory`, `size/M`, `type/chore`, `neon-memory`  
**Milestone:** v0.2 Durable state  

## Why
Durable state needs one core library that owns the schema and migrations; the MCP server and CLI stay thin.

## What to build
- Add the workspace `packages/memory` (`@starter/memory`, TypeScript strict) and add `packages/*` to root `workspaces`.
- Use the `postgres` driver (postgres.js). Export `migrate(sql, dir)`: apply `migrations/NNNN_name.sql` files in order inside a transaction each, record them in `schema_migrations`, skip applied ones.
- Add `docker-compose.yml` with a `db` service using `pgvector/pgvector:pg17`, and a Postgres service with the same image in `.github/workflows/ci.yml`.
- Tests read `TEST_DATABASE_URL`; locally they are skipped with a printed reason when it is unset. Add the package's tests to `npm run check`.
- Write ADR `docs/adr/0003-postgres-driver-and-migrations.md` recording postgres.js and plain SQL migrations.

## Acceptance criteria
- [ ] Tests prove: migrations apply in order, re-running applies nothing, a failing migration rolls back and is not recorded.
- [ ] CI runs them against the Postgres service.
- [ ] `npm run check` passes.

## Files likely touched
- `packages/memory/`
- `package.json`
- `docker-compose.yml`
- `.github/workflows/ci.yml`
- `docs/adr/0003-postgres-driver-and-migrations.md`

## Out of scope
- Any table besides `schema_migrations` (that is #13).
