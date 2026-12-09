# Install guide: Claude Code

Commands were checked against each tool's own documentation, and run on Windows 11 on
16 November 2026. These tools move fast: if a command fails, check the linked source before
anything else.

**You need:** Claude Code (current version), Node 20+, Python 3.10+, `uv` (or `pipx`), git, and
browser access to Jira, Miro, Slack and Figma. `gh` (GitHub CLI) is optional but lets agents open
pull requests.

**What you get, and how it arrives**

| Tool | What it adds | How it arrives |
| --- | --- | --- |
| Matt Pocock skills | The ticket-to-PR workflow you drive | Team plugin, accepted in step 1 |
| Ponytail | Always-on rules to write less code | Team plugin, accepted in step 1 |
| Playwright CLI | A real browser for agents | `npm run setup` installs it; its skill ships in the repo |
| UI UX Pro Max | Design systems for frontend work | Ships in the repo; needs Python 3 |
| Impeccable | Design critique and polish | You install it in step 5 |
| Jira, Confluence, Miro, Slack, Figma | Your work systems | Sign in at step 6 |
| Graphify | A queryable map of the codebase | `npm run setup` installs it; its skill and hooks ship in the repo |

## 1. Clone, set up, trust the repo

```bash
git clone <this repo> && cd agentic-starter
npm install
npm run setup      # installs Playwright CLI and Graphify, builds the code graph, reports what is missing
claude             # accept "trust this folder", then accept the team plugins
```

`npm run setup` is safe to re-run. `npm run setup -- --dry-run` shows what it would do first. It
exits non-zero while anything is `MISSING`, so it also works as a check.

Trusting the folder activates `.claude/settings.json`: the team plugins (Matt Pocock skills,
Ponytail, Slack, Figma), the permission rules, the `.env` guard and the Graphify hooks. If a plugin
shows as "enabled but not installed", install it by hand in steps 2, 3 or 6.

**Windows:** `winget install Python.Python.3.12` and `winget install astral-sh.uv`, then open a new
terminal so `PATH` picks them up before `npm run setup`. Turn off the Microsoft Store `python`
alias (Settings → Apps → Advanced app settings → App execution aliases) if `python --version`
opens the Store.

## 2. Workflow skills (pick ONE primary pack)

The team standard is Matt Pocock's skills: small, composable, and you invoke them yourself.

```bash
claude plugin install mattpocock-skills@claude-plugins-official
```

Then inside Claude Code, once per repo:

```
/setup-matt-pocock-skills
```

It asks for your issue tracker (describe Jira through the Atlassian MCP server), your triage labels
and where to save docs. Tell it that `GLOSSARY.md` is the glossary and new terms go in its
"Proposed in this repo" table. Source: https://github.com/mattpocock/skills

> Do not also install Superpowers and the full ECC pack. All three ship planning, TDD and review
> skills; overlapping descriptions make Claude pick the wrong one. See "Optional packs" below.

## 3. Ponytail: write less code

Ponytail is an always-on rule set that makes the agent reuse what already exists (your code, the
standard library, the platform) before writing anything new. It does not cut validation, security
or accessibility. Its marketplace is declared in `.claude/settings.json`, so accepting the team
plugins in step 1 should offer it. By hand, inside Claude Code, as two separate prompts:

```
/plugin marketplace add DietrichGebert/ponytail
/plugin install ponytail@ponytail
```

| Command | Use |
| --- | --- |
| `/ponytail lite`, `full`, `ultra`, `off` | Set how hard it pushes back on extra code |
| `/ponytail-review` | Review a diff for code that did not need to exist |
| `/ponytail-debt` | List the shortcuts it deferred, so "later" is tracked |
| `/ponytail-help` | Quick reference |

It runs two small Node hooks, so `node` must be on your PATH. Install only from
https://github.com/DietrichGebert/ponytail; there are many forks.

## 4. Browser testing: Playwright CLI

Playwright recommends its CLI plus skills, rather than the MCP server, for coding agents because it
uses far less context. `npm run setup` already installs the CLI, and the skill ships in
`.claude/skills/playwright-cli/`.

```bash
npm install -g @playwright/cli@latest  # done by npm run setup
npx playwright install chromium        # browsers for `npm run e2e`, once per machine
```

`playwright-cli` writes a per-machine `.playwright/cli.config.json` (it picks Edge or Chrome on your
machine); that file is git-ignored. Source: https://github.com/microsoft/playwright-cli

## 5. Frontend design: UI UX Pro Max and Impeccable

Two skills with different jobs. Use both if you build UI.

**UI UX Pro Max** generates a design system for what you are building: style, palette, type
pairing and UX rules, drawn from a searchable catalogue. It ships in `.claude/skills/ui-ux-pro-max/`
and needs only Python 3. It activates when you ask for UI work:

```
Design a filter control for the task board that matches our tokens
```

To install or update it in another repo: `npm install -g uipro-cli`, then `uipro init --ai claude`
from the repo root (`uipro update` later). Source: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill

**Impeccable** critiques and polishes what was built.

```bash
npx impeccable install      # from the repo root; choose Claude Code, project scope
```

Then in Claude Code: `/impeccable init`. Daily commands: `/impeccable critique`, `/impeccable audit`,
`/impeccable polish`. Source: https://impeccable.style

A good order: UI UX Pro Max to choose the design system, build, `verify-ui` to see it in a browser,
then `/impeccable critique`. Our tokens in `apps/web/app/globals.css` still win over any suggestion.

## 6. MCP servers and connectors

| System | Command | Then |
| --- | --- | --- |
| Jira and Confluence (Atlassian) | Already in `.mcp.json`. Manual: `claude mcp add --transport http atlassian https://mcp.atlassian.com/v2/mcp` | `/mcp` → sign in |
| Miro | Already in `.mcp.json`. Manual: `claude mcp add --transport http miro https://mcp.miro.com` | `/mcp` → sign in; give board URLs in prompts |
| Slack | `claude plugin install slack@claude-plugins-official` | `/mcp` → sign in |
| Figma | `claude plugin install figma@claude-plugins-official` | `/mcp` → sign in; give frame URLs in prompts |

**One route per system.** If your claude.ai account already has the Atlassian, Miro, Slack or Figma
connector, Claude Code loads it too, and installing the plugin or project server as well makes
every tool appear twice. Use one: either skip that plugin, or decline the `.mcp.json` server when
Claude Code asks. For Figma likewise use the plugin **or** `claude mcp add --transport http figma
https://mcp.figma.com/mcp`, never both.

Your Atlassian and Slack admins may need to approve MCP access for the organisation first.

### AWS (optional, per person)

The AWS MCP Server signs requests with your own IAM credentials through a local proxy. Use a
**read-only** role for agent work.

```bash
claude mcp add-json aws-mcp --scope user \
'{"command":"uvx","args":["mcp-proxy-for-aws@latest","https://aws-mcp.us-east-1.api.aws/mcp","--metadata","AWS_REGION=<your-region>"]}'
```

Needs `uv` and working AWS CLI credentials. A Frankfurt endpoint also exists
(`aws-mcp.eu-central-1.api.aws`). Check the proxy version and options at
https://github.com/aws/mcp-proxy-for-aws

### Excalidraw (optional)

Excalidraw publishes a remote MCP server at `https://mcp.excalidraw.com`. Confirm the exact endpoint
path in https://github.com/excalidraw/excalidraw-mcp, then
`claude mcp add --transport http excalidraw <endpoint>`. Mermaid needs no install and is the default
here (see the `diagrams` skill).

## 7. Confluence: standards, glossary and PRD

The Atlassian server from step 6 already reaches Confluence, so `/sync-confluence` works once you
are signed in. To use the faster script, or to run it in CI, create an Atlassian API token and set:

```bash
export CONFLUENCE_BASE_URL=https://your-site.atlassian.net/wiki
export CONFLUENCE_EMAIL=you@company.com
export CONFLUENCE_API_TOKEN=...          # never commit this
npm run sync:confluence
```

Setup and the full flow: [CONFLUENCE](CONFLUENCE.md).

## 8. Graphify: a map of the codebase

Graphify builds a knowledge graph of the repo so agents query the graph instead of grepping and
re-reading files. The skill, its hooks and its `CLAUDE.md` section already ship in this repo; each
engineer needs the command-line tool and a local graph. `npm run setup` does both. By hand:

```bash
uv tool install graphifyy        # or: pipx install graphifyy   (two y's is the real package name)
npm run graph                    # = graphify update .   builds graphify-out/ from code, no model calls
```

| You run | You get |
| --- | --- |
| `npm run graph` | `graphify-out/graph.html` (open in a browser), `GRAPH_REPORT.md`, `graph.json` |
| `graphify query "how is a task created"` | The few nodes and files that answer it |
| `graphify path "TaskBoard" "TaskStore"` | How two things are connected |
| `/graphify .` in Claude Code | A richer graph that also reads docs, using the model |

Good to know:
- The hooks call `graphify` from your `PATH` before search and read tools. If the command is
  missing you will see hook errors (they do not block the tool); install it or run `npm run setup`.
- `graphify-out/` is in `.gitignore`, so everyone builds their own graph in a few seconds.
- To add Graphify to another repo: `graphify claude install` (writes the `CLAUDE.md` section and
  hooks) and `graphify install --platform claude` (the skill). Check the hook commands it writes:
  they contain an absolute path to your machine; replace it with plain `graphify` before committing.

Source: https://github.com/Graphify-Labs/graphify

## 9. Verify

Inside Claude Code, in this repo:

- [ ] `npm run setup` ends with every line marked ok
- [ ] `/plugin` lists mattpocock-skills, ponytail, slack and figma as enabled
- [ ] `/mcp` shows atlassian, miro, slack and figma as connected (once each)
- [ ] `/agents` lists the thirteen team agents
- [ ] Typing `/` shows `ship-ticket`, `sync-confluence`, `ui-ux-pro-max`, `graphify` and `playwright-cli`
- [ ] `/ponytail-help` answers
- [ ] `graphify query "how is a task created"` returns nodes from `apps/api/src/tasks.ts`
- [ ] `npm run sync:confluence -- --status` reports every page as fresh
- [ ] "What is the status of <a real ticket key>?" returns the Jira ticket
- [ ] Asking Claude to edit `.env` is blocked by the hook
- [ ] `/context` shows how much each piece costs; nothing surprising

## Optional packs

Trial these on one squad before adopting them team-wide.

**Superpowers** — a complete methodology (brainstorm, plan, TDD, subagent execution, review) that
activates on its own. An alternative to the Matt Pocock pack, not an addition.

```
/plugin install superpowers@claude-plugins-official
```

**ECC (Everything Claude Code)** — a very large collection. Take the rule packs, not the whole
plugin. Plugins cannot ship rules, so these are copied by hand:

```bash
git clone https://github.com/affaan-m/ECC.git && cd ECC
mkdir -p ~/.claude/rules/ecc
cp -R rules/common ~/.claude/rules/ecc/
cp -R rules/typescript ~/.claude/rules/ecc/
```

Full plugin, if you want it: `/plugin marketplace add https://github.com/affaan-m/ECC` then
`/plugin install ecc@ecc`. Install only from that repository; its README warns that mirrors may
carry malware.

## Before installing anything else

A skill is instructions your agent will follow with your permissions; a plugin can add hooks that
run commands. Before adding one:

1. Install from the author's own repository or the official marketplace, and check the name
   character by character.
2. Read the `SKILL.md` and any hook scripts. They are short.
3. Prefer project scope and a pull request, so a teammate reviews what the whole team will run.
4. Give MCP servers the least access that works: read-only AWS, and no blanket approval of Slack
   or Jira write actions.

What is already bundled, with sources and licences, is listed in [THIRD-PARTY.md](../THIRD-PARTY.md).
