# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

- `CONTRIBUTING.md` and the pull request template spell out the contributor license terms: the right to submit, MIT-compatible third-party code only, and notices kept.
- `apps/api` and `apps/web` declare `"license": "MIT"`.

### Security

- Upgrade `vitest` 3 to 5 (#32, #34) and Next.js 15 to 16 (#37) to clear the `npm audit` findings in `vitest`, `tinypool`, `@vitest/mocker`, `postcss` and `next`. React moves to 19.3, and the generated `apps/web/AGENTS.md` is git-ignored (#33).

## [0.1.0] - 2026-12-09

First public release.

### Added

- An agent team for Claude Code in `.claude/agents/`: scrum master (orchestrator), product manager,
  solution architect, UI/UX designer, AWS solutions architect, data engineer, senior engineer,
  backend engineer, frontend engineer, DevOps engineer, AWS security engineer, liaison and an
  independent code reviewer. Agents share work through files in `docs/handoffs/<TICKET-KEY>/`.
- The `ship-ticket` workflow, which takes a Jira ticket (or a ticket file in `docs/tickets/`)
  through brief, design, build, security review and code review to a pull request.
- Team rules in `.claude/rules/` for branching, code and engineering standards, and testing.
- Skills: `api-endpoint`, `diagrams`, `ship-ticket` and `verify-ui`, plus the bundled third-party
  skills Graphify, Playwright CLI and UI UX Pro Max, each with its upstream license.
- Hooks: a `PreToolUse` hook that blocks agent edits to `.env` files, and Graphify hooks that point
  agents at the knowledge graph before raw searches.
- A demo task board app to practice on: a Fastify 5 + TypeScript API in `apps/api` with tests, a
  Next.js 15 web app in `apps/web`, and Playwright end-to-end tests in `e2e/`.
- A Kiro mirror in `.kiro/`, generated from `.claude/skills/` by `npm run sync:skills`.
- Open-source readiness: MIT `LICENSE`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md` (Contributor
  Covenant 2.1), `SECURITY.md`, this changelog, issue forms, a pull request template and
  `.github/FUNDING.yml`.
- A project website in `site/`, deployed to GitHub Pages.

### Changed

- Renamed the project to `ticket-to-pull-request`.
- The short-form rules in `.claude/rules/` and `GLOSSARY.md` are now the project's own standards,
  replacing the Confluence mirror and its sync workflow.

[Unreleased]: https://github.com/simpleHacker0893/ticket-to-pull-request/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/simpleHacker0893/ticket-to-pull-request/releases/tag/v0.1.0
