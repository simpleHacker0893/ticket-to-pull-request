# Add the Neon branch provider

**Labels:** `area/branching`, `size/M`, `type/feature`, `neon-memory`  
**Milestone:** v1.0 Branch per ticket  
**Depends on:** #23 (draft numbers; replaced with issue numbers when filed)  

## Why
Neon branches are instant copy-on-write clones, the best fit for a branch per ticket.

## What to build
- `neon` provider using the Neon API: create `ticket/<KEY>` from the primary branch, return its connection string, delete it, list branches.
- The API key comes from `NEON_API_KEY` in the environment; it is never logged or written to a handoff.
- Write `docs/BRANCHING.md`: providers, Neon as the recommended path (planned), and the plain Postgres fallback.

## Acceptance criteria
- [ ] Tests against a stubbed Neon API prove create, delete and list, and that the key never appears in output.
- [ ] `npm run check` passes.

## Files likely touched
- `packages/memory/src/branch-neon.ts`
- `docs/BRANCHING.md`

## Out of scope
- Neon projects or billing setup.
