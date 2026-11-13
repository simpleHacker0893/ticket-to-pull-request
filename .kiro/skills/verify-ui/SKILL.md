---
name: verify-ui
description: Check a UI change in a real browser with playwright-cli and capture evidence. Use after changing anything in apps/web, before saying a UI task is done.
---
# Verify the UI in a browser

Requires `playwright-cli` (`npm install -g @playwright/cli@latest`). If it is missing, say so and
stop; do not claim the UI was verified.

1. Make sure `npm run dev` is running (start it in the background if not) and wait for port 3000.
2. `playwright-cli open http://localhost:3000`
3. Take a snapshot, then walk the acceptance criteria one at a time using the element refs the
   snapshot gives you: `playwright-cli click <ref>`, `playwright-cli type "<text>"`,
   `playwright-cli press Enter`.
4. `playwright-cli screenshot` after each criterion. Save evidence under
   `docs/handoffs/<KEY>/evidence/`.
5. Check the loading, error and empty states, and one narrow viewport.
6. Turn the walk-through into a spec in `e2e/` that selects by role and label, then run `npm run e2e`.

Report each criterion as pass or fail with the screenshot path. Never report a pass you did not see.
