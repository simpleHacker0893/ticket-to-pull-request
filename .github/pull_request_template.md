## Ticket

<!-- Ticket or issue key, e.g. KEY-123, and a link. The branch and every commit message start with it. -->

## Summary

<!-- What changed and why, in a few lines. -->

## Acceptance criteria

<!-- One line per criterion with the evidence that proves it: a test name, command output or screenshot. -->

- [ ] Criterion 1: evidence
- [ ] Nothing was built that the ticket did not ask for

## Checklist

- [ ] Tests were written first and failed before the code was written; behavior is tested through the public interface (HTTP for the API, the rendered page for the web app)
- [ ] A bug fix starts with a test that reproduces the bug
- [ ] No test was deleted or weakened to make it pass
- [ ] `npm run check` passes
- [ ] UI changes: `npm run e2e` passes and the page was checked in a real browser (or: no UI change)
- [ ] TypeScript strict, no `any`; exported functions declare their return type; API errors return `{ "error": "message" }`
- [ ] No `.env` files, secrets or personal data in the diff, the commits or the logs
- [ ] I have the right to submit this under the MIT License; any third-party code keeps its license notice and is listed in `THIRD-PARTY.md` (see "License" in `CONTRIBUTING.md`)
- [ ] A decision that is costly to reverse has an ADR in `docs/adr/` (or: none needed)
- [ ] Docs updated (README, `docs/`, `CHANGELOG.md` under `[Unreleased]`) where behavior changed
- [ ] Branch is `feature/KEY-123-short-name` or `fix/KEY-123-short-name`, rebased on `main`

## Review

- [ ] Under 200 changed lines: one reviewer. 200 or more: two reviewers, one from another squad where there is one.
- [ ] Touches authentication, authorization, IAM, secrets or personal data: security review attached (`aws-security-engineer`, PASS) (or: not applicable)
