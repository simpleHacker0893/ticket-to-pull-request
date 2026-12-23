# ticket-to-pull-request

From Jira ticket to reviewed pull request with a team of AI agents.

[![CI](https://github.com/simpleHacker0893/ticket-to-pull-request/actions/workflows/ci.yml/badge.svg)](https://github.com/simpleHacker0893/ticket-to-pull-request/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**Website:** https://simplehacker0893.github.io/ticket-to-pull-request/

A working starter kit for **agentic coding as a team practice**. You give it a Jira ticket; a team of
AI role agents (product manager, architect, designer, engineers, reviewer, security) turns it into a
reviewed pull request, with every decision written down along the way. A human approves the brief
and merges the result.

The code is deliberately small: a team task board (Next.js + Fastify). The point is the
**software factory around it**: the rules, roles, workflow and guard rails that make AI-written
code something a team can trust, review and repeat.

> **Who this is for**
> - **Product managers and leads**: see how a ticket becomes a brief, a design and a pull request,
>   where you stay in control, and how team standards reach the agents.
> - **Engineers**: a copyable setup of `CLAUDE.md`, rules, skills, subagents and hooks for your own
>   repos, and a daily workflow for shipping tickets with an agent.
> - **Workshop facilitators**: a practice ticket (`DEMO-1`) and a five-minute demo script.

## How a ticket becomes a pull request

```mermaid
flowchart LR
  J([Jira ticket]) --> I["0 Intake<br/>branch + handoff folder"]
  I --> B["1 Brief<br/>product-manager"]
  B --> G{"You approve<br/>the brief?"}
  G -->|no, correct it| B
  G -->|yes| D["2 Design<br/>architect · UI/UX<br/>(+ AWS · data · security if needed)"]
  D --> C["3 Build<br/>senior · backend · frontend<br/>test first"]
  C --> R["4 Verify<br/>npm run check · code-reviewer<br/>security review if needed"]
  R -->|must fix| C
  R --> P(["5 Pull request<br/>+ Jira → In Review"])
  P --> L["liaison<br/>docs impact + stakeholder draft"]
```

Every arrow is a file in `docs/handoffs/<TICKET>/` (`01-brief.md`, `02-design.md`, … `06-review.md`).
Agents do not share a conversation; they share that folder, which reads like the ticket's comment
thread. Open it after a run to see what was decided and why.

Two ways to run it:

| Path | Command | Use when |
| --- | --- | --- |
| **Solo** with workflow skills | `/grill-with-docs` → `/to-spec` → `/implement` → `verify-ui` | A small change you understand; you drive each step |
| **Team** of agents | `claude --agent scrum-master`, then `Ship DEMO-1` (or `/ship-ticket DEMO-1`) | A ticket crossing web, API or infrastructure; you approve at the gates |
| Neither | `/diagnosing-bugs`, a human driving | A production incident |

Step-by-step: [docs/WORKFLOW.md](docs/WORKFLOW.md).

## Quick start

```bash
npm install
npm run setup      # installs Playwright CLI + Graphify, builds the code graph, reports what is missing
claude             # trust the folder, accept the team plugins, then /mcp to sign in to Jira
npm run check      # typecheck + API tests: run before every commit
```


Then try the practice ticket: `claude --agent scrum-master` and type `Ship DEMO-1`. Without Jira
connected, agents read [docs/tickets/DEMO-1.md](docs/tickets/DEMO-1.md) instead.

The second practice ticket is [DEMO-2: Store tasks in Postgres](docs/tickets/DEMO-2.md).


Full install (plugins, MCP servers, AWS, Kiro): [docs/INSTALL.md](docs/INSTALL.md), about 30 minutes.

| Command | What it does |
| --- | --- |
| `npm run dev` | API on :3001 and web on :3000 together |
| `npm run check` | Typecheck + API tests |
| `npm run e2e` | Playwright end-to-end tests (`npx playwright install chromium` once) |
| `npm run setup` | Install and check the agent tooling; `-- --dry-run` to preview |
| `npm run graph` | Rebuild the codebase knowledge graph in `graphify-out/` |
| `npm run sync:skills` | Regenerate the Kiro copies in `.kiro/` from `.claude/` |

## The team of agents

One orchestrator and twelve role agents in `.claude/agents/`, each a short markdown file. You are
the **managing director**: you approve the brief and anything touching production, money or security.

| Role | Agent | Produces | Runs |
| --- | --- | --- | --- |
| Scrum master | `scrum-master` | Sequence and status; cannot edit files | Always (orchestrator) |
| Product manager | `product-manager` | `01-brief.md` with testable acceptance criteria | Always |
| Solution architect | `solution-architect` | `02-design.md`, API contract, ADR if hard to reverse | Always |
| UI/UX designer | `ui-ux-designer` | `03-ux.md`: states, copy, accessibility | UI changes |
| AWS solutions architect | `aws-solutions-architect` | `04-infra.md` | Infra, IAM, cost changes |
| Data engineer | `data-engineer` | `05-data.md` | Stored data or schema changes |
| Senior engineer | `senior-engineer` | `build-plan.md`, `build-integration.md` | Multi-part builds |
| Backend engineer | `backend-engineer` | Code in `apps/api`, test first | API changes |
| Frontend engineer | `frontend-engineer` | Code in `apps/web`, checked in a browser | UI changes |
| DevOps engineer | `devops-engineer` | CI/CD and infrastructure code | When `04-infra.md` asks |
| Security engineer | `aws-security-engineer` | `security-design.md`, `security-review.md`; can **block** | Auth, IAM, secrets, personal data |
| Code reviewer | `code-reviewer` | `06-review.md` | Always, before the PR |
| Liaison | `liaison` | `docs-impact.md`, `stakeholder-update.md` | After the PR |

Each agent has a `description` (when to call it), tool limits (the PM and designer cannot run
commands; the scrum master cannot edit files) and preloaded skills. How to build and tune your own:
[docs/TEAM-AGENTS.md](docs/TEAM-AGENTS.md).

## How the factory is layered

| Layer | Where | Loaded | Job |
| --- | --- | --- | --- |
| Project context | `CLAUDE.md` | Every session | Layout, commands, conventions. Kept short on purpose |
| Rules | `.claude/rules/*.md` | Every session, or by path | The repo's own standards, branching and testing rules, changed by pull request |
| Skills | `.claude/skills/*/SKILL.md` | When relevant | Procedures: `ship-ticket`, `api-endpoint`, `verify-ui`, `diagrams`, plus bundled `graphify`, `playwright-cli`, `ui-ux-pro-max` |
| Agents | `.claude/agents/*.md` | When delegated to | Roles with their own prompt and tool limits |
| Hooks | `.claude/settings.json`, `.claude/hooks/` | Always, enforced | What must *never* happen (editing `.env`) and what should *always* happen (query the code graph first) |
| Connectors | `.mcp.json`, plugins | On sign-in | Jira (Atlassian), Miro, Slack, Figma, optional AWS |
| Kiro mirror | `.kiro/` | In Kiro | Generated by `npm run sync:skills`; do not edit |

A rule *asks*; a hook *enforces*. If something must never happen, it belongs in a hook or IAM, not
in a prompt.

## Edge cases and how the kit handles them

| Situation | What happens |
| --- | --- |
| The brief is wrong | The workflow stops after `01-brief.md` for your approval. Correct it there: it is the cheapest point to change direction |
| Requirements are vague | Use `/grill-with-docs` first; the PM agent lists open questions rather than guessing |
| Two design agents disagree | The orchestrator must bring the conflict to you, not pick silently |
| Jira, Figma or Miro is not connected | Agents say so and work from `docs/tickets/` and the code; they must not invent a design they never saw |
| Ticket touches auth, secrets, IAM or personal data | The security engineer reviews design and diff; a **BLOCKED** verdict stops the PR until you decide |
| A test is inconvenient | Rules forbid deleting or weakening tests; a bug fix starts with a failing test that reproduces it |
| Agent tries to read or edit `.env` | Denied by permissions and blocked by the `protect-env` hook |
| Rules seem ignored inside a subagent | Path-scoped rules may not auto-load in subagents, so engineer agents are told to read `.claude/rules/` first |
| Runs feel slow or expensive | The orchestrator skips roles a ticket does not need; each subagent is its own context and token bill |
| Same tool appears twice | You have a claude.ai connector *and* a plugin or `.mcp.json` server for one system; keep one ([INSTALL §6](docs/INSTALL.md#6-mcp-servers-and-connectors)) |
| Graphify not installed | Its hooks print errors but do not block; run `npm run setup` |
| Production incident | Do not use the team workflow; a human drives with `/diagnosing-bugs` |

## Team standards the agents follow

The repo's own standards, in [`.claude/rules/`](.claude/rules/) and changed by pull request:

- **Branches**: `feature/KEY-123-short-name` or `fix/KEY-123-…`; never push to `main`; squash-merge
  with green CI. Commit messages start with the Jira key.
- **Code**: TypeScript strict, no `any`, explicit return types on exports, API errors as
  `{ "error": "message" }`.
- **Tests**: red, green, refactor, through the public interface. "Done" means `npm run check`
  passes and UI changes were seen in a real browser.
- **Review**: under 200 changed lines, one reviewer; 200 or more, two, one from another squad.
- **Decisions** that are costly to reverse get an ADR in `docs/adr/`.
- Use the terms in [GLOSSARY.md](GLOSSARY.md).

## Documentation map

| Read | To |
| --- | --- |
| [docs/INSTALL.md](docs/INSTALL.md) | Install plugins, CLIs and MCP servers, then verify |
| [docs/WORKFLOW.md](docs/WORKFLOW.md) | Ship DEMO-1 solo, then with the team |
| [docs/TEAM-AGENTS.md](docs/TEAM-AGENTS.md) | Build and tune the team of agents step by step |
| [docs/architecture/overview.md](docs/architecture/overview.md) | How the app and the agent team fit together |
| [docs/INSTALL-KIRO.md](docs/INSTALL-KIRO.md) | Use the same skills and steering in Kiro |
| [THIRD-PARTY.md](THIRD-PARTY.md) | Bundled skills, sources and licenses |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Set up, propose a change and add an agent or skill |
| [SECURITY.md](SECURITY.md) | Report a vulnerability privately |
| [CHANGELOG.md](CHANGELOG.md) | What changed in each release |

## What has and has not been tested

**Tested** (13 Nov 2026, Node 22): install, `npm run check`, `npm run build`, the dev servers through
the `/api` rewrite, the `.env` hook and the Kiro sync.
**Re-run on Windows 11** (16 Nov 2026, Node 24): `npm install`, `npm run check` (11 tests),
`npm run setup`, Graphify install, `graphify update` and `query`, the UI UX Pro Max and Playwright CLI
skill installers, and `npm run sync:skills` (fixed a Windows path bug).

**Not tested**, because they need your accounts: plugin installs (Matt Pocock, Ponytail, Slack, Figma), MCP sign-in, and the agent team
running a real Jira ticket end to end. Do a dry run with DEMO-1 before teaching from it.

## Roadmap: shared agent memory on Postgres (planned)

None of this is built yet. Today agents share work through files in `docs/handoffs/<KEY>/`. The plan
is to move agent memory, run history and handoffs to Postgres. Files stay the zero-setup default, and
any Postgres with pgvector works. That brings:

- **pgvector recall** of past decisions, so an agent can find how a similar ticket was solved.
- **An agent message bus** using Postgres `LISTEN`/`NOTIFY`, instead of polling files.
- **Scoped per-agent API keys**, so each role reads and writes only what it needs.
- **A database branch per ticket**, created at intake and discarded after merge.

| Milestone | Scope |
| --- | --- |
| v0.2 Durable state | Memory, run history and handoffs stored in Postgres instead of files |
| v0.3 Memory and messages | pgvector recall of past decisions and a `LISTEN`/`NOTIFY` message bus |
| v1.0 Branch per ticket | A database branch for each ticket, with scoped keys per agent |

The plan, the decisions behind it and every issue are in [docs/ROADMAP.md](docs/ROADMAP.md). Issues
labelled `neon-memory` track the Postgres work. Hosting on AWS comes later.

### Self-hosting: we recommend Neon

When you self-host the Postgres backend, we recommend [Neon](https://neon.com), serverless Postgres,
for three reasons that match how this kit works:

- **Branching.** Neon makes a copy-on-write branch of a database in seconds. That is exactly what
  "a database branch per ticket" needs: each run proves its migrations on its own copy of the app's
  database, and the branch is deleted when the pull request closes. The planned
  [Neon branch provider (#26)](https://github.com/simpleHacker0893/ticket-to-pull-request/issues/26)
  will do this for you.
- **pgvector.** Neon supports the `pgvector` extension that agent memory recall uses.
- **Scale to zero.** Agent runs are bursty, and a Neon database that is idle between runs suspends
  instead of running all day.

Neon has a free plan, which is enough to try the kit. Nothing ties you to it: the
`postgres-template` provider works on any Postgres, and files remain the default.

This is our own recommendation. We have applied to the Neon Open Source Program; Neon does not
sponsor or endorse this project.

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) for setup, the branch and commit
rules, and how to add an agent or skill, then pick an issue labelled `good first issue`. Run
`npm run check` before every commit. Everyone taking part follows the
[Code of Conduct](CODE_OF_CONDUCT.md). Report security problems privately as described in
[SECURITY.md](SECURITY.md), not in a public issue.

## License

[MIT](LICENSE) © 2026 simpleHacker0893. The bundled third-party skills keep their own licenses; see
[THIRD-PARTY.md](THIRD-PARTY.md).
