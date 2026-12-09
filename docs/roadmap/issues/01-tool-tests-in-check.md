# Run script and hook tests in npm run check

**Labels:** `area/dx`, `size/S`, `type/chore`, `good first issue`  
**Milestone:** v0.1.x Now  

## Why
Scripts and hooks have no tests, so later issues that change them cannot prove their acceptance criteria with `npm run check`.

## What to build
- Add `vitest` as a root devDependency.
- Add `vitest.tools.config.ts` at the repo root whose `test.include` is exactly `scripts/**/*.test.mjs` and `.claude/hooks/**/*.test.mjs` (so it never picks up `apps/`).
- Add the root script `"test:tools": "vitest run -c vitest.tools.config.ts"` and change `check` to `npm run typecheck && npm run test && npm run test:tools`.
- Add the first test, `.claude/hooks/protect-env.test.mjs`: spawn `node .claude/hooks/protect-env.mjs` with JSON on stdin and assert the exit code. `{"tool_input":{"file_path":".env"}}` exits 2; `.env.example` exits 0; `src/app.ts` exits 0.
- Mention `npm run test:tools` in the commands table in `CONTRIBUTING.md`.

## Acceptance criteria
- [ ] `npm run test:tools` runs the three hook cases and they pass.
- [ ] `npm run check` runs `test:tools` after the API tests.
- [ ] No test under `apps/` runs twice.
- [ ] `npm run check` passes.

## Files likely touched
- `package.json`
- `package-lock.json`
- `vitest.tools.config.ts`
- `.claude/hooks/protect-env.test.mjs`
- `CONTRIBUTING.md`

## Out of scope
- Changing what the hook blocks (that is #04).
- Tests for `scripts/setup.mjs`.
