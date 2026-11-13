<!-- Distilled from docs/confluence/coding-standards.md (v4) and engineering-standards.md (v2).
     Refresh with /sync-confluence when either page changes. Keep under 30 lines. -->
# Team standards (short form)

The full text is in `docs/confluence/`. Read the full page when a case is not covered here.

## Code
- TypeScript strict everywhere. No `any`; use `unknown` and narrow.
- Exported functions declare their return type. No default exports unless the framework needs one.
- Never swallow an error. API errors return `{ "error": "message" }`.
- New behaviour ships with a test written first, through the public interface.

## Engineering
- A decision that is costly to reverse gets an ADR in `docs/adr`.
- Services talk through documented HTTP contracts, never a shared database.
- Secrets live in AWS Secrets Manager: never in the repo, never in logs.
- IAM policies name specific actions and resources. No wildcard resources.
- Infrastructure is code (AWS CDK). Every deploy has a documented rollback.

## Review
- Under 200 changed lines: one reviewer. 200 or more: two, one from another squad.
