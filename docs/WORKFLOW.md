# Workflow: from ticket to pull request


Two ways to ship the practice ticket, [DEMO-1](tickets/DEMO-1.md). Do the solo path first: it
teaches the loop. Then run the same ticket with the team to see what delegation adds.

The second practice ticket is [DEMO-2: Store tasks in Postgres](tickets/DEMO-2.md).

## Path A — Solo, with the workflow skills

Skill names are from the Matt Pocock pack. Type `/` to find them; plugin skills can appear with the
plugin name as a prefix.

| Step | You type | What happens | You check |
| --- | --- | --- | --- |
| 1. Read | "Read DEMO-1" (or the Jira key) | Ticket loads through MCP or from `docs/tickets/` | It found the right ticket |
| 2. Align | `/grill-with-docs` | Claude interviews you until the design has no open branches | Your answers, not its guesses |
| 3. Specify | `/to-spec` | The conversation becomes a spec on the tracker | Acceptance criteria are testable |
| 4. Slice | `/to-tickets` | Thin vertical slices with blocking links | Each slice is shippable alone |
| 5. Build | `/implement` | Red-green-refactor through `/tdd`, then `/code-review` | You saw a test fail first |
| 6. See it | "Verify the UI" | `verify-ui` drives a real browser with `playwright-cli` | Screenshots match the criteria |
| 7. Polish | `/impeccable critique` | Design review of the changed screen | Fix "must" items only |
| 8. Ship | "Open a PR and update the ticket" | PR with evidence; Jira moves to In Review | The PR body is accurate |

For a bug instead of a feature, replace steps 2–5 with `/diagnosing-bugs`.

## Path B — With the team of agents

```bash
git checkout -b sandbox && claude --agent scrum-master
```

```
Ship DEMO-1
```

1. Approve or correct `01-brief.md` when the orchestrator stops.
2. Watch design run in parallel, then build run in parallel.
3. Read `06-review.md`, then the pull request.

Full explanation: [TEAM-AGENTS](TEAM-AGENTS.md).

## Which path when

| Situation | Use |
| --- | --- |
| Small change you understand well | Path A, or just ask directly |
| Unclear requirement | Path A step 2 first, always |
| Ticket that crosses web, API and infrastructure | Path B |
| Production incident | Neither: `/diagnosing-bugs`, a human driving |

## Cheat sheet

| I want to… | Do this |
| --- | --- |
| Stop Claude repeating a mistake | Add one line to `CLAUDE.md` |
| Give guidance for one folder only | New file in `.claude/rules/` with `paths:` |
| Save a procedure I keep pasting | New folder in `.claude/skills/` with a `SKILL.md` |
| Keep a big search out of my context | "Use a subagent to…" |
| Guarantee something always or never happens | A hook in `.claude/settings.json` |
| Use Jira, Miro, Slack, Figma or AWS | `/mcp`, sign in, then name the ticket, board or frame |
| Draw a diagram | Ask for Mermaid; it goes in a `.md` file |
| See what is eating context | `/context` |
| See what is loaded | `/agents`, `/plugin`, `/mcp`, `/memory` |
| Share any of the above with the team | Commit it and open a pull request |
