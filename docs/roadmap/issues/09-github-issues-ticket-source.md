# Read tickets from GitHub Issues in ship-ticket

**Labels:** `area/integrations`, `size/M`, `type/feature`  
**Milestone:** v0.1.x Now  

## Why
Most open-source users track work in GitHub, and it lets this project run its own issues through the agent team.

## What to build
- In `.claude/skills/ship-ticket/SKILL.md` Phase 0, choose the ticket source from the key: `#123` or `owner/repo#123` reads the issue with `gh issue view <n> --json title,body,labels,comments`; a key like `ABC-123` uses Jira and falls back to `docs/tickets/<KEY>.md`.
- Use branch names `feature/GH-123-short-name` and handoff folder `docs/handoffs/GH-123/` for GitHub issues.
- Phase 5: for a GitHub issue, comment the pull request link with `gh issue comment` and add `Closes #123` to the pull request body.
- Update `.claude/agents/product-manager.md` step 1 to name GitHub Issues as a source.
- Document it in `docs/WORKFLOW.md`, then run `npm run sync:skills`. Follow the `writing-for-agents` skill for the prompt edits.

## Acceptance criteria
- [ ] The skill names all three sources and the key formats.
- [ ] A dry run on a real issue in this repo produced a brief (link it in the pull request).
- [ ] `npm run check` passes.

## Files likely touched
- `.claude/skills/ship-ticket/SKILL.md`
- `.claude/agents/product-manager.md`
- `docs/WORKFLOW.md`
- `.kiro/`

## Out of scope
- Linear (Later).
- Creating issues from the agents.
