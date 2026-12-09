# Scope agents with per-run keys and human-only gates

**Labels:** `area/security`, `size/M`, `type/feature`, `neon-memory`  
**Milestone:** v0.3 Memory and messages  
**Depends on:** #15, #16 (draft numbers; replaced with issue numbers when filed)  

## Why
A gate an agent can approve is not a gate. Each role should touch only what its job needs.

## What to build
- Migration: `agent_keys` (key hash, run_id, role, scopes, expires_at).
- `ttp keys issue --run <KEY>` prints one key per role; only hashes are stored; keys expire when the run finishes.
- The core checks scopes on every call: `handoff:read`, `handoff:write` (own handoff names only), `memory:recall`, `memory:write`, `message:send`, `message:read` (own inbox), `run:manage` (orchestrator).
- `gate:approve` is never issued to an agent; `ttp gate approve <KEY> <gate>` records the approval as a person.
- Migration creating a Postgres role for the MCP server with data access but no DDL. Keys are off for the file store.

## Acceptance criteria
- [ ] Tests prove: the product manager cannot write `02-design`, no agent key can approve a gate, expired keys are refused.
- [ ] `npm run check` passes.

## Files likely touched
- `packages/memory/`
- `packages/memory-mcp/`
- `packages/cli/`
- `SECURITY.md`

## Out of scope
- An identity provider or user accounts.
