# Automate release notes and issue triage labels

**Labels:** `area/community`, `size/S`, `type/chore`, `good first issue`  
**Milestone:** v0.1.x Now  
**Depends on:** #01 (draft numbers; replaced with issue numbers when filed)  

## Why
Monthly releases and a 7-day triage promise are only sustainable for one maintainer if they are automated.

## What to build
- Add `scripts/release-notes.mjs` exporting `notesFor(changelog, version)`, which returns the text of the `## [<version>]` section of `CHANGELOG.md` without its heading, plus a CLI that prints it.
- Add `.github/workflows/release.yml`: on push of tags `v*`, run the script and `gh release create "$TAG" --notes-file -`, with `permissions: contents: write`.
- Add `needs-triage` to `labels:` in `.github/ISSUE_TEMPLATE/bug_report.yml` and `feature_request.yml`.
- Add `.github/workflows/stale.yml` using `actions/stale` that only touches issues labelled `question`: stale after 23 days, closed 7 days later.
- Add the triage promise (first response within 7 days) to `CONTRIBUTING.md`.

## Acceptance criteria
- [ ] `scripts/release-notes.test.mjs` proves `notesFor` returns the 0.1.0 section and throws for a missing version.
- [ ] Both workflows are valid YAML and run with least privilege.
- [ ] `npm run check` passes.

## Files likely touched
- `scripts/release-notes.mjs`
- `scripts/release-notes.test.mjs`
- `.github/workflows/release.yml`
- `.github/workflows/stale.yml`
- `.github/ISSUE_TEMPLATE/`
- `CONTRIBUTING.md`

## Out of scope
- Changing the changelog format.
