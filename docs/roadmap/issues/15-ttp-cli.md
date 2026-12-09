# Add the ttp CLI with audit, import and export

**Labels:** `area/dx`, `size/M`, `type/feature`, `neon-memory`  
**Milestone:** v0.2 Durable state  
**Depends on:** #14 (draft numbers; replaced with issue numbers when filed)  

## Why
People and CI need to see and manage runs without an agent, move existing handoff folders into Postgres, and give reviewers the markdown in the pull request.

## What to build
- Add the workspace `packages/cli` with a `ttp` bin. Commands: `ttp db migrate`, `ttp runs list`, `ttp handoff show <KEY> [name]`, `ttp audit <KEY>` (prints run events in order: who, what, when).
- `ttp import [dir]` loads every `docs/handoffs/<KEY>/` folder into the Postgres store as one run per key, skipping keys already imported; `ttp export <KEY>` writes the latest version of each handoff back to `docs/handoffs/<KEY>/`. Import then export reproduces the files byte for byte.
- No logic in the CLI: every command calls `@starter/memory`.
- Errors print one line and exit 1; never print a connection string.

## Acceptance criteria
- [ ] Tests run each command against the file store and assert its output.
- [ ] `ttp audit` lists gate approvals and verdicts in order.
- [ ] A round-trip import and export test on a fixture folder passes, and importing twice does not duplicate runs.
- [ ] `npm run check` passes.

## Files likely touched
- `packages/cli/`
- `package.json`

## Out of scope
- Exporting run events.
