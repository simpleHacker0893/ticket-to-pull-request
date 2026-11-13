---
name: sync-confluence
description: Pull the team's Confluence pages (standards, branching strategy, glossary, PRD) into docs/confluence and update the agent context that depends on them. Use when the user asks to sync or refresh docs from Confluence, or when the mirror is reported stale.
---
# Sync Confluence into the repo

Confluence is the source of truth. This is a one-way sync into the repo. Never edit a mirrored
file by hand, and never write to Confluence unless the human explicitly asks.

## 1. Mirror the pages
- Preferred: `npm run sync:confluence`. It needs `CONFLUENCE_EMAIL` and `CONFLUENCE_API_TOKEN`
  in the environment. Do not read `.env` to look for them.
- If the script reports missing credentials, use the Atlassian (Confluence) tools instead: for
  each entry in `docs/confluence/sources.json`, fetch the page by its `pageId` and write
  `docs/confluence/<key>.md` in the same shape as the existing files (same front matter keys,
  the "do not edit" comment, then the content as markdown). Update `sync-state.json` to match.
- If neither works, stop and say which credential or connection is missing.

## 2. See what changed
Run `git diff --stat docs/confluence` and read the newest entry in `docs/confluence/CHANGELOG.md`.
If nothing changed, report that and stop.

## 3. Update the context that depends on each changed page
The `feeds` field in `sources.json` says where each page is distilled.

| Kind | Update | How |
| --- | --- | --- |
| `rules` | The file in `feeds` under `.claude/rules/` | Rewrite only the lines the upstream change affects. Keep it under 30 lines, one rule per line, and update the version in the top comment. Do not add rules that are not in the source. |
| `glossary` | `GLOSSARY.md`, "From Confluence" table | Replace the table with the upstream terms. Move any term from "Proposed in this repo" that now exists upstream. |
| `prd` | Nothing is distilled | Summarise what changed in requirements and list open tickets that reference changed requirement IDs, using the Jira tools if connected. |

If an upstream change contradicts code that already exists, do not fix the code here. List it under
"Follow-up" in the summary so it becomes a ticket.

## 4. Keep the other tools in step
Run `npm run sync:skills` so Kiro steering matches the updated rules, then `npm run check`.

## 5. Hand over as a pull request
Branch `chore/confluence-sync-<date>`, one commit, and a pull request whose body has:
- **Changed pages** with old and new version numbers and a one-line summary of each change.
- **Context updated**: the rule, glossary or skill files you edited.
- **Follow-up**: contradictions with existing code, and affected tickets.

A human reviews this pull request. It changes how every agent on the team behaves.
