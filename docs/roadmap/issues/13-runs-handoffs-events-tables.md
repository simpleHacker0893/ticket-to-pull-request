# Store runs, handoffs and run events in Postgres

**Labels:** `area/memory`, `size/M`, `type/feature`, `neon-memory`  
**Milestone:** v0.2 Durable state  
**Depends on:** #12 (draft numbers; replaced with issue numbers when filed)  

## Why
Runs, versioned handoffs and an append-only event log are the base for recall, messaging and the audit trail.

## What to build
- Migration `0001_init.sql`: `runs` (id, ticket_key text, branch, status, tool, started_at, finished_at), `handoffs` (id, run_id, name, role, body, version, created_at; unique run_id+name+version), `run_events` (id, run_id, at, role, type, payload jsonb).
- Functions in `packages/memory/src/postgres.ts`: `startRun`, `writeHandoff` (adds the next version), `readHandoffs` (latest version of each), `recordEvent`, `finishRun`.
- Append-only: handoffs and events are never updated or deleted; only a run's `status` and `finished_at` change.
- `writeHandoff` refuses text that matches a secret pattern (private key blocks, `AKIA…` keys, `postgres://user:password@`), returning an error that names the pattern but not the value.

## Acceptance criteria
- [ ] Tests prove: versions increment, `readHandoffs` returns latest versions, events are ordered, a secret is refused.
- [ ] `npm run check` passes.

## Files likely touched
- `packages/memory/migrations/0001_init.sql`
- `packages/memory/src/postgres.ts`
- `packages/memory/test/`

## Out of scope
- Memories and embeddings (that is #18).
