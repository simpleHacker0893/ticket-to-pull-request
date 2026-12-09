# Use the memory tools in ship-ticket and document them

**Labels:** `area/agents`, `size/M`, `type/feature`, `neon-memory`  
**Milestone:** v0.2 Durable state  
**Depends on:** #15, #16 (draft numbers; replaced with issue numbers when filed)  

## Why
The workflow should record runs and handoffs through the store, so Postgres users get history while file users see no change.

## What to build
- Update `.claude/skills/ship-ticket/SKILL.md` and the agents that write handoffs to call `start_run`, `write_handoff`, `record_event` (gate approvals, verdicts, check results) and `finish_run`, falling back to writing files when the server is not connected.
- Add skills that wrap the CLI: `run-report`, `export-handoffs` (runs `ttp export` before the pull request) and `memory-doctor` (checks connection and migrations).
- Write `docs/MEMORY.md`: set up, the files and Postgres backends, Neon by default, any Postgres with pgvector, and `ttp import`/`export`.
- Follow the `writing-for-agents` skill. Run `npm run sync:skills`.

## Acceptance criteria
- [ ] A DEMO-1 run with the file store produces the same handoff files as today.
- [ ] A DEMO-1 run with Postgres records the run, handoffs and events (`ttp audit DEMO-1` output in the pull request).
- [ ] `npm run check` passes.

## Files likely touched
- `.claude/skills/`
- `.claude/agents/`
- `docs/MEMORY.md`
- `.kiro/`

## Out of scope
- Recall at the start of a ticket (that is #19).
