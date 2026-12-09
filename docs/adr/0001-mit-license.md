# 0001: License the project under MIT

- **Status:** Accepted
- **Date:** 2026-12-09
- **Ticket:** OSS-1

## Context
The repo is public and is meant to be copied into other teams' projects. Open-source programs
require an OSI-approved license. Every contribution is licensed under whatever we pick, so changing
it later needs every contributor's agreement.

## Decision
License the project under MIT, copyright 2026 simpleHacker0893 (`LICENSE`). Bundled third-party
skills keep their own licenses (Apache-2.0 for Graphify and Playwright CLI, MIT for UI UX Pro Max),
and each skill folder carries its upstream `LICENSE` and `NOTICE` where one exists
(`THIRD-PARTY.md`).

## Consequences
- Anyone can copy the agents, rules and skills into their own repo, including closed-source ones.
- MIT has no patent grant, unlike Apache-2.0. That is acceptable for prompts, docs and a small
  demo app.
- Contributions arrive under MIT with no contributor license agreement.
