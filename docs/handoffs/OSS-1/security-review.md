# OSS-1 security review

Branch `feature/OSS-1-open-source-readiness`, reviewed against `main` (`git diff main...HEAD`, 56 files,
+2392 / -560). Reviewer: `aws-security-engineer`. Scope is the one the brief sets out: secrets,
personal data, GitHub Actions, the static site and `SECURITY.md`. There is no `security-design.md`
for this ticket, and this change adds no AWS resources or IAM.

## What was checked and how

| Check | Method | Result |
| --- | --- | --- |
| Secrets in branch history | `betterleaks git --log-opts="main..HEAD" .` | No leaks |
| Secrets in all history (the repo is public, so all of it is exposed) | `betterleaks git --log-opts="--all" .` | No leaks |
| Secrets in the committed tree | `betterleaks dir` on a `git archive HEAD` export | No leaks |
| Secrets in the working directory | `betterleaks dir .` | 36 hits, all in git-ignored build output (`apps/web/.next/`, `graphify-out/cache/`). None are tracked, and they look like build hashes. No action needed. |
| Config files | Manual read of `.env.example`, `.mcp.json`, `.kiro/settings/mcp.json`, `.claude/settings.json` | No credentials. MCP entries are public vendor endpoints with OAuth and no tokens. `.env.example` holds only `API_PORT`. |
| Tenant identifiers in history | `git log --all -p` grep for `*.atlassian.net`, Slack, Figma and Miro board URLs | Only the placeholder `your-site.atlassian.net` |
| Repo secrets left over from the removed Confluence workflow | `gh api .../actions/secrets` (names only) | None remain |
| Emails in the tree | `git grep` on HEAD | None |
| Names in the tree | `git grep` for copyright, author and @-mentions | Only the maintainer, plus third-party attribution (see N4) |
| Private vulnerability reporting | `gh api .../private-vulnerability-reporting` | `enabled: true` |
| Default Actions token | `gh api .../actions/permissions/workflow` | `read`; cannot approve PRs |
| Pages | `gh api .../pages`, `.../environments/github-pages` | Built by a workflow, HTTPS enforced, deploys only from `main` |
| Dependencies | `npm audit` | The branch only removes packages (`turndown`, `turndown-plugin-gfm`, `@mixmark-io/domino`). Advisories already on `main` are listed in N6. |

AWS MCP documentation tools were not connected (connection timed out). No AWS facts were needed for
this review. GitHub settings were checked live with read-only `gh api` GET calls.

## Blocker

None.

## Should fix

**S1. `ci.yml` has no `permissions` block.** `.github/workflows/ci.yml:1-6`
The repo's default token is read-only today, so the job is safe now. But the workflow's safety then
depends on a repo setting that anyone with admin rights can change, and it runs `npm ci` (install
scripts) on every pull request from a fork.
Fix: add this at the top level, after `on:`:
```yaml
permissions:
  contents: read
```

**S2. `pages.yml` gives `pages: write` and `id-token: write` to the `build` job too.** `.github/workflows/pages.yml:8-11`
Only `deploy` needs those two. `build` runs `actions/checkout`, which keeps the token in
`.git/config` by default.
Fix: set the top-level `permissions: contents: read`. Move `pages: write` and `id-token: write`
into `jobs.deploy.permissions`. Add `with: persist-credentials: false` to the checkout step at
`pages.yml:21`.

**S3. `SECURITY.md` overstates the `.env` guard rails.** `SECURITY.md:30-31`, `SECURITY.md:35-40`
The details are accurate:
- `.claude/settings.json:14-16` denies `Read` on exactly the three listed files.
- `.claude/hooks/protect-env.mjs:17-22` blocks `Edit` and `Write` to `.env` and `.env.*` except
  `.env.example`, with exit code 2.

The lead sentence says the controls "keep secrets out of their reach", and they do not:
- `Bash` (`cat .env`, `echo > .env`) and `Grep` are not covered.
- The `Read` deny misses other `.env.*` names, such as `.env.staging`, which `.gitignore` does cover.
- The hook allows the call when its input is not valid JSON (`protect-env.mjs:14`).
- Kiro has no equivalent guard.

A security policy that promises more than the controls do misleads both users and reporters.
Fix:
1. Reword line 30-31 to "reduce the chance that agents read or change secrets".
2. Add one bullet: "These guards cover Claude Code's Read, Edit and Write tools only; shell commands
   and other agents (including Kiro) are not blocked. Do not keep production secrets in a local
   `.env`."
3. Optionally widen the deny rule to `Read(./.env.*)` and keep an allow for `.env.example`, then
   update line 36 to match.

**S4. Commit metadata exposes the maintainer's personal email address.** Every commit on this
branch and on `main` (`git log --format='%ae'`) is authored with a personal mailbox, not the GitHub
`noreply` address. The tree is clean, which is what the brief asked for. But the address is public
in the commit history of a public repo, which works against the brief's "no email in the repo"
intent. I have not repeated the address here.
Fix (going forward, no history rewrite):
1. `git config user.email <id>+simpleHacker0893@users.noreply.github.com`.
2. Turn on GitHub's "Keep my email addresses private" and "Block command line pushes that expose my
   email".
3. Then either amend this branch's commits with `git rebase --exec 'git commit --amend --no-edit
   --reset-author' main` before squash-merge, or rely on the squash merge, which GitHub authors with
   the account's selected email.

Rewriting `main` history is a human decision and is not recommended for this alone.

**S5. `main` has no branch protection or ruleset.** This is a repo setting, not part of the diff.
`gh api .../branches/main/protection` returns 404 and there are no rulesets. Pages deploys straight
from `main`, and `.claude/rules/branching.md` says `main` is protected. The repo does not match
that rule.
Fix: add a ruleset on `main` that:
- requires a pull request,
- requires the `ci / check` status check,
- blocks force pushes and deletion.

## Note

**N1. Action pinning.** `pages.yml:21-23,36` and `ci.yml:10-11` pin to major tags (`@v4`, `@v5`,
`@v3`), which meets the minimum. All are first-party `actions/*`, so the risk is low. Pinning to
full commit SHAs, with a version comment such as `actions/checkout@<sha> # v4.x.y`, is still
advisable for a public repo because tags can be moved. Add `.github/dependabot.yml` with the
`github-actions` ecosystem so the SHAs stay current. Optionally turn on the repo's
"require SHA pinning" Actions setting (currently `sha_pinning_required: false`) and restrict
`allowed_actions` from `all` to GitHub-owned plus verified creators.

**N2. Workflow injection.** No `pull_request_target`, no `workflow_run`, and no `${{ github.event.* }}`
or other untrusted input in any `run:` step. `${{ steps.deployment.outputs.page_url }}`
(`pages.yml:32`) is a trusted action output used in `environment.url`, not in a shell. Pages
triggers only on `push` to `main` and `workflow_dispatch`, and the `github-pages` environment allows
deploys only from `main`. Removing `confluence-sync.yml` also removes a workflow that had
`contents: write` and `pull-requests: write` and used two repo secrets. That is a net reduction in
attack surface.

**N3. Site.** `site/index.html`, `site/styles.css` and `site/favicon.svg` have:
- no `<script>` and no inline event handlers,
- no `@import`, external fonts, trackers or iframes,
- only `favicon.svg` and `styles.css` as subresources, both same-origin.

External URLs are plain `<a href>` links to the project's own GitHub pages. Defence in depth, since
GitHub Pages cannot set response headers: add
`<meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data:; base-uri 'none'; form-action 'none'">`
after `site/index.html:5`.

**N4. Third-party names.** Real names or handles other than the maintainer appear only as
attribution or dependency references:
- `Safi Shamsi` in `.claude/skills/graphify/NOTICE:2` and `LICENSE-MIT:3`, plus the `.kiro/`
  copies and the upstream sponsor link at `.claude/skills/graphify/SKILL.md:734`. These are the
  required upstream attribution and its bundled copies.
- The plugin repo `DietrichGebert/ponytail` in `.claude/settings.json:23`, `THIRD-PARTY.md:32` and
  `docs/INSTALL.md:73`. This is a public GitHub repository reference.
- Organisations: Microsoft Corporation and Next Level Builder, in the bundled licenses.

All are appropriate to keep.

**N5. Contributor supply chain.** `.claude/settings.json:19-31` declares a third-party plugin
marketplace and enables `ponytail@ponytail`. Anyone who clones the repo and trusts the folder is
prompted to install code from a repo this project does not control. It is disclosed in
`THIRD-PARTY.md`. Consider a one-line mention in `CONTRIBUTING.md` that contributors can decline it.

**N6. Advisories already on `main` (not introduced here).** `npm audit` reports:
- `vitest` / `@vitest/mocker`: moderate, plus critical via `tinypool` prototype-pollution-to-RCE.
  Dev only.
- `next`: moderate, direct.
- `postcss`: high, source-map file disclosure.

None is reachable from the static site. Raise a follow-up ticket to bump `vitest` and `next`.

**N7. `SECURITY.md` reporting path.** This is correct and private. The link at line 14 goes to the
repo's private advisory form, which is enabled. It says not to open a public issue, and not to paste
secret values. `.github/ISSUE_TEMPLATE/config.yml` sets `blank_issues_enabled: false` and points
security reports to the same form. `CODE_OF_CONDUCT.md:39` uses it for sensitive conduct reports,
and there is no email anywhere. The supported-versions table (`0.1.x`) matches
`package.json` `version: 0.1.0`.

## Verdict

PASS
