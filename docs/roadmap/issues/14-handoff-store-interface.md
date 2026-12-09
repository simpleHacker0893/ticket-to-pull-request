# Add a HandoffStore interface with files and Postgres backends

**Labels:** `area/memory`, `size/M`, `type/feature`, `neon-memory`  
**Milestone:** v0.2 Durable state  
**Depends on:** #13 (draft numbers; replaced with issue numbers when filed)  

## Why
Files stay the zero-setup default for workshops; Postgres switches on when a database is configured.

## What to build
- Define `HandoffStore` in `packages/memory/src/store.ts` with the five operations from #13.
- `createFileStore(root)` writes `docs/handoffs/<KEY>/<name>.md` and appends events to `docs/handoffs/<KEY>/events.jsonl`.
- `createPostgresStore(sql)` wraps #13.
- `openStore()` returns the Postgres store when `DATABASE_URL` is set, otherwise the file store.
- One shared contract test suite runs against both backends.

## Acceptance criteria
- [ ] The contract suite passes for both backends.
- [ ] The file store writes exactly today's folder layout.
- [ ] `npm run check` passes.

## Files likely touched
- `packages/memory/src/store.ts`
- `packages/memory/src/files.ts`
- `packages/memory/test/contract.test.ts`

## Out of scope
- Changing the handoff file names.
