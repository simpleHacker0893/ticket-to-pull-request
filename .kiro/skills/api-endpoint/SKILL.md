---
name: api-endpoint
description: How to add or change a Fastify endpoint in apps/api. Use when creating a route, changing a request or response shape, or adding query filters.
---
# Adding an API endpoint

1. **Contract first.** Write the request and response shape in the ticket's
   `docs/handoffs/<KEY>/contract.md` if the web app depends on it.
2. **Failing test.** Add cases to `apps/api/test/*.test.ts` using `buildApp()` and `app.inject()`.
   Cover the happy path, each validation failure, and the not-found case. Run
   `npm run test -w @starter/api` and confirm the new cases fail for the right reason.
3. **Domain.** Put logic in `src/tasks.ts` (or a new domain file) behind the store interface.
4. **Route.** Register it in `src/app.ts` with a schema for input and for every response code.
5. **Green, then tidy.** Re-run the tests, then `npm run check`.

## Example: a query filter
```ts
app.get<{ Querystring: { priority?: Priority } }>(
  "/tasks",
  { schema: { querystring: { type: "object", properties: { priority: { type: "string", enum: ["low", "medium", "high"] } } } } },
  async (request) => store.list().filter((t) => !request.query.priority || t.priority === request.query.priority),
);
```
An invalid enum value is rejected with 400 by the schema; test that too.
