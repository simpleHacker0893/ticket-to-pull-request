# Security policy

## Supported versions

| Version | Supported |
| --- | --- |
| 0.1.x | Yes |
| < 0.1 | No |

## Reporting a vulnerability

**Do not open a public issue.** Report privately through GitHub's private vulnerability reporting:

<https://github.com/simpleHacker0893/ticket-to-pull-request/security/advisories/new>

Include what you found, where (file and line, or the steps to reproduce), and the impact you expect.
If you found a secret, give its location only; do not paste the value.

## What to expect

- An acknowledgement on the advisory once the maintainer has seen it.
- An assessment and, if the report is confirmed, a fix developed in the private advisory.
- A release with the fix, a `CHANGELOG.md` entry and a published advisory. You are credited unless
  you ask not to be.

This is a project maintained in spare time, so there is no guaranteed response time.

## Guard rails built into the repo

The agents run with the permissions of the person using them, so the repo ships controls that keep
secrets out of their reach and put a security check in front of every pull request.

- **No secrets in the repo.** Secrets belong in a secrets manager (the team standard is AWS Secrets
  Manager), never in code, commits or logs. `.env` files stay local and are never committed.
- **`.env` read deny rules.** [`.claude/settings.json`](.claude/settings.json) denies Claude Code the
  `Read` tool on `./.env`, `./.env.local` and `./.env.production`.
- **`.env` edit hook.** [`.claude/hooks/protect-env.mjs`](.claude/hooks/protect-env.mjs) runs as a
  `PreToolUse` hook on every `Edit` and `Write`. It blocks (exit code 2) any write to a file named
  `.env` or `.env.*`, except `.env.example`, and tells the agent to ask a human instead. A rule only
  asks; the hook enforces.
- **Security gate on pull requests.** The
  [`aws-security-engineer`](.claude/agents/aws-security-engineer.md) agent cannot edit code. For any
  ticket touching authentication, authorization, IAM, secrets, network exposure, personal data,
  encryption, logging or new dependencies, it writes a security design at design time and reviews
  `git diff main...HEAD` before the pull request for injection, missing validation, broken access
  control, secrets in code or logs, unsafe dependencies, and IAM wildcards. It ends with PASS or
  BLOCKED; a blocker stops the pull request until a human decides. It never prints a secret value,
  only its location.
- **Least privilege.** IAM policies name specific actions and resources, with no wildcard resources
  (see [`.claude/rules/standards.md`](.claude/rules/standards.md)).
