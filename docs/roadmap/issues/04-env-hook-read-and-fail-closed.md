# Block agents from reading or editing any .env file

**Labels:** `area/security`, `size/S`, `type/feature`, `good first issue`  
**Milestone:** v0.1.x Now  
**Depends on:** #01 (draft numbers; replaced with issue numbers when filed)  

## Why
`SECURITY.md` lists two gaps: only three `.env` files are read-protected, and the hook lets a call through when its input is not valid JSON.

## What to build
- In `.claude/settings.json`, change the `protect-env` hook matcher from `Edit|Write` to `Read|Edit|Write`.
- In `.claude/hooks/protect-env.mjs`: when stdin is not valid JSON, print `Blocked: could not read the tool input` to stderr and exit 2 instead of 0. Change the message to say reading or editing.
- Keep the rule: `.env` and `.env.*` are blocked, `.env.example` is allowed.
- Extend `.claude/hooks/protect-env.test.mjs` with: `.env.staging` exits 2, `config/.env.local` exits 2, invalid JSON exits 2.
- Update the "Known limits" bullet in `SECURITY.md`: reading is now covered for every `.env.*`; shell commands still are not (see #05).
- Run `npm run sync:skills`.

## Acceptance criteria
- [ ] All hook tests pass, including the three new cases.
- [ ] `SECURITY.md` matches the new behaviour.
- [ ] `npm run check` passes.

## Files likely touched
- `.claude/settings.json`
- `.claude/hooks/protect-env.mjs`
- `.claude/hooks/protect-env.test.mjs`
- `SECURITY.md`

## Out of scope
- Shell commands such as `cat .env` (that is #05).
