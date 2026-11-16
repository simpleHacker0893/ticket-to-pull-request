# The team as agents: a step-by-step guide

This guide shows how to mirror a real product team in Claude Code: one orchestrator and a set of
specialised subagents, one per role. Every file it mentions already exists in this repo, so you can
read the real thing alongside each step.

## The story

Our team has twelve roles. Each owns a different kind of decision, and good work moves between them
as written handoffs, not hallway conversations. The agent team copies that shape exactly.

| Person on the team | Agent | Owns | Writes | Main tools |
| --- | --- | --- | --- | --- |
| Managing director | **You, the human** | Approval of the brief and anything touching production, money or security | Decisions | — |
| Scrum master | `scrum-master` (orchestrator) | Sequence, delegation, status | Nothing; cannot edit files | Subagents, Jira |
| Principal product manager, team lead | `product-manager` | Why, scope, acceptance criteria | `01-brief.md` | Jira, Miro |
| Architect | `solution-architect` | Module boundaries, API contract, ADRs | `02-design.md` | Mermaid |
| UI/UX designer | `ui-ux-designer` | Flows, states, copy, accessibility | `03-ux.md` | Figma |
| AWS solutions architect | `aws-solutions-architect` | Cloud design, IAM, cost | `04-infra.md` | AWS MCP, Mermaid |
| Data engineer | `data-engineer` | Data model, migrations, contracts | `05-data.md` | Mermaid ERD |
| Senior engineer (build lead) | `senior-engineer` | Slicing the build, the hardest slice, integration | `build-plan.md`, `build-integration.md` | `api-endpoint` skill |
| Backend engineer | `backend-engineer` | `apps/api` | Code + `build-backend.md` | `api-endpoint` skill |
| Frontend engineer | `frontend-engineer` | `apps/web`, `e2e` | Code + `build-frontend.md` | `verify-ui` skill, Playwright CLI |
| DevOps engineer | `devops-engineer` | CI/CD, infrastructure code | Code + `build-devops.md` | GitHub Actions |
| AWS security specialist | `aws-security-engineer` | Threats, IAM, data protection; can block a pull request | `security-design.md`, `security-review.md` | AWS MCP, engineering standards |
| Liaison | `liaison` | Confluence sync, docs drift, stakeholder drafts | `docs-impact.md`, `stakeholder-update.md` | Confluence, Slack, `sync-confluence` skill |
| (added) Reviewer | `code-reviewer` | Independent review | `06-review.md` | git diff |

Three notes on this mapping. "Dev" in the brief was read as the DevOps engineer; rename the file if
you meant something else. The liaison was defined as the bridge between the repo, Confluence and
stakeholders; reshape its prompt if your liaison's remit is different. The reviewer is an addition: nobody on a human team reviews their own
pull request, and the same holds for agents.

The picture of how they work together is in
[architecture/overview.md](architecture/overview.md#how-does-the-agent-team-move-a-ticket).

## Three ideas to hold before you start

1. **A subagent starts with a blank mind.** It gets its own system prompt (the body of its file),
   `CLAUDE.md`, and whatever the orchestrator writes in the delegation message. It does not see the
   main conversation or the other agents' work.
2. **Files are the team's memory.** Because of (1), every agent reads and writes
   `docs/handoffs/<TICKET>/`. That folder is the equivalent of the ticket's comment thread.
3. **The orchestrator is the main session, not a subagent.** The cleanest design is one coordinator
   at the top that delegates one level down. Newer Claude Code versions allow subagents to spawn
   their own subagents, older ones do not, so a flat team works everywhere and is easier to debug.

---

## Step 1 — Create one agent and understand its anatomy

An agent is a markdown file in `.claude/agents/`. Open `backend-engineer.md`:

```markdown
---
name: backend-engineer
description: Backend engineer for the Fastify API in apps/api. Use to implement or
  change endpoints, validation and domain logic once the contract exists.
skills:
  - api-endpoint
---
You are the backend engineer. You own `apps/api`. Do not edit `apps/web`.
...
```

- `name` and `description` are required. The description is how the orchestrator decides whom to
  call, so write it as "use when…", not as a job title.
- The body is the agent's whole system prompt. Say what it owns, what it must not touch, what file
  it produces, and what "done" means.
- Commit the folder. Everyone who clones the repo gets the same team.

Check it loaded: start `claude` in the repo and run `/agents`.

## Step 2 — Give each role only the tools it needs

By default a subagent inherits every tool of the main session, including MCP tools. Narrow that
with frontmatter:

```yaml
disallowedTools: Edit          # solution-architect: writes documents, never edits code
disallowedTools: Edit, Bash    # product-manager and ui-ux-designer: think and write, never run
disallowedTools: Write, Edit   # scrum-master: coordinates, cannot change any file
```

`disallowedTools` is a denylist and keeps MCP tools available, which the PM needs for Jira and the
designer needs for Figma. `tools:` is the allowlist alternative when you want to name exactly what
is permitted.

Treat this as a guard rail, not a sandbox. An agent with `Bash` can still write files through the
shell. Anything that must never happen belongs in a hook (see `.claude/hooks/protect-env.mjs`) or
in IAM, not in a prompt.

## Step 3 — Preload the skills a role always uses

A skill normally loads only when it is needed. In a subagent you can preload it:

```yaml
skills:
  - verify-ui      # frontend-engineer always checks its work in a browser
```

The full skill text is placed in that agent's context at launch. Use this for the one or two
procedures a role follows every time, and leave the rest to load on demand.

In this repo: `backend-engineer` and `senior-engineer` preload `api-endpoint`, `frontend-engineer` preloads `verify-ui`,
both architects preload `diagrams`, `liaison` preloads `sync-confluence`, and `scrum-master` preloads
`ship-ticket`.

## Step 4 — Connect each role to its real-world tool

| Role | Connect | How |
| --- | --- | --- |
| product-manager, scrum-master | Jira | `.mcp.json` already lists Atlassian; run `/mcp` and sign in |
| product-manager, ui-ux-designer | Miro | `.mcp.json` already lists Miro; paste the board URL in the ticket |
| ui-ux-designer, frontend-engineer | Figma | `figma@claude-plugins-official`; paste the frame URL in the ticket |
| both architects, data-engineer | Mermaid | Nothing to install: it is text in markdown |
| any role, for loose sketches | Excalidraw | Optional MCP server; see [INSTALL](INSTALL.md) |
| aws-solutions-architect | AWS | AWS MCP Server with **read-only** credentials |
| liaison, product-manager | Confluence | Same Atlassian server as Jira; see [CONFLUENCE](CONFLUENCE.md) |
| aws-security-engineer | AWS | Same read-only AWS MCP setup as the solutions architect |
| scrum-master, liaison | Slack | `slack@claude-plugins-official` |

Each agent's prompt says what to do when its tool is not connected: say so and continue from the
files. That one sentence prevents an agent from inventing a Figma design it never saw.

## Step 5 — Write the workflow once, as a skill

The process lives in `.claude/skills/ship-ticket/SKILL.md`, not inside any agent. It defines five
phases, which role runs in each, which file each produces, and where the human must approve.

Keeping the process in a skill gives you one place to change it, and two ways to run it (Step 6).

The parts worth copying into your own version:

- **A human gate after the brief.** Agents are fast at building the wrong thing.
- **"Only if needed" roles.** The orchestrator skips the AWS architect on a copy change.
- **Parallel where independent.** Design roles run together; so do frontend and backend once the
  contract is fixed in `02-design.md`.
- **Evidence for every criterion.** No test output or screenshot, no "done".

## Step 6 — Run the orchestrator

There are two ways, and they use the same skill.

**A. As a command in a normal session**

```
claude
> /ship-ticket DEMO-1
```

Your main session follows the skill and delegates to the subagents. Good for daily use, because you
can still step in and code alongside.

**B. As a dedicated orchestrator session**

```bash
claude --agent scrum-master
> Ship DEMO-1
```

Now the main thread *is* the scrum master: it takes that file's system prompt and tool limits, so it
cannot edit code even if it wants to. Good for the classroom demo and for longer tickets, because
the role separation is enforced rather than requested.

To restrict whom an orchestrator may call, list them in its `tools:` field, for example
`tools: Agent(product-manager, backend-engineer), Read, Bash`. This allowlist applies to an agent
running as the main thread with `--agent`.

## Step 7 — Watch one ticket move

Run DEMO-1 (filter tasks by priority). What you should see:

1. **Intake.** The orchestrator reads the ticket, creates `feature/DEMO-1-priority-filter` and
   `docs/handoffs/DEMO-1/`.
2. **Brief.** `product-manager` writes `01-brief.md`. The orchestrator stops and shows it to you.
   Approve it, or correct it now while it is cheap.
3. **Design.** `solution-architect` fixes the contract (`GET /tasks?priority=high`, 400 on an unknown
   value) with a sequence diagram. `ui-ux-designer` specifies the control, its states and its label.
   The AWS and data roles are skipped: nothing in their area changes.
4. **Build.** `senior-engineer` writes a short `build-plan.md`. `backend-engineer` adds failing tests,
   then the query filter. `frontend-engineer` adds the control, checks it in a browser, and adds a
   Playwright spec. They run at the same time, and the senior engineer integrates the two.
5. **Review.** `code-reviewer` checks the diff against the brief. Any "must fix" goes back to the
   owner of that code. The security engineer is skipped for DEMO-1; on a ticket that touches auth,
   IAM, secrets or personal data it reviews the design and the diff, and a BLOCKED verdict stops the
   pull request until you decide.
6. **Hand over.** A pull request with each criterion and its evidence; the Jira ticket moves to
   "In Review". The liaison notes that PRD requirement R3 is now shipped and drafts the
   stakeholder update for you to send.

Afterwards, open `docs/handoffs/DEMO-1/` with the class. Reading the six files in order is the best
explanation of what the team did and why.

## Step 8 — Tune it

- **An agent is never picked.** Its description is vague. Rewrite it around the trigger.
- **An agent does too much.** Tighten "you own / you do not touch" and remove a tool.
- **Two agents disagree.** That is useful. Make the orchestrator surface it to the human.
- **It is slow or expensive.** Skip roles, and set a lighter `model:` on roles that only read and
  summarise. Each subagent is its own context window and its own token bill.
- **Rules are ignored inside a subagent.** Path-scoped rules load when the session reads matching
  files, and have been reported not to load automatically in subagents. That is why the engineer
  agents here are told to read `.claude/rules/` first.
- **Too many agents.** Their descriptions load into every session. Ten focused roles is plenty;
  Claude Code warns when custom agent descriptions grow very large.

## What does not carry over to Kiro

Skills, steering and MCP servers are synced to `.kiro/` by `npm run sync:skills`. The agent files in
`.claude/agents/` are not: Kiro defines custom agents in its own format under `.kiro/agents/`. Port
the roles you use most by copying each prompt body into a Kiro custom agent, following the current
Kiro custom agents documentation. See [INSTALL-KIRO](INSTALL-KIRO.md).

## For the class: a five-minute version of this guide

1. Show the table at the top: one file per colleague.
2. Open one agent file. Point at the description, the tool limit and the preloaded skill.
3. Open `ship-ticket/SKILL.md`. Point at the human gate and the handoff files.
4. Run `claude --agent scrum-master` on DEMO-1 and stop at the brief.
5. Open the handoff folder from a run you did earlier and read `06-review.md` aloud.
