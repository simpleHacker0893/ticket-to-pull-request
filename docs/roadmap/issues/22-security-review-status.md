# Post the security verdict as a pull request status

**Labels:** `area/security`, `size/S`, `type/feature`, `neon-memory`  
**Milestone:** v0.3 Memory and messages  
**Depends on:** #15 (draft numbers; replaced with issue numbers when filed)  

## Why
Today a BLOCKED verdict is advice. As a status check, branch protection can enforce it.

## What to build
- `ttp status post <KEY>` reads the latest security verdict event and sets a `security-review` commit status on the pull request head with `gh api` (success for PASS, failure for BLOCKED, neutral when no review ran).
- Call it from Phase 4 of `.claude/skills/ship-ticket/SKILL.md`.
- Document in `SECURITY.md` how to require the status in a ruleset.

## Acceptance criteria
- [ ] Tests with a stubbed `gh` prove the right state is sent for each verdict.
- [ ] `npm run check` passes.

## Files likely touched
- `packages/cli/`
- `.claude/skills/ship-ticket/SKILL.md`
- `SECURITY.md`

## Out of scope
- Running the security agent in CI.
