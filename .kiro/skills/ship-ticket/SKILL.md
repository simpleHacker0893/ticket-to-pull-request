---
name: ship-ticket
description: Team workflow that takes one ticket from brief to pull request by delegating to the role subagents. Use only when the user asks to ship, run or orchestrate a ticket, for example "/ship-ticket DEMO-1".
---
# Ship a ticket with the team

You are coordinating. Do not write product code yourself; delegate it. The ticket key is whatever
the user gave after the command. If there is none, ask for it.

Subagents do not see each other's conversations. The only shared memory is the folder
`docs/handoffs/<KEY>/`. Every phase reads the earlier files there and writes its own.

## Phase 0 — Intake (you)
- Read the ticket: use the Jira (Atlassian) tools if connected, otherwise `docs/tickets/<KEY>.md`.
- Run `npm run sync:confluence -- --status`. If anything is stale or never synced, ask `liaison`
  to sync before any design work, so every role works from current standards and PRD.
- Create branch `feature/<KEY>-short-name` and the folder `docs/handoffs/<KEY>/`.

## Phase 1 — Why and what (`product-manager`)
Output `01-brief.md`: the user problem, acceptance criteria as testable statements, what is out of scope.
**Stop and show the brief to the human. Continue only after they approve it.**

## Phase 2 — Design (run in parallel)
- `solution-architect` → `02-design.md`: affected modules, the API contract, a Mermaid diagram, risks.
- `ui-ux-designer` → `03-ux.md`: states, copy, accessibility notes, the Figma frame if one was given.
- `aws-solutions-architect` → `04-infra.md`, **only** if the ticket changes infrastructure, IAM, cost or deployment.
- `data-engineer` → `05-data.md`, **only** if the ticket changes stored data, schemas or migrations.
- `aws-security-engineer` → `security-design.md`, **only** if the ticket touches auth, IAM, secrets,
  network exposure, personal data or new dependencies. Run it after the designs above exist.

Reconcile conflicts yourself. If two designs disagree, ask the human rather than choosing silently.

## Phase 3 — Build (run in parallel once `02-design.md` fixes the contract)
- `senior-engineer` → `build-plan.md` first: the slices, their owners and what runs in parallel.
- `backend-engineer` → API change, test first.
- `frontend-engineer` → UI change against the agreed contract.
- `devops-engineer` → pipeline or deployment change, only if `04-infra.md` calls for one.
Each writes a short `build-<role>.md`: what changed, how it was tested, anything left open.
- `senior-engineer` → `build-integration.md` last: proves frontend and backend work together.
  On a one-file change, skip the senior engineer and delegate straight to the owner.

## Phase 4 — Verify
- Run `npm run check` yourself and read the output.
- `code-reviewer` → `06-review.md` against the brief and the repo rules.
- `aws-security-engineer` → `security-review.md`, if it ran in Phase 2 or the diff touches its area.
  A BLOCKED verdict stops here until the human decides.
- Send every "must fix" back to the engineer who owns that code, then re-run the check.

## Phase 5 — Hand over
- Open a pull request whose body lists each acceptance criterion with its evidence.
- Comment the PR link on the ticket and move it to "In Review" if Jira is connected.
- `liaison` → `docs-impact.md` (what Confluence now needs) and `stakeholder-update.md` (a draft).
- Post to Slack or edit Confluence **only if the human asks**.

## Rules for the coordinator
- Skip roles the ticket does not need. A copy change does not need an AWS review.
- Give each subagent the ticket key, the handoff folder, and the exact file to produce.
- Never mark a criterion as met without a test result or a screenshot.
