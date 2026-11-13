# agentic-starter

A small, working Next.js + Fastify app that is already wired for agentic coding with Claude Code
and Kiro. It exists to teach one loop: a ticket goes in, a reviewed pull request comes out, and a
team of role subagents does the work under an orchestrator.

## Run it

```bash
npm install
npm run dev        # API on :3001, web on :3000
npm run check      # typecheck + 11 API tests
npm run build      # production build of the web app
```

End-to-end tests need a browser once: `npx playwright install chromium`, then `npm run e2e`.

## What is in the box

| Path | What it is | Guide |
| --- | --- | --- |
| `apps/api`, `apps/web`, `e2e` | The sample app: a team task board | [architecture](docs/architecture/overview.md) |
| `CLAUDE.md` | Always-on project context, kept short | |
| `.claude/rules/` | Rules scoped to `apps/api` and `apps/web`, plus testing rules | |
| `.claude/skills/` | Team skills: `ship-ticket`, `sync-confluence`, `api-endpoint`, `verify-ui`, `diagrams` | |
| `.claude/agents/` | The team: orchestrator plus eleven role subagents | [TEAM-AGENTS](docs/TEAM-AGENTS.md) |
| `.claude/settings.json` | Team plugins, permissions and the `.env` guard hook | [INSTALL](docs/INSTALL.md) |
| `.mcp.json` | Jira and Miro servers shared with the team | [INSTALL](docs/INSTALL.md) |
| `.kiro/` | The same skills, steering and MCP servers for Kiro | [INSTALL-KIRO](docs/INSTALL-KIRO.md) |
| `docs/confluence/`, `docs/DOCS.md`, `GLOSSARY.md` | Standards, branching, glossary and PRD mirrored from Confluence (sample pages until you add yours) | [CONFLUENCE](docs/CONFLUENCE.md) |
| `docs/tickets/DEMO-1.md` | The practice ticket | [WORKFLOW](docs/WORKFLOW.md) |

## Start here

1. [docs/INSTALL.md](docs/INSTALL.md) — install the plugins, CLIs and MCP servers (about 20 minutes).
2. [docs/TEAM-AGENTS.md](docs/TEAM-AGENTS.md) — how the team of subagents is built, step by step.
3. [docs/CONFLUENCE.md](docs/CONFLUENCE.md) — connect your Confluence pages to the agents' context.
4. [docs/WORKFLOW.md](docs/WORKFLOW.md) — ship DEMO-1, solo and then with the team.

## What has and has not been tested

Tested when this kit was built (13 Nov 2026, Node 22, Next.js 15.5, Fastify 5.12): install,
`npm run check`, `npm run build`, the dev servers through the `/api` rewrite, the `.env` hook
script, the Kiro sync script, and the Confluence sync script against sample pages and a mock
Confluence server (fetch, auth header, change detection, error reporting).

Not tested, because they need your accounts and machines: the Confluence sync against your real
site, the scheduled sync workflow, the Playwright browser run, plugin
installs, MCP sign-in for Jira, Miro, Slack, Figma and AWS, and the subagents running a real ticket.
Do a dry run before teaching from it.
