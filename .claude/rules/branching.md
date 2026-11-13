<!-- Distilled from docs/confluence/branching-strategy.md (v3). Refresh with /sync-confluence. -->
# Branching (short form)

- `main` is protected and always deployable. Never push to it; open a pull request.
- Branch names: `feature/KEY-123-short-name` or `fix/KEY-123-short-name`. Hotfixes: `hotfix/KEY-123` from the release tag.
- Branches live under three days. Rebase on `main` before opening the pull request.
- Commit messages start with the Jira key, e.g. `KEY-123 add priority filter`.
- Pull requests are squash-merged and need green CI.
- Releases are tagged from `main` as `vMAJOR.MINOR.PATCH`.
