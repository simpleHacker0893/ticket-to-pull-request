# OSS-1 Review

Reviewer: `code-reviewer` (independent). Diff: `git diff main...HEAD`: 56 files, +2392 / -560,
8 commits, all prefixed `OSS-1`. Branch `feature/OSS-1-open-source-readiness` follows
`.claude/rules/branching.md`.

There is no `02-design.md` for OSS-1. The brief puts the design work with devops and ui-ux, so this
review checks the diff against `01-brief.md`, `docs/tickets/OSS-1.md`, `CLAUDE.md` and `.claude/rules/`.

## `npm run check` (run by the reviewer)

```
> ticket-to-pull-request@0.1.0 check
> npm run typecheck && npm run test
> @starter/api@0.1.0 typecheck  -> tsc --noEmit   (ok)
> @starter/web@0.1.0 typecheck  -> tsc --noEmit   (ok)
> @starter/api@0.1.0 test       -> vitest run
 ✓ test/tasks.test.ts (11 tests)
 Test Files  1 passed (1)
      Tests  11 passed (11)
```

I did not run `npm run build` or `npm run e2e`; the coordinator runs those.

## What checks out

- **No app behaviour change.** `git diff main...HEAD -- apps e2e` is empty. No test was deleted or
  weakened. The only code changes are `scripts/setup.mjs` (the name string, the removed skill, and
  the INSTALL step number, which correctly moves from 8 to 7) and the removal of
  `scripts/sync-confluence.mjs` together with its `turndown` dependencies in `package.json` and
  `package-lock.json`.
- **Confluence removal is complete.** A grep of tracked files (excluding vendored skills and the
  lockfile) for `confluence`, `sync-confluence`, `sync:confluence`, `DOCS.md`, `turndown`,
  `agentic-starter` and `.last-check` finds only two hits, both intended: `CHANGELOG.md:42` and
  `docs/TEAM-AGENTS.md:119` ("Team wiki (for example Confluence)").
  - No agent, skill or `CLAUDE.md` is still told to read `docs/confluence/` or `docs/DOCS.md`.
  - `ship-ticket` Phase 0 no longer runs the status check.
  - `liaison` no longer preloads the deleted skill.
  - The INSTALL.md steps were renumbered, and the step references in `setup.mjs` match.
- **The Kiro mirror is in step.** `.kiro/skills/ship-ticket` is identical to the `.claude` source.
  `.kiro/steering/standards.md` matches `.claude/rules/standards.md` apart from the generated header.
  `.kiro/steering/project.md` matches the new `CLAUDE.md`.
- **Relative links resolve.** Every relative markdown link in `README.md`, `CONTRIBUTING.md`,
  `SECURITY.md`, `THIRD-PARTY.md`, `CHANGELOG.md`, `docs/*.md` and `docs/architecture/overview.md`
  resolves. The site's only relative assets, `favicon.svg` and `styles.css`, exist.
- **`pages.yml` is valid.**
  - Triggers: `push` to `main` and `workflow_dispatch`.
  - Permissions: `pages: write` and `id-token: write`, scoped to the workflow.
  - The `github-pages` environment and the step output `steps.deployment.outputs.page_url` are
    wired correctly.
  - Actions: `configure-pages@v5`, `upload-pages-artifact@v3` with `path: site`, and
    `deploy-pages@v4`.
- **The issue forms are valid.**
  - Top-level keys are correct, and every element has a unique `id`.
  - `render: shell` sits on a textarea, which is where it is allowed.
  - `config.yml` turns off blank issues and links to the private advisory form.
- **The LICENSE files are right.**
  - `LICENSE` is MIT, "Copyright (c) 2026 simpleHacker0893".
  - Each bundled skill (`graphify`, `playwright-cli`, `ui-ux-pro-max`) carries its upstream license.
  - The Graphify `NOTICE` and `LICENSE-MIT` are kept, which is a settled decision.
- **The facts I checked hold.**
  - The README's "11 tests" matches the test run.
  - "One orchestrator and twelve role agents" matches the 13 files in `.claude/agents/`.
  - `engines.node >=20` matches CONTRIBUTING and INSTALL.
  - The `.env` deny rules and the `protect-env.mjs` behaviour (Edit and Write, exit code 2, the
    `.env.example` exception) are described correctly.
  - I found no invented users, stars, testimonials or download counts.
- **The README covers the brief.**
  - Tagline, CI badge (pointing at the existing `ci.yml`), license badge and website link.
  - A "planned" Postgres roadmap, plus Contributing and License sections.

## Must fix

1. **`SECURITY.md:31` and `SECURITY.md:41-42` overstate the security gate.**
   - Line 31 says the repo puts "a security check in front of every pull request". In practice,
     `aws-security-engineer` runs only when the `ship-ticket` orchestrator decides the ticket
     touches security-relevant areas. No CI job runs it, and a contributor's pull request opened
     on GitHub gets no security review at all.
   - Line 42 says the agent "cannot edit code". `.claude/agents/aws-security-engineer.md:4` only
     sets `disallowedTools: Edit`. The agent still has `Write` and `Bash`, and only its prompt says
     it does not change code.

   A security policy must not claim controls that do not exist.

   Fix:
   - Line 31: "…and add a security review to the agent workflow for tickets that touch
     security-sensitive areas."
   - Retitle line 41 to "Security review in the agent workflow".
   - Line 42: "has no `Edit` tool and is instructed not to change code".
   - Add a sentence: "It is not a CI check; pull requests opened outside the agent workflow are
     reviewed by the maintainer."

2. **`SECURITY.md:31` and `SECURITY.md:35-36` say the controls "keep secrets out of [the agents']
   reach".** Only the `Read` tool is denied on three `.env` paths, and the hook covers
   `Edit`/`Write`. A `Bash` command such as `cat .env` is not blocked, and neither is any
   `.env.*` other than `.env.local` and `.env.production`.

   Fix: say "make it harder for agents to read or change `.env` files". Also add a sentence that
   `Bash` access is not restricted by these rules.

## Should fix / nits

1. **`site/index.html:184` contradicts the README.** The site's Liaison row still says "Stale
   docs, and after the PR". The README row was changed to "After the PR" (`README.md:98`), and the
   liaison no longer has a sync or staleness role.

   Fix: change the cell to "After the PR".

2. **`.claude/agents/product-manager.md:11` still requires a PRD.** It says "Name the PRD
   requirement ID the ticket serves" unconditionally. Since the PRD mirror is gone, most tickets,
   including the practice ticket `DEMO-1`, have no PRD.

   Fix: "If a PRD is linked, name the requirement ID the ticket serves; otherwise write 'PRD: none'.
   If the ticket contradicts it, say so and stop."

3. **`docs/TEAM-AGENTS.md:189` describes something that can no longer happen.** The DEMO-1
   walkthrough says "The liaison notes that PRD requirement R3 is now shipped". The repo no
   longer has a PRD, so there is no R3.

   Fix: "The liaison checks whether any doc needs an update (`docs-impact.md`) and drafts the
   stakeholder update for you to send."

4. **`CONTRIBUTING.md:48` tells humans not to touch `.env`.** "Never read or edit `.env`" sits
   under a bullet that applies "to humans and agents alike". But `.env.example:1` tells humans to
   copy it to `.env`.

   Fix: "Agents never read or edit `.env`; never commit it."

5. **`CLAUDE.md:1` heading.** It is `# Team Tasks (ticket-to-pull-request)`. Brief AC2 lists the
   `CLAUDE.md` heading among the names that must be `ticket-to-pull-request`.

   Fix: `# ticket-to-pull-request`, and keep "Team Tasks" in the first line as the demo app's
   name. Then run `npm run sync:skills` so `.kiro/steering/project.md` matches.

6. **`README.md:192` points at issues that do not exist.** It says "Follow progress in the issues
   labelled `neon-memory`". Under AC8, neither the label nor any issue exists until the maintainer
   approves. The label name also leans toward the Neon branding the brief rules out.

   Fix:
   - Text: "Issues for these milestones will be opened once the roadmap is approved."
   - Label: a neutral name such as `agent-memory`, used in the PR's proposed issues as well.

7. **`CONTRIBUTING.md:32` and `README.md:198` say "Run before every push".** `CLAUDE.md` and the
   README Quick start say "before every commit".

   Fix: pick one wording; "before every commit" matches the repo rules.

8. **`CONTRIBUTING.md:17-18`: the prerequisites leave out Python.** `npm run setup` installs
   Graphify with pip/uv, and `docs/INSTALL.md:7` lists Python 3.10+ and `uv`/`pipx`.

   Fix: add "Python 3.10+ and `uv` or `pipx` for `npm run setup`", or link to `docs/INSTALL.md`.

9. **`CHANGELOG.md:40-42` lists a removal in the first release.** A "Removed" section in the
   first public release describes something that was never released.

   Fix: move it under "Changed", e.g. "Team standards are maintained in the repo instead of being
   mirrored from an external wiki", or drop it.

10. **`CHANGELOG.md:44-45` and `SECURITY.md:5-8` refer to a release that does not exist yet.**
    The links point at tag `v0.1.0`, and SECURITY supports `0.1.x`. `git tag` is empty, so both
    links 404 until the maintainer tags `v0.1.0` on `main` after the merge.

    Fix: list "tag `v0.1.0` and publish the release" as a post-merge step in the PR description.

11. **`CODE_OF_CONDUCT.md:39` routes conduct reports to the security advisory form.** GitHub has no
    private messages, so the advisory form is the only private channel. But that form is built for
    vulnerabilities. This follows the settled "no email" decision.

    Note for the maintainer: accept this, or set up a dedicated private channel later.

12. **Names of third-party authors remain.**
    - `DietrichGebert/ponytail` (`.claude/settings.json:23`, `docs/INSTALL.md:73,85`,
      `THIRD-PARTY.md:32`).
    - "Matt Pocock" / `mattpocock` (INSTALL, INSTALL-KIRO, WORKFLOW, README:172, setup.mjs:75,
      THIRD-PARTY:31).

    These are public package and repository identifiers for dependencies, not former-employer
    references. Read literally, though, AC1 forbids "real people's names … other than the
    maintainer's".

    Fix: have the maintainer confirm that dependency attribution is allowed, and say so in the PR
    description next to the audit command.

13. **Not proven here; the coordinator must attach evidence in the PR.**
    - AC1: the audit grep (there is no PR description yet, so I could not run the exact command).
    - AC5: screenshots at 375px and 1280px, light and dark, and the automated accessibility check.
    - AC6: `npm run build` and `npm run e2e`.
    - AC7: the link checker run over `site/`.
    - AC8: the proposed milestones and issues.
    - Open questions 1-2 in the brief (the Pages source set to "GitHub Actions", the Sponsors
      profile live) are maintainer actions.

14. **Process.** The diff is 2392+/560- lines. Under `.claude/rules/standards.md` (Review), 200 or
    more changed lines need two reviewers, and this one counts as one. Most of the volume is
    license text and CSS, but the rule as written still applies; the maintainer should decide.

CHANGES REQUESTED

## Re-review (after 8e83039)

`npm run check`: typecheck for api and web passes; vitest has 1 file and 11 tests, all passed.

### Earlier must-fix items
1. **Resolved.** The security gate overstatement. `SECURITY.md:30-32` now says "a security review step in
   the agent workflow" and "not a sandbox". The bullet is retitled. It says "has no `Edit` tool and is
   told not to change code", which matches `aws-security-engineer.md:4`. It is tied to the
   `ship-ticket` workflow, which runs it conditionally (`ship-ticket/SKILL.md:26,43`). `SECURITY.md:49`
   adds "It is not a CI check".
2. **Resolved.** The claim that secrets are out of reach. The intro now says "make it harder… to read or
   change `.env` files". `SECURITY.md:51-54` lists the real limits. The deny rules cover the `Read`
   tool on three paths only, which matches `settings.json` deny. `Bash` is not blocked. The hook
   covers `Edit`/`Write` only, which matches the `Edit|Write` matcher and the
   `.env`/`.env.*`-except-`.env.example` logic in `protect-env.mjs`. Kiro has no hook, which is
   accurate because `.kiro/` has no hooks.

### New findings from the fix commit
**Must fix**
- `.github/workflows/pages.yml:10-11,18-24`: the `build` job now runs `actions/configure-pages@v5`
  with only `contents: read`. configure-pages calls the Pages API (GET `/repos/{owner}/{repo}/pages`),
  and that needs `pages: read`. Any scope left unlisted is `none`, so the first deploy on `main` will
  most likely fail with "Resource not accessible by integration". Fix: add `permissions: { contents:
  read, pages: read }` to the `build` job, or move `configure-pages` into `deploy`. Confirm on the
  first run.

**Note**
- `CODE_OF_CONDUCT.md:39`: the "Private contact requested" issue publicly shows that someone wants to
  report a conduct problem. It is acceptable under the no-email decision. The maintainer may prefer a
  dedicated channel later.
- `SECURITY.md:46`: one line runs past the wrap width of the surrounding text. This is cosmetic.
- `ci.yml:6-7` `contents: read`, the `deploy` job permissions, `persist-credentials: false`, and the
  rollback comment in `pages.yml` are all correct. ADRs 0001 and 0002 are clear and in scope.
  0002 has a rollback section. `CLAUDE.md` and `.kiro/steering/project.md` match line for line
  below the generated header. No leftover `sync-confluence` or `docs/confluence` references remain
  outside the ADR.
- The earlier should-fix and note items 10-14 still stand as PR-description and maintainer actions.

CHANGES REQUESTED

### Coordinator follow-up

The re-review must-fix (`pages: read` for the build job) was applied in "OSS-1 grant pages read to the Pages build job". It can only be proven by the first Pages run on `main` after merge.
