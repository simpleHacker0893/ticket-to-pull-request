# OSS-1: Open-source readiness

**Type:** Task  **Use this file when Jira is not connected.**

Make `ticket-to-pull-request` a clean, original, public open-source project that meets the Neon Open
Source Program checklist (public repo under an OSI-approved license, active development, GitHub
Sponsors), delivered as one pull request against `main`. The maintainer reviews and merges it.

## Decisions already made
- License: MIT, 2026, copyright holder `simpleHacker0893`.
- Contact: GitHub private vulnerability reporting and the Issues tab. No email in the repo.
- npm workspaces keep their `@starter/*` names. Only the root package is renamed.
- The Confluence mirror and sync workflow are removed. The Atlassian MCP connector (Jira) stays.
  The short-form rules in `.claude/rules/` and `GLOSSARY.md` become the repo's own standards.
- `your-site.atlassian.net` is an allowed placeholder.
- No git history rewrite, no force-push, no Neon logo or "Sponsored by" text.

## Acceptance criteria
1. The working tree has no references to a former employer, client or internal project, internal
   Jira keys, real Atlassian, Miro or SharePoint URLs, or real people's names or emails other than
   the maintainer's. This audit returns nothing (vendored skill data and the lockfile excluded):
   `grep -rIn -i -E "supply ?chain ?wise|scwise|\bwfp\b|wfp-[0-9]+|kenya|donor|mombasa|atlassian\.net|miro\.com/app/board|sharepoint" .`
   apart from `your-site.atlassian.net` placeholders.
2. The project is named `ticket-to-pull-request` wherever a reader sees a name, with the tagline
   "From Jira ticket to reviewed pull request with a team of AI agents."
3. The repo has an MIT `LICENSE`, `.github/FUNDING.yml`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`
   (Contributor Covenant 2.1), `SECURITY.md`, `CHANGELOG.md` with `0.1.0`, issue templates and a
   pull request template. Each bundled skill folder carries its upstream license.
4. The README has CI and license badges, a website link, a "planned" roadmap section for shared agent
   memory on Postgres, and Contributing and License sections.
5. A static site in `site/` (plain HTML and CSS, light and dark, responsive, accessible) is deployed
   to GitHub Pages by `.github/workflows/pages.yml` on pushes to `main` and on demand.
6. `npm run check`, `npm run build` and `npm run e2e` pass. No test is deleted or weakened, and code
   behaviour does not change beyond the rename and the Confluence removal.
7. Every relative link in the README and the site resolves.
8. Roadmap milestones and issues are proposed in the pull request and created only after approval.

## Out of scope
- Publishing to npm. Building the Postgres memory itself. Neon branding.
