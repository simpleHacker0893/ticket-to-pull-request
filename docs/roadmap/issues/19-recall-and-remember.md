# Index handoffs and add recall and remember tools

**Labels:** `area/memory`, `size/M`, `type/feature`, `neon-memory`  
**Milestone:** v0.3 Memory and messages  
**Depends on:** #16, #18 (draft numbers; replaced with issue numbers when filed)  

## Why
The second ticket should be faster than the first: agents look up how similar problems were decided.

## What to build
- When a handoff is written, split it by heading and store each chunk as a memory linked to the handoff.
- MCP tools: `recall(query, k=5)` returns text, type, ticket key and source; `remember(type, text, source)`; `supersede(old_id, new_id)`.
- Update `.claude/agents/product-manager.md` and `solution-architect.md` to call `recall` at the start of every ticket.
- Follow the `writing-for-agents` skill. Run `npm run sync:skills`.

## Acceptance criteria
- [ ] Tests prove a decision written in one run is recalled in a later run for a related query.
- [ ] `npm run check` passes.

## Files likely touched
- `packages/memory/src/`
- `packages/memory-mcp/src/`
- `.claude/agents/product-manager.md`
- `.claude/agents/solution-architect.md`

## Out of scope
- Sharing memories across repos.
