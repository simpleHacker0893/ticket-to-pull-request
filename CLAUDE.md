# Team Tasks (agentic-starter)

Sample monorepo for the agentic coding workshop. Keep this file short: it loads into every session.

## Layout
- `apps/api` — Fastify 5 + TypeScript service, port 3001. Routes in `src/app.ts`, domain in `src/tasks.ts`.
- `apps/web` — Next.js 15 App Router, port 3000. Calls the API through the `/api/*` rewrite in `next.config.mjs`.
- `e2e` — Playwright tests. `docs/` — guides, ADRs and ticket handoffs.

## Commands
- `npm run dev` — API and web together
- `npm run check` — typecheck + API tests. Run before every commit.
- `npm run test:watch -w @starter/api` — TDD loop for the API
- `npm run e2e` — Playwright (needs `npx playwright install chromium` once)

## Conventions
- npm workspaces. Do not introduce pnpm or yarn.
- Write the failing test first, then the code. One vertical slice at a time.
- Never read or edit `.env`. Branching and commit rules are in `.claude/rules/branching.md`.
- Diagrams are Mermaid blocks in markdown unless someone asks for a Figma, Miro or Excalidraw link.

## Team knowledge
Standards, branching strategy, glossary and PRD are mirrored from Confluence. Start at
`docs/DOCS.md`. Short forms load as rules; read the full page in `docs/confluence/` when unsure.
Use the terms in `GLOSSARY.md`. Never edit mirrored files; run `/sync-confluence` instead.

## Working as a team
Role subagents live in `.claude/agents/`. For a full ticket, run `/ship-ticket <KEY>` or start the
session with `claude --agent scrum-master`. Subagents share work only through files in
`docs/handoffs/<TICKET-KEY>/`, so write decisions there, not just in chat.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).