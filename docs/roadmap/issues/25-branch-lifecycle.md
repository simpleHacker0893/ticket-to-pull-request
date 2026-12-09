# Clean up ticket branches and replay migrations after merge

**Labels:** `area/branching`, `size/M`, `type/feature`, `neon-memory`  
**Milestone:** v1.0 Branch per ticket  
**Depends on:** #23 (draft numbers; replaced with issue numbers when filed)  

## Why
Branches must not pile up, and merged migrations must reach the primary database.

## What to build
- `.github/workflows/ticket-branch.yml`: on `pull_request` closed, run `ttp branch delete` for the ticket key in the branch name; after merge, run `ttp db migrate` against the primary database.
- `ttp branch prune --older-than 7d` deletes branches with no open pull request.
- Update `.claude/skills/ship-ticket/SKILL.md` Phase 0 to create the branch at intake. Run `npm run sync:skills`.

## Acceptance criteria
- [ ] Tests prove `prune` selects only old branches without an open pull request.
- [ ] `npm run check` passes.

## Files likely touched
- `.github/workflows/ticket-branch.yml`
- `packages/cli/`
- `.claude/skills/ship-ticket/SKILL.md`

## Out of scope
- Data migration between branches.
