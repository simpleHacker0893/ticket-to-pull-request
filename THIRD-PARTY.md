# Third-party skills and tools

Skills are instructions our agents follow with our permissions, so everything bundled here was read
before it was committed. Update a bundled skill with its own installer, review the diff, and open a
pull request; do not hand-edit the copies. `.kiro/skills/` is generated from `.claude/skills/` by
`npm run sync:skills`.

The bundled skills keep their own licenses: Apache-2.0 for Graphify and Playwright CLI, MIT for
UI UX Pro Max. Each skill folder carries its upstream `LICENSE`, and a `NOTICE` where the upstream
has one (Graphify also keeps the `LICENSE-MIT` its `NOTICE` refers to). The rest of this repo is
MIT licensed: see [`LICENSE`](LICENSE).

## Bundled in this repo

| Skill | Path | Version | Installed with | Source | License |
| --- | --- | --- | --- | --- | --- |
| Graphify | `.claude/skills/graphify/` | 0.9.111 | `graphify install --platform claude`, copied into the repo; hooks and the `CLAUDE.md` section from `graphify claude install` | https://github.com/Graphify-Labs/graphify | Apache-2.0 |
| Playwright CLI | `.claude/skills/playwright-cli/` | 0.1.24 | `playwright-cli install --skills` | https://github.com/microsoft/playwright-cli | Apache-2.0 |
| UI UX Pro Max | `.claude/skills/ui-ux-pro-max/` | 2.2.3 | `uipro init --ai claude` | https://github.com/nextlevelbuilder/ui-ux-pro-max-skill | MIT |

Local changes we made to what the installers wrote:
- Graphify's hooks in `.claude/settings.json` call `graphify` from `PATH` instead of the absolute path
  to the installing engineer's machine.
- Playwright CLI's `.playwright/cli.config.json` is git-ignored: it records the installing machine's
  browser channel.

## Installed per engineer, not bundled

| Tool | How | Source |
| --- | --- | --- |
| Matt Pocock skills | Team plugin, `mattpocock-skills@claude-plugins-official` | https://github.com/mattpocock/skills |
| Ponytail | Team plugin, `ponytail@ponytail` (marketplace declared in `.claude/settings.json`) | https://github.com/DietrichGebert/ponytail |
| Slack, Figma | Team plugins from `claude-plugins-official` | https://github.com/anthropics/claude-plugins-official |
| Impeccable | `npx impeccable install` | https://impeccable.style |
| `graphify` CLI | `uv tool install graphifyy` | https://github.com/Graphify-Labs/graphify |
| `playwright-cli` | `npm install -g @playwright/cli@latest` | https://github.com/microsoft/playwright-cli |
