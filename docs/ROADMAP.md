# Roadmap

Where `ticket-to-pull-request` is going, and why. Agreed with the maintainer on 2026-12-09 (OSS-2).
Every item has an issue draft in [`roadmap/issues/`](roadmap/issues/), and the **Issue** column links
the GitHub issue. Progress is tracked in the pinned [Roadmap issue (#28)](https://github.com/simpleHacker0893/ticket-to-pull-request/issues/28). Terms follow [`GLOSSARY.md`](../GLOSSARY.md).

Neon work is **planned**: the project has applied to the Neon Open Source Program, and nothing here
implies a partnership. Any Postgres with pgvector works.

## Who it is for

- **First:** engineering teams and their leads adopting agentic coding as a team practice. Gates,
  handoffs as an audit trail, shared memory and a database branch per ticket pay off for a team.
- **Second:** workshop facilitators, who need a zero-setup demo and practice tickets.
- **Welcome, not designed for:** solo engineers.

**Out of scope:** our own agent runtime or model loop; autonomous merging (a person always merges);
replacing the ticket tracker; growing the demo board into a product; a hosted service before v1.0.

## Milestones

```mermaid
timeline
  title ticket-to-pull-request milestones
  Now (v0.1.x) : Tool and hook tests : AGENTS.md and .env hardening : GitHub Issues as a ticket source : Releases, triage, doctor, dev container
  v0.2 Durable state : packages/memory and SQL migrations : runs, handoffs, run events : files and Postgres backends : ttp CLI and memory MCP server
  v0.3 Memory and messages : pgvector recall (local embeddings) : message bus over LISTEN/NOTIFY : per-run agent keys, human-only gates : security review status
  v1.0 Branch per ticket : BranchProvider (none, postgres-template) : Neon provider : branch cleanup and migration replay
  Later : Slack gate notifications, Linear, Cursor rules : self-hosted harness on AWS
```

### Now (v0.1.x)

Close the known gaps and make the first ten minutes good: from clone to a first DEMO-1 run in 10
minutes, with no accounts.

| # | Item | Category | Size | Status | Issue |
| --- | --- | --- | --- | --- | --- |
| 01 | [Run script and hook tests in npm run check](roadmap/issues/01-tool-tests-in-check.md) | dx | S | Planned | [#3](https://github.com/simpleHacker0893/ticket-to-pull-request/issues/3) |
| 02 | [Generate AGENTS.md from CLAUDE.md and the rules](roadmap/issues/02-generate-agents-md.md) | agents | S | Planned | [#4](https://github.com/simpleHacker0893/ticket-to-pull-request/issues/4) |
| 03 | [Add .nvmrc, npm run doctor and a dev container](roadmap/issues/03-nvmrc-and-doctor.md) | dx | S | Planned | [#5](https://github.com/simpleHacker0893/ticket-to-pull-request/issues/5) |
| 04 | [Block agents from reading or editing any .env file](roadmap/issues/04-env-hook-read-and-fail-closed.md) | security | S | Planned | [#6](https://github.com/simpleHacker0893/ticket-to-pull-request/issues/6) |
| 05 | [Block shell commands that touch .env files](roadmap/issues/05-block-shell-env.md) | security | S | Planned | [#7](https://github.com/simpleHacker0893/ticket-to-pull-request/issues/7) |
| 06 | [Add a secret scan and pinned actions to CI](roadmap/issues/06-ci-secret-scan-and-pinning.md) | security | S | Planned | [#8](https://github.com/simpleHacker0893/ticket-to-pull-request/issues/8) |
| 07 | [Make the TaskStore interface async](roadmap/issues/07-async-taskstore.md) | dx | S | Planned | [#9](https://github.com/simpleHacker0893/ticket-to-pull-request/issues/9) |
| 08 | [Write the DEMO-2 practice ticket: store tasks in Postgres](roadmap/issues/08-demo-2-ticket.md) | docs | S | Planned | [#10](https://github.com/simpleHacker0893/ticket-to-pull-request/issues/10) |
| 09 | [Read tickets from GitHub Issues in ship-ticket](roadmap/issues/09-github-issues-ticket-source.md) | integrations | M | Planned | [#11](https://github.com/simpleHacker0893/ticket-to-pull-request/issues/11) |
| 10 | [Automate release notes and issue triage labels](roadmap/issues/10-release-and-triage.md) | community | S | Planned | [#12](https://github.com/simpleHacker0893/ticket-to-pull-request/issues/12) |
| 11 | [Publish a real DEMO-1 run as a worked example](roadmap/issues/11-sample-run.md) | docs | M | Planned | [#13](https://github.com/simpleHacker0893/ticket-to-pull-request/issues/13) |

### v0.2 Durable state

Runs, versioned handoffs and run history move to Postgres (Neon by default, any Postgres with
pgvector), while files stay the zero-setup default. One core library owns the schema; the `ttp` CLI
(for people and CI) and the memory MCP server (for agents) are thin adapters, so they cannot drift.

| # | Item | Category | Size | Status | Issue |
| --- | --- | --- | --- | --- | --- |
| 12 | [Scaffold packages/memory with a SQL migration runner](roadmap/issues/12-memory-package-and-migrations.md) | memory | M | Planned | [#14](https://github.com/simpleHacker0893/ticket-to-pull-request/issues/14) |
| 13 | [Store runs, handoffs and run events in Postgres](roadmap/issues/13-runs-handoffs-events-tables.md) | memory | M | Planned | [#15](https://github.com/simpleHacker0893/ticket-to-pull-request/issues/15) |
| 14 | [Add a HandoffStore interface with files and Postgres backends](roadmap/issues/14-handoff-store-interface.md) | memory | M | Planned | [#16](https://github.com/simpleHacker0893/ticket-to-pull-request/issues/16) |
| 15 | [Add the ttp CLI with audit, import and export](roadmap/issues/15-ttp-cli.md) | dx | M | Planned | [#17](https://github.com/simpleHacker0893/ticket-to-pull-request/issues/17) |
| 16 | [Add the memory MCP server with run and handoff tools](roadmap/issues/16-memory-mcp.md) | memory | M | Planned | [#18](https://github.com/simpleHacker0893/ticket-to-pull-request/issues/18) |
| 17 | [Use the memory tools in ship-ticket and document them](roadmap/issues/17-ship-ticket-uses-memory.md) | agents | M | Planned | [#19](https://github.com/simpleHacker0893/ticket-to-pull-request/issues/19) |

### v0.3 Memory and messages

Agents recall past decisions, talk to each other during a run, and hold only the access their role
needs. A gate can only be approved by a person, and the security verdict becomes a check GitHub
can enforce.

| # | Item | Category | Size | Status | Issue |
| --- | --- | --- | --- | --- | --- |
| 18 | [Store memories with pgvector and a local embedder](roadmap/issues/18-memories-pgvector.md) | memory | M | Planned | [#20](https://github.com/simpleHacker0893/ticket-to-pull-request/issues/20) |
| 19 | [Index handoffs and add recall and remember tools](roadmap/issues/19-recall-and-remember.md) | memory | M | Planned | [#21](https://github.com/simpleHacker0893/ticket-to-pull-request/issues/21) |
| 20 | [Add an agent message bus over LISTEN/NOTIFY](roadmap/issues/20-message-bus.md) | messaging | M | Planned | [#22](https://github.com/simpleHacker0893/ticket-to-pull-request/issues/22) |
| 21 | [Scope agents with per-run keys and human-only gates](roadmap/issues/21-agent-keys-and-gates.md) | security | M | Planned | [#23](https://github.com/simpleHacker0893/ticket-to-pull-request/issues/23) |
| 22 | [Post the security verdict as a pull request status](roadmap/issues/22-security-review-status.md) | security | S | Planned | [#24](https://github.com/simpleHacker0893/ticket-to-pull-request/issues/24) |

### v1.0 Branch per ticket

Each ticket proves its migrations on its own copy of the app's database. Agent memory is not
branched: it stays shared so recall works across tickets.

| # | Item | Category | Size | Status | Issue |
| --- | --- | --- | --- | --- | --- |
| 23 | [Add BranchProvider with none and postgres-template](roadmap/issues/23-branch-provider.md) | branching | M | Planned | [#25](https://github.com/simpleHacker0893/ticket-to-pull-request/issues/25) |
| 24 | [Add the Neon branch provider](roadmap/issues/24-neon-provider.md) | branching | M | Planned | [#26](https://github.com/simpleHacker0893/ticket-to-pull-request/issues/26) |
| 25 | [Clean up ticket branches and replay migrations after merge](roadmap/issues/25-branch-lifecycle.md) | branching | M | Planned | [#27](https://github.com/simpleHacker0893/ticket-to-pull-request/issues/27) |

### Later (direction only, no dates, no issues)

Cut from v0.3 to keep the issue list at 25. Contributors are welcome to pick them up, but they are not
planned work yet: an opt-in Slack notification when a gate is waiting; Linear as a ticket source
through its MCP server; Cursor rules generated from `.claude/rules/` with MCP setup guides for
Codex, Cursor and Copilot.

A self-hosted harness in the team's own AWS account, not a service we run: deployed with AWS CDK
(infrastructure as code, Secrets Manager, IAM limited to named actions and resources); runs start
from a Jira or GitHub webhook through a queue into a container running the agent team headless;
people keep the gates through Slack or GitHub; Postgres stays Neon or any Postgres, including RDS
or Aurora.

## How we work on it

- **Releases:** monthly tags from `main` (`vMAJOR.MINOR.PATCH`), notes from `CHANGELOG.md`.
- **Triage:** new issues get `needs-triage`; a first response within 7 days, then area, size and
  milestone labels. Stale questions close after 30 days; bugs and roadmap issues never auto-close.
- **Good first issues:** at least 5 open at any time, each naming exact files with no design left open.
- **Sponsors:** thanked by name in the README and release notes, only real sponsors who agree to be
  named. Sponsorship buys thanks, not roadmap priority.
- **Discussions:** on, for questions and show-and-tell.

## Decisions

Agreed in the OSS-2 grilling session. The maintainer then asked to cut the list to 25 issues: Slack, Linear and Cursor moved to Later, the dev container joined the `doctor` issue, and import and export joined the CLI issue. "Recommended" marks where the maintainer accepted the
recommendation as given.

| # | Question | Decision | |
| --- | --- | --- | --- |
| 1 | Who is it for first? | Teams and their leads; facilitators second; solo welcome, not designed for | Recommended |
| 2 | What is out of scope? | Own runtime, autonomous merging, replacing the tracker, growing the demo, hosted service before v1.0 | Recommended |
| 3 | How do agents reach Postgres? | Both an MCP server and a CLI, with skills for automations | Maintainer's choice |
| 4 | How do MCP, CLI and skills fit? | One core library (`packages/memory`); MCP and CLI are thin adapters; skills only orchestrate | Recommended |
| 5 | Schema | Append-only `runs`, versioned `handoffs`, `run_events`; ticket key as text | Recommended |
| 6 | Driver and migrations | postgres.js, plain SQL migrations, a small tested runner; no ORM | Recommended |
| 7 | Existing `docs/handoffs/` | `files` default and `postgres` opt-in behind one interface; `ttp import` and `ttp export` | Recommended |
| 8 | Demo `TaskStore` | Make it async now; a Postgres store becomes the DEMO-2 practice ticket | Recommended |
| 9 | What agents remember | Curated, linked decisions; auto-indexed handoffs plus `remember`; one repo; superseded, never deleted | Recommended |
| 10 | Embeddings | Local `bge-small-en-v1.5`, 384 dimensions, behind `Embedder`; model per row; `ttp memory reindex` | Recommended |
| 11 | Message bus | Durable `messages` table; `NOTIFY` carries only the id; `send_message`, `inbox`, `ack`; `ttp watch` | Recommended |
| 12 | Agent keys | One hashed key per role per run, scoped in the core; `gate:approve` for people only; no-DDL database role; off for `files` | Recommended |
| 13 | Branch lifecycle | Branch the app database only; create at intake; replay migrations after merge; delete on close; prune after 7 days | Recommended |
| 14 | Plain Postgres fallback | `BranchProvider`: `neon`, `postgres-template`, `none` (default) | Recommended |
| 15 | Agent tools | Claude Code is tier 1; Kiro and a generated `AGENTS.md` now; Cursor rules and MCP guides later (moved from v0.3 when the list was cut to 25) | Recommended |
| 16 | Integrations | GitHub Issues now; Linear and Slack gate notifications later (moved from v0.3 when the list was cut to 25); Confluence read-only | Recommended |
| 17 | Security | `.env` and CI gaps now; audit log and secret refusal in v0.2; security status check in v0.3 | Recommended |
| 18 | Developer experience | 10-minute, no-accounts goal; real sample run, dev container, `.nvmrc`, `npm run doctor`; markdown docs per milestone | Recommended |
| 19 | Community | Monthly releases, 7-day triage, Discussions, sponsors thanked by name only, 5+ good first issues | Recommended |
| 20 | Later | Self-hosted AWS harness with CDK, webhook-started runs, human gates; direction only | Recommended |
