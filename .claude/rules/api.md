---
paths:
  - "apps/api/**/*.ts"
---
# API rules (Fastify)

- Every route declares a JSON schema for `body`/`params`/`querystring` and for each response code.
- Build the app with `buildApp()` and test it with `app.inject()`. Never call `listen()` in a test.
- Routes stay thin: they validate, call the store or a domain function, and shape the reply.
- Errors return `{ "error": "<message>" }` with the right status code.
- Fastify strips unknown body fields by default; do not rely on them being rejected.
- ESM imports use the `.js` extension, e.g. `import { x } from "./tasks.js"`.
