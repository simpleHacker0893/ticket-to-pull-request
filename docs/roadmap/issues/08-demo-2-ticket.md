# Write the DEMO-2 practice ticket: store tasks in Postgres

**Labels:** `area/docs`, `size/S`, `type/docs`, `good first issue`  
**Milestone:** v0.1.x Now  
**Depends on:** #07 (draft numbers; replaced with issue numbers when filed)  

## Why
Workshops need a second, realistic ticket that exercises the data-engineer role and migrations.

## What to build
- Add `docs/tickets/DEMO-2.md` in the same format as `docs/tickets/DEMO-1.md`: title "Store tasks in Postgres", a user story, and refinement notes: a `PostgresTaskStore` behind the `TaskStore` interface; one SQL migration creating `tasks`; it is used only when `DATABASE_URL` is set, otherwise the in-memory store; the API contract does not change; out of scope: users, multiple boards.
- Link DEMO-2 from the practice section of `docs/WORKFLOW.md` and from the Quick start in `README.md` as the second ticket to try.

## Acceptance criteria
- [ ] `docs/tickets/DEMO-2.md` exists and follows DEMO-1's headings.
- [ ] Both links resolve.
- [ ] `npm run check` passes.

## Files likely touched
- `docs/tickets/DEMO-2.md`
- `docs/WORKFLOW.md`
- `README.md`

## Out of scope
- Implementing the store: that is what the ticket is for.
