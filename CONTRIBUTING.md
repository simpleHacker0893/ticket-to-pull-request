# Contributing to ticket-to-pull-request

Thanks for helping. Questions, bugs and ideas go to
[Issues](https://github.com/simpleHacker0893/ticket-to-pull-request/issues). Security problems do
not: see [SECURITY.md](SECURITY.md). Everyone taking part follows the
[Code of Conduct](CODE_OF_CONDUCT.md).

## Where to start

Pick an issue labelled
[`good first issue`](https://github.com/simpleHacker0893/ticket-to-pull-request/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22).
Comment on it before you start so two people do not do the same work. For anything larger, open an
issue first and agree the approach.

## Prerequisites

- Node.js 20 or later, and npm. This repo uses npm workspaces; do not introduce pnpm or yarn.
- Python 3.10 or later with `uv` or `pipx`, used by `npm run setup` to install Graphify (see [docs/INSTALL.md](docs/INSTALL.md)).
- Claude Code or Kiro, if you want to run the agents.

## Setup

```bash
npm install
npm run setup
```

## Everyday commands

| Command | What it does |
| --- | --- |
| `npm run dev` | API (port 3001) and web app (port 3000) together |
| `npm run check` | Typecheck and API tests. Run before every commit. |
| `npm run test:watch -w @starter/api` | TDD loop for the API |
| `npm run e2e` | Playwright end-to-end tests. Run for every UI change. Needs `npx playwright install chromium` once. |

## How we work

- **Test first.** Write the failing test, show it fail, then write the code. Test behavior through
  the public interface: HTTP for the API, the rendered page for the web app. A bug fix starts with a
  test that reproduces the bug. Never delete or weaken a test to make it pass.
- **Branches.** `feature/KEY-123-short-name` or `fix/KEY-123-short-name`, where `KEY-123` is the
  ticket or issue key. Keep branches short-lived and rebase on `main` before opening the pull request.
- **Commits.** Start every message with the ticket key, e.g. `KEY-123 add priority filter`.
- **Never push to `main`.** It is protected; every change arrives through a pull request.
- **Standards.** The rules in [`.claude/rules/`](.claude/rules/) apply to humans and agents alike:
  TypeScript strict with no `any`, API errors as `{ "error": "message" }`, an ADR in
  [`docs/adr/`](docs/adr/) for any decision that is costly to reverse, and no secrets in the repo.
  Agents never read or edit `.env`, and nobody commits it.

## Pull requests

1. Run `npm run check` (and `npm run e2e` for UI changes) and make sure both pass.
2. Open a pull request against `main` and fill in the template.
3. Review: under 200 changed lines needs one reviewer; 200 or more needs two, one from another squad where the team has more than one.
4. Pull requests are squash-merged once CI is green and review is approved.

## Adding an agent

Agents are markdown files in `.claude/agents/<name>.md`: frontmatter with `name` and a
`description` written as "use when...", then the system prompt. Say what the agent owns, what it must
not touch, which handoff file it writes and what "done" means. See
[docs/TEAM-AGENTS.md](docs/TEAM-AGENTS.md) for the full walkthrough.

## Adding a skill

1. Create `.claude/skills/<name>/SKILL.md`.
2. Run `npm run sync:skills` to regenerate the Kiro mirror in `.kiro/`. Never edit `.kiro/` by hand.
3. Bundled third-party skills are not hand-edited: update them with their own installers and review
   the diff. See [THIRD-PARTY.md](THIRD-PARTY.md).

## License

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).
Opening a pull request confirms that:

- you wrote the contribution, or you have the right to submit it under the MIT License. Code that
  belongs to an employer or a client needs their permission;
- any third-party code or content you add uses a license compatible with MIT (such as MIT, BSD,
  ISC or Apache-2.0), keeps its copyright and license notices, and is listed in
  [THIRD-PARTY.md](THIRD-PARTY.md). Do not add code under GPL, AGPL or other copyleft or
  non-commercial licenses, or code with no license;
- you have not removed or changed the copyright or license notices of existing code.
