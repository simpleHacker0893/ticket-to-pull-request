# Add an agent message bus over LISTEN/NOTIFY

**Labels:** `area/messaging`, `size/M`, `type/feature`, `neon-memory`  
**Milestone:** v0.3 Memory and messages  
**Depends on:** #16 (draft numbers; replaced with issue numbers when filed)  

## Why
Roles need to ask each other questions and raise blockers mid-run, without polling files.

## What to build
- Migration: table `messages` (id, run_id, from_role, to_role or `*`, type in question/answer/blocker/status/gate_request, body, reply_to, created_at, acked_at).
- On insert, `NOTIFY ttp_messages` with only the message id; the table is the source of truth.
- MCP tools `send_message`, `inbox(role)` (messages not yet acknowledged) and `ack(id)`.
- `ttp watch <KEY>` streams a run's messages live using `LISTEN`.
- Write `docs/MESSAGING.md`.

## Acceptance criteria
- [ ] Tests prove: a message is delivered to `inbox`, `ack` removes it, a broadcast reaches every role, and a listener receives the id.
- [ ] `npm run check` passes.

## Files likely touched
- `packages/memory/`
- `packages/memory-mcp/`
- `packages/cli/`
- `docs/MESSAGING.md`

## Out of scope
- Slack notifications (Later).
