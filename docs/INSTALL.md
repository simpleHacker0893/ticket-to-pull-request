# Install guide: Claude Code

Commands were checked against each tool's own documentation on 13 November 2026. These tools move
fast: if a command fails, check the linked source before anything else.

**You need:** Claude Code (current version), Node 20+, Python 3.10+, git, and browser access to
Jira, Miro, Slack and Figma.

## 1. Clone and trust the repo

```bash
git clone <this repo> && cd agentic-starter
npm install
claude            # accept the "trust this folder" prompt
```

Trusting the folder activates `.claude/settings.json`: the team plugins, the permission rules and
the `.env` guard hook. If a plugin shows as "enabled but not installed", install it in step 2.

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
and where to save docs. Source: https://github.com/mattpocock/skills

> Do not also install Superpowers and the full ECC pack. All three ship planning, TDD and review
> skills; overlapping descriptions make Claude pick the wrong one. See "Optional packs" below.

## 3. Browser testing: Playwright CLI

Playwright recommends its CLI plus skills, rather than the MCP server, for coding agents because it
uses far less context.

```bash
npm install -g @playwright/cli@latest
playwright-cli install --skills
npx playwright install chromium        # browsers for `npm run e2e`
```

Source: https://github.com/microsoft/playwright-cli

## 4. Frontend design: Impeccable

```bash
npx impeccable install      # from the repo root; choose Claude Code, project scope
```

Then in Claude Code: `/impeccable init`. Daily commands: `/impeccable critique`, `/impeccable audit`,
`/impeccable polish`. Source: https://impeccable.style

## 5. MCP servers and connectors

| System | Command | Then |
| --- | --- | --- |
| Jira (Atlassian) | Already in `.mcp.json`. Manual: `claude mcp add --transport http atlassian https://mcp.atlassian.com/v2/mcp` | `/mcp` → sign in |
| Miro | Already in `.mcp.json`. Manual: `claude mcp add --transport http miro https://mcp.miro.com` | `/mcp` → sign in; give board URLs in prompts |
| Slack | `claude plugin install slack@claude-plugins-official` | `/mcp` → sign in |
| Figma | `claude plugin install figma@claude-plugins-official` | `/mcp` → sign in; give frame URLs in prompts |

For Figma use the plugin **or** `claude mcp add --transport http figma https://mcp.figma.com/mcp`,
never both, or every Figma tool appears twice.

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
path in https://github.com/excalidraw/excalidraw-mcp, then:

```bash
claude mcp add --transport http excalidraw <endpoint>
```

It was built to render inside chat apps; in a terminal, ask it to export and return the shareable
link. Mermaid needs no install and is the default here (see the `diagrams` skill).

## 6. Confluence: standards, glossary and PRD

The Atlassian server from step 5 already reaches Confluence, so `/sync-confluence` works once you
are signed in. To use the faster script, or to run it in CI, create an Atlassian API token and set:

```bash
export CONFLUENCE_BASE_URL=https://your-site.atlassian.net/wiki
export CONFLUENCE_EMAIL=you@company.com
export CONFLUENCE_API_TOKEN=...          # never commit this
npm run sync:confluence
```

Setup and the full flow: [CONFLUENCE](CONFLUENCE.md).

## 7. Codebase map: Graphify (optional)

```bash
pipx install graphifyy        # yes, two y's: that is the real package name today
graphify install --project    # writes the skill and hooks into this repo so the team can commit them
```

Then in Claude Code: `/graphify .` and open `graphify-out/graph.html`.
Source: https://graphify.com

## 8. Verify

Inside Claude Code, in this repo:

- [ ] `/plugin` lists mattpocock-skills, slack and figma as enabled
- [ ] `/mcp` shows atlassian, miro, slack and figma as connected
- [ ] `/agents` lists the twelve team agents
- [ ] Typing `/` shows `ship-ticket`, `sync-confluence`, `api-endpoint`, `verify-ui`, `diagrams`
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
