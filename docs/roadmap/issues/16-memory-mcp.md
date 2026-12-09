# Add the memory MCP server with run and handoff tools

**Labels:** `area/memory`, `size/M`, `type/feature`, `neon-memory`  
**Milestone:** v0.2 Durable state  
**Depends on:** #14 (draft numbers; replaced with issue numbers when filed)  

## Why
Agents that cannot run shell commands, such as the product manager, need to save and read handoffs.

## What to build
- Add the workspace `packages/memory-mcp` using `@modelcontextprotocol/sdk` over stdio.
- Tools: `start_run`, `write_handoff`, `read_handoffs`, `record_event`, `finish_run`, each a thin call into `openStore()`.
- Register the server in `.mcp.json` and `.kiro/settings/mcp.json`.

## Acceptance criteria
- [ ] Tests call each tool handler in-process against the file store.
- [ ] The server starts and lists five tools (`npx @modelcontextprotocol/inspector` output in the pull request).
- [ ] `npm run check` passes.

## Files likely touched
- `packages/memory-mcp/`
- `.mcp.json`
- `.kiro/settings/mcp.json`

## Out of scope
- Recall and messaging tools (v0.3).
