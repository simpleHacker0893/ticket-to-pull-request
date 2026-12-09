# OSS-1 Brief: Open-source readiness

> Approved by the maintainer in the session that opened OSS-1; brief gate skipped.

**Source:** `docs/tickets/OSS-1.md`. **PRD requirement:** none. `docs/confluence/` holds no PRD
(only `.last-check`), and this is a repository-level task, not a product feature. Nothing in it
conflicts with a product requirement.

## User problem
The maintainer wants `ticket-to-pull-request` to be a public repo that reads as a clean, original
open-source project. Today it still has traces of its internal origins and lacks the license,
community files and Sponsors setup that an open-source sponsorship program checks for (OSI license,
active development, GitHub Sponsors).

## Settled decisions (from the ticket, not reopened)
MIT license, 2026, holder `simpleHacker0893`. Contact through GitHub private vulnerability
reporting and Issues, with no email in the repo. Workspaces keep `@starter/*`; only the root package
is renamed. The Confluence mirror and sync workflow are removed; the Atlassian MCP connector (Jira)
stays; `.claude/rules/` and `GLOSSARY.md` become the repo's own standards.
`your-site.atlassian.net` is an allowed placeholder. No history rewrite, no force-push, no Neon
branding. Delivered as one pull request against `main`, reviewed and merged by the maintainer.

## Acceptance criteria
1. Run from the repo root, with vendored skill data and the lockfile excluded, this command returns
   no lines except `your-site.atlassian.net` placeholders:
   `grep -rIn -i -E "supply ?chain ?wise|scwise|\bwfp\b|wfp-[0-9]+|kenya|donor|mombasa|atlassian\.net|miro\.com/app/board|sharepoint" .`
   A review of the working tree finds no former employer, client or internal project names, internal
   Jira keys, or real people's names or emails other than the maintainer's.
2. Every name a reader sees (README title, root `package.json` name, site title, CLAUDE.md heading)
   is `ticket-to-pull-request`, and the README and site show the tagline
   "From Jira ticket to reviewed pull request with a team of AI agents."
3. These files exist: `LICENSE` (MIT, 2026, `simpleHacker0893`), `.github/FUNDING.yml`,
   `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md` (Contributor Covenant 2.1), `SECURITY.md`, `CHANGELOG.md`
   with a `0.1.0` entry, issue templates under `.github/ISSUE_TEMPLATE/` and
   `.github/pull_request_template.md`. Each bundled skill folder under `.claude/skills/` that came
   from upstream contains that upstream's license file.
4. The README has a CI badge and a license badge, a link to the website, a roadmap section marking
   shared agent memory on Postgres as "planned", and Contributing and License sections.
5. `site/` contains only plain HTML and CSS. A screenshot at 375px and 1280px width, in light and
   dark color schemes, shows a readable layout. An automated accessibility check reports no
   violations. `.github/workflows/pages.yml` deploys `site/` to GitHub Pages and triggers on
   `push` to `main` and on `workflow_dispatch`.
6. `npm run check`, `npm run build` and `npm run e2e` pass. The diff deletes or weakens no test, and
   changes no code behaviour beyond the rename and the Confluence removal.
7. A link checker run over the README and `site/` reports every relative link as resolving.
8. The pull request description lists proposed roadmap milestones and issues; none exist on GitHub
   until the maintainer approves them.

## Out of scope
- Publishing any package to npm.
- Building shared agent memory on Postgres (roadmap entry only).
- Neon logo, "Sponsored by" text or any Neon branding.
- Rewriting git history or force-pushing.
- Renaming the `@starter/*` workspaces or changing app behaviour.
- Removing the Atlassian MCP connector or Jira support.
- Creating milestones or issues before approval.

## Smallest version worth shipping
The full checklist in one pull request: the program needs license, Sponsors, clean origin and
visible active development together, so a partial pull request does not make the repo eligible.

## Roles
- Needed: senior-engineer (scrub, rename, Confluence removal, community files), devops-engineer
  (`pages.yml`, CI badge, removal of `confluence-sync.yml`), ui-ux-designer (site spec and review
  for responsiveness, light and dark, accessibility), code-reviewer (diff against this brief and
  the audit command), security engineer for a short review of `SECURITY.md` and that no personal
  data or secrets remain.
- Not needed: backend-engineer, frontend-engineer (`site/` is static, not `apps/web`),
  data-engineer, aws-solutions-architect, solution-architect, liaison.

## Open questions
1. Website URL: is it the default GitHub Pages address for `simpleHacker0893/ticket-to-pull-request`,
   or a custom domain? The README link and any `CNAME` depend on it.
2. Pages source must be set to "GitHub Actions" and the Sponsors profile must be live for
   `FUNDING.yml` to show; the maintainer has to do both in GitHub settings. Are they done?
3. Which skill folders are upstream-bundled? `graphify`, `playwright-cli` and `ui-ux-pro-max` look
   third-party and carry no license file today. The maintainer should confirm the list and each
   upstream source, and say what to do if an upstream has no OSI license (drop the skill or keep it).
