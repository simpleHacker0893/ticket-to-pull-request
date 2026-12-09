# Architecture overview

## How does a request reach the data?

```mermaid
flowchart LR
  B[Browser] -->|"GET /"| W["Next.js app<br/>apps/web :3000"]
  B -->|"fetch /api/tasks"| W
  W -->|"rewrite to /tasks"| A["Fastify API<br/>apps/api :3001"]
  A -->|"list / add / toggle"| S[("TaskStore<br/>in memory")]
```

The browser only ever talks to the Next.js origin. The rewrite in `apps/web/next.config.mjs`
forwards `/api/*` to the API, so there is no CORS configuration. `TaskStore` is an interface;
swapping the in-memory version for a database is a data-engineer ticket, not a rewrite.

## How does the agent team move a ticket?

```mermaid
flowchart TD
  H([Human: managing director]) -->|"gives ticket key"| SM["scrum-master<br/>main session, orchestrates"]
  SM -->|"1: brief"| PM[product-manager]
  PM -->|"01-brief.md"| G1{Human approves?}
  G1 -->|yes| D["2: design, in parallel"]
  D --> AR[solution-architect]
  D --> UX[ui-ux-designer]
  D -.->|"only if needed"| AWS[aws-solutions-architect]
  D -.->|"only if needed"| DE[data-engineer]
  D -.->|"only if needed, after the designs"| SEC[aws-security-engineer]
  AR -->|"02-design.md fixes the contract"| BLD["3: build, in parallel"]
  UX -->|"03-ux.md"| BLD
  BLD --> SE["senior-engineer<br/>plans, then integrates"]
  SE --> BE[backend-engineer]
  SE --> FE[frontend-engineer]
  BLD -.->|"only if needed"| DO[devops-engineer]
  BE --> CR["4: code-reviewer"]
  FE --> CR
  CR -->|"must fix"| BLD
  CR -.->|"security-sensitive diff"| SEC2["aws-security-engineer<br/>PASS or BLOCKED"]
  SEC2 -.->|"blocker"| BLD
  CR -->|"approve"| PR(["5: Pull request + Jira update"])
  PR --> LI2["liaison<br/>docs impact + stakeholder draft"]
```

Solid arrows always happen. Dotted arrows are roles the orchestrator skips when the ticket does
not need them. Every arrow between agents is a file in `docs/handoffs/<KEY>/`.

## How does team knowledge reach the agents?

They live in the repo and change by pull request, like code. The short forms in `.claude/rules/`
load into every session (or by path), the terms are in `GLOSSARY.md`, and decisions that are costly
to reverse are ADRs in `docs/adr/`. After each ticket the liaison lists proposed doc edits in
`docs/handoffs/<KEY>/docs-impact.md`.
