# 0002: The repo owns its standards; no Confluence mirror

- **Status:** Accepted
- **Date:** 2026-12-09
- **Ticket:** OSS-1

## Context
Team standards, branching rules, glossary and PRD used to be mirrored from Confluence into
`docs/confluence/` by a sync script and a scheduled workflow, then distilled into short rules. An
open-source project has no shared Confluence space, and the mirrored pages were not ours to publish.

## Decision
Remove the mirror, `scripts/sync-confluence.mjs`, the `sync-confluence` skill and its workflow. The
short-form rules in `.claude/rules/` and the terms in `GLOSSARY.md` are now the source of truth,
changed by pull request. The Atlassian MCP connector stays for Jira, and agents may still read a wiki
page that a ticket links.

## Consequences
- One place to change a rule, reviewed like code; no secrets or schedule needed for a sync.
- A team that keeps standards in a wiki must copy changes into `.claude/rules/` by hand, or bring
  back a sync of their own.
- The rules carry less reasoning than full pages did; a gap is named in the handoff and fixed by a
  rule change.

## Rollback
Restore the removed files from the commit before OSS-1 and re-add the `sync:confluence` script.
