# Generate AGENTS.md from CLAUDE.md and the rules

**Labels:** `area/agents`, `size/S`, `type/feature`, `good first issue`  
**Milestone:** v0.1.x Now  
**Depends on:** #01 (draft numbers; replaced with issue numbers when filed)  

## Why
Codex, GitHub Copilot's coding agent, Cursor and others read `AGENTS.md`. Generating it reaches those tools with no hand-kept copy.

## What to build
- Add `scripts/agents-md.mjs` exporting `buildAgentsMd(claudeMd, rules)`, where `rules` is an array of `{ file, body }`. It returns: the generated-file banner used in `scripts/sync-skills.mjs`, then `claudeMd`, then `## Rules`, then each rule body (front matter removed) under `### <file name without .md>`, in file-name order.
- Call it from `scripts/sync-skills.mjs` and write the result to `AGENTS.md` at the repo root.
- Run `npm run sync:skills` and commit the generated `AGENTS.md`.
- Add `AGENTS.md` to the "How the factory is layered" table in `README.md` as generated, do not edit.

## Acceptance criteria
- [ ] `scripts/agents-md.test.mjs` proves: the banner comes first, front matter is stripped, rules appear in file-name order.
- [ ] `AGENTS.md` exists and matches what `npm run sync:skills` produces.
- [ ] `npm run check` passes.

## Files likely touched
- `scripts/agents-md.mjs`
- `scripts/agents-md.test.mjs`
- `scripts/sync-skills.mjs`
- `AGENTS.md`
- `README.md`

## Out of scope
- Cursor rules (Later).
- Translating skills or agents for other tools.
