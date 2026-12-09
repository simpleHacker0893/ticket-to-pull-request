# Add BranchProvider with none and postgres-template

**Labels:** `area/branching`, `size/M`, `type/feature`, `neon-memory`  
**Milestone:** v1.0 Branch per ticket  
**Depends on:** #15 (draft numbers; replaced with issue numbers when filed)  

## Why
Every ticket should prove its migrations on its own copy of the app's database, with or without Neon.

## What to build
- `BranchProvider` interface in `packages/memory/src/branch.ts`: `create(key)`, `delete(key)`, `list()`, each returning a connection string for the branch.
- `none` (default): returns the main connection string; `ttp` warns when a ticket changes migrations.
- `postgres-template`: `CREATE DATABASE ticket_<key> TEMPLATE <main>`; documents that no other connections may be open on the source.
- `ttp branch create|delete|list <KEY>`; the run records its branch.

## Acceptance criteria
- [ ] Tests prove both providers against the CI Postgres service.
- [ ] `npm run check` passes.

## Files likely touched
- `packages/memory/src/branch.ts`
- `packages/cli/`

## Out of scope
- Branching the agent memory database.
