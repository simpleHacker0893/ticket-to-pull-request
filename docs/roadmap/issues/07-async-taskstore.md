# Make the TaskStore interface async

**Labels:** `area/dx`, `size/S`, `type/chore`, `good first issue`  
**Milestone:** v0.1.x Now  

## Why
A database-backed store needs async methods. Changing the interface now keeps the `DEMO-2` practice ticket small.

## What to build
- In `apps/api/src/tasks.ts`, change `TaskStore` to `list(): Promise<Task[]>`, `add(input: NewTask): Promise<Task>`, `toggle(id: string): Promise<Task | undefined>`, and make `createTaskStore` return async functions with the same behaviour.
- In `apps/api/src/app.ts`, `await` each store call.
- In `apps/api/test/tasks.test.ts`, change only what the type change forces (for example `await`). Do not delete or weaken an assertion.
- Update the `TaskStore` line in `docs/architecture/overview.md` if it describes the interface.

## Acceptance criteria
- [ ] All 11 API tests pass with the same assertions.
- [ ] The e2e tests (`npm run e2e`) still pass.
- [ ] `npm run check` passes.

## Files likely touched
- `apps/api/src/tasks.ts`
- `apps/api/src/app.ts`
- `apps/api/test/tasks.test.ts`

## Out of scope
- A Postgres store (that is the `DEMO-2` practice ticket, #08).
