# Install guide: Kiro

Kiro reads the same open `SKILL.md` format as Claude Code, so the team skills work in both. Claude
Code plugins and `.claude/agents/` files do not carry over.

## What maps to what

| Claude Code | Kiro | In this repo |
| --- | --- | --- |
| `CLAUDE.md` | `.kiro/steering/*.md` with `inclusion: always` | `.kiro/steering/project.md` (generated) |
| `.claude/rules/*.md` with `paths:` | Steering with `inclusion: fileMatch` | `.kiro/steering/api.md`, `web.md`, `testing.md` (generated) |
| `.claude/skills/<name>/SKILL.md` | `.kiro/skills/<name>/SKILL.md` | Copied by the sync script |
| `.mcp.json` | `.kiro/settings/mcp.json` | Jira, Miro, Figma |
| `.claude/agents/*.md` | `.kiro/agents/` (Kiro's own format) | Not generated; port by hand |
| Plugins | Powers | Install from the Kiro panel |
| Hooks in `settings.json` | `.kiro/hooks/` | Not generated |

## Steps

1. Open the repo in Kiro (IDE or CLI) and trust the workspace. Until you do, Kiro does not load the
   workspace's steering, skills or MCP servers.
2. Keep Kiro in step with the Claude Code files whenever skills or rules change:

   ```bash
   npm run sync:skills
   ```

   Claude Code files are the source of truth. Do not edit the generated files in `.kiro/`.
3. Sign in to the MCP servers from Kiro's MCP panel (Jira, Miro, Figma).
4. Third-party skill packs: install the editable copies with the skills CLI, which supports Kiro:

   ```bash
   npx skills@latest add mattpocock/skills -a kiro-cli
   npx skills@latest add obra/superpowers -a kiro-cli
   ```

   Include `setup-matt-pocock-skills` when asked which skills to take. Update later with
   `npx skills@latest update`.
5. Playwright CLI works the same way: `playwright-cli install --skills agents` writes the skill to
   `.agents/skills/`; copy it to `.kiro/skills/` if Kiro does not pick it up.
6. If you use a **custom** Kiro agent, add the skills to its resources:
   `"resources": ["skill://.kiro/skills/**/SKILL.md"]`. The default agent loads them automatically.

## Check before you rely on it

- The generated steering front matter uses `inclusion` and `fileMatchPattern`. Confirm both keys
  against the Steering page under https://kiro.dev/docs/ for your Kiro version.
- Remote MCP entries use `"url"`. Confirm against the MCP page under https://kiro.dev/docs/ (file locations: https://kiro.dev/docs/configuration/).
- For the role agents, follow the Custom agents page under https://kiro.dev/docs/ and copy each prompt body
  from `.claude/agents/`. Kiro's spec workflow (`.kiro/specs/`) covers much of what the
  product-manager and solution-architect agents produce; consider using specs for those two phases.
