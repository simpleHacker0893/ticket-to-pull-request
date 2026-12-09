# Block shell commands that touch .env files

**Labels:** `area/security`, `size/S`, `type/feature`, `help wanted`  
**Milestone:** v0.1.x Now  
**Depends on:** #04 (draft numbers; replaced with issue numbers when filed)  

## Why
An agent can still run `cat .env` through the shell. A second hook closes the obvious cases.

## What to build
- Add `.claude/hooks/protect-env-bash.mjs`, a `PreToolUse` hook for `Bash`. Read `tool_input.command`; block (exit 2) when it contains a `.env` path token that is not `.env.example`, using the regex `(^|[\s/'"=])\.env(\.[\w.-]+)?(?=$|[\s'";|&>)])` and excluding matches equal to `.env.example`. Fail closed on invalid JSON.
- Register it in `.claude/settings.json` under a `Bash` matcher.
- Tests in `.claude/hooks/protect-env-bash.test.mjs`: block `cat .env`, `source ./.env.local`, `cp .env /tmp/x`; allow `cat .env.example`, `npm run check`, `echo environment`.
- Add to `SECURITY.md` that this is a best-effort filter, not a sandbox: obfuscated commands can bypass it.

## Acceptance criteria
- [ ] Six test cases pass.
- [ ] `SECURITY.md` states the limit.
- [ ] `npm run check` passes.

## Files likely touched
- `.claude/hooks/protect-env-bash.mjs`
- `.claude/hooks/protect-env-bash.test.mjs`
- `.claude/settings.json`
- `SECURITY.md`

## Out of scope
- Sandboxing the shell.
