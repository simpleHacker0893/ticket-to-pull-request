# Confluence as the team's source of truth, the repo as the agents' copy

Your coding standards, engineering standards, branching strategy, glossary and PRD live in
Confluence. Agents work from files in the repo. This guide connects the two so that a change to a
Confluence page reaches every agent, on every engineer's machine, through a reviewed pull request.

## The design in one picture

```mermaid
flowchart LR
  C[("Confluence<br/>standards, branching,<br/>glossary, PRD")] -->|"1: sync script or Atlassian MCP"| M["docs/confluence/*.md<br/>full mirror, read-only"]
  M -->|"2: index"| D["docs/DOCS.md"]
  M -->|"3: distil short forms"| R[".claude/rules/standards.md<br/>.claude/rules/branching.md<br/>GLOSSARY.md"]
  R -->|"4: npm run sync:skills"| K[".kiro/steering/*"]
  R -->|"loaded every session"| A((Agents))
  M -->|"read on demand"| A
  D -->|"where to look"| A
  A -.->|"5: liaison proposes edits, a human approves"| C
```

Three layers, on purpose:

| Layer | Where | Size | When an agent sees it |
| --- | --- | --- | --- |
| Full pages | `docs/confluence/*.md` | As long as the page | Only when it opens the file |
| Short forms | `.claude/rules/*.md`, `GLOSSARY.md` | Under 30 lines each | Every session |
| Pointer | "Team knowledge" in `CLAUDE.md`, `docs/DOCS.md` | A few lines | Every session |

Loading whole Confluence pages into every session would spend context on text that is rarely
relevant and would bury the rules that matter. The short form carries the rule; the mirror carries
the reasoning and the edge cases.

## Set it up

1. **List the pages.** Edit `docs/confluence/sources.json`. For each page set `pageId` (the number
   in the page URL after `/pages/`), `use` (`rules`, `glossary` or `prd`), `feeds` (the file the
   page is distilled into, or empty) and `readers` (the agents that rely on it). Set `site` to your
   Confluence base URL ending in `/wiki`. Delete `docs/confluence/fixtures/` once real pages work.
2. **Choose how to fetch.**

   | Way | Needs | Best for |
   | --- | --- | --- |
   | `npm run sync:confluence` | An Atlassian API token in `CONFLUENCE_EMAIL` and `CONFLUENCE_API_TOKEN` | CI, and anyone who syncs often |
   | `/sync-confluence` with no token | The Atlassian MCP server signed in (`/mcp`) | Engineers who already use Jira through MCP |

   Both write the same files. The script is deterministic and fast; the MCP route needs no token.
3. **Run the first sync.** `npm run sync:confluence`, then open `docs/DOCS.md`.
4. **Distil.** In Claude Code run `/sync-confluence`. It rewrites the short forms from the
   mirrored pages and opens a pull request. Read that pull request carefully the first time: it sets
   how every agent behaves.
5. **Turn on the weekly job.** Add `CONFLUENCE_EMAIL` and `CONFLUENCE_API_TOKEN` as repository
   secrets and `CONFLUENCE_BASE_URL` as a variable. `.github/workflows/confluence-sync.yml` then
   opens a pull request whenever a page changes.

## How a Confluence change reaches the agents

1. Someone edits the Coding Standards page in Confluence.
2. The Monday job (or anyone running the sync) pulls the new version. The script rewrites
   `docs/confluence/coding-standards.md`, bumps `sync-state.json`, regenerates `docs/DOCS.md` and
   adds a line to `docs/confluence/CHANGELOG.md` naming the context file to review.
3. The `liaison` agent (or you, with `/sync-confluence`) updates only the affected lines of
   `.claude/rules/standards.md`, runs `npm run sync:skills` for Kiro, and lists any existing code
   that now contradicts the standard as follow-up tickets.
4. A human reviews and merges. Everyone gets the new context on their next `git pull`.

## Keeping it fresh without thinking about it

- **Every ticket.** `ship-ticket` starts with `npm run sync:confluence -- --status`. If the mirror is
  older than `staleAfterDays` (7 by default), the orchestrator asks the liaison to sync first.
- **Every week.** The scheduled workflow.
- **On demand.** `/sync-confluence` after a standards meeting or a PRD review.

## The other direction: repo back to Confluence

The sync is one-way so there is never a merge conflict between a wiki and git. Work still produces
things Confluence should know: a new term, a requirement now shipped, an ADR, a deliberate
deviation. At the end of each ticket the liaison writes `docs-impact.md` with the exact proposed
wording, and new terms wait in the "Proposed in this repo" table of `GLOSSARY.md`. A person
accepts them and either edits Confluence or asks the liaison to make that specific edit through the
Atlassian tools. The next sync then brings the change back as upstream truth.

## Who reads what

| Confluence page | Mirror | Short form | Agents that rely on it |
| --- | --- | --- | --- |
| Coding standards | `coding-standards.md` | `rules/standards.md` | backend, frontend, code-reviewer |
| Engineering standards | `engineering-standards.md` | `rules/standards.md` | architect, devops, aws-security-engineer |
| Branching strategy | `branching-strategy.md` | `rules/branching.md` | scrum-master, devops |
| Glossary | `glossary.md` | `GLOSSARY.md` | everyone |
| PRD | `prd-*.md` | none; read directly | product-manager, ui-ux-designer, liaison |

## Things to decide before you point it at real pages

- **What is safe to copy into git.** Anything mirrored becomes visible to everyone with repo access
  and to every agent. Do not list pages that hold credentials, customer data or HR content.
- **Whose permissions the sync uses.** The token or MCP sign-in sees what that person sees. For CI,
  use a service account that can read only the engineering space.
- **What does not come across.** Attachments, images, diagrams drawn in macros and page comments
  are not mirrored. If a standard depends on a diagram, redraw it as Mermaid in the page or an ADR.
- **Large PRDs.** Mirror one page per PRD, not a whole page tree. Agents read the one the ticket names.
- **The matt-pocock skills also write a glossary.** If you use `/grill-with-docs`, tell
  `/setup-matt-pocock-skills` that `GLOSSARY.md` is the glossary and that new terms go in the
  "Proposed in this repo" table, so the two do not fight.
