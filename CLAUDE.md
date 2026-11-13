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
