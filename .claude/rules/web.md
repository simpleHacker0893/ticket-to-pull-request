---
paths:
  - "apps/web/**/*.{ts,tsx,css}"
---
# Web rules (Next.js App Router)

- Server Components by default. Add `"use client"` only for state, effects or event handlers.
- Call the API through `/api/...` (the rewrite). Never hard-code `localhost:3001` in components.
- Every input has a visible `<label>`; interactive elements are reachable by keyboard.
  Playwright tests select by role and label, so accessible names are part of the contract.
- Colours and spacing come from the CSS variables in `app/globals.css`. Add a token before a one-off value.
- Handle the three states of every fetch: loading, error, empty.
