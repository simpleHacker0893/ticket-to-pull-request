# Add a secret scan and pinned actions to CI

**Labels:** `area/security`, `size/S`, `type/chore`, `good first issue`  
**Milestone:** v0.1.x Now  

## Why
The repo is public: a leaked key in a pull request should fail CI, and actions should not change under us.

## What to build
- Add `.github/workflows/secrets.yml` running `gitleaks/gitleaks-action` on `pull_request` and `push` to `main`, with `permissions: contents: read` and `fetch-depth: 0` on checkout.
- Pin every `uses:` in `.github/workflows/*.yml` to a full commit SHA with the version as a trailing comment, for example `actions/checkout@<sha> # v4`.
- Add `.github/dependabot.yml` with weekly updates for `github-actions` (directory `/`) and `npm` (directory `/`).

## Acceptance criteria
- [ ] The `secrets` workflow passes on this pull request.
- [ ] `grep -E 'uses: [^@]+@v[0-9]' .github/workflows/*.yml` returns nothing.
- [ ] `npm run check` passes.

## Files likely touched
- `.github/workflows/secrets.yml`
- `.github/workflows/ci.yml`
- `.github/workflows/pages.yml`
- `.github/dependabot.yml`

## Out of scope
- Scanning git history before this change.
