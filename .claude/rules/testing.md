# Testing rules

- Red, green, refactor. Show the failing test output before writing the implementation.
- Test behaviour through the public interface (HTTP for the API, the rendered page for the web app).
- A bug fix starts with a test that reproduces the bug.
- Do not delete or weaken a test to make it pass. If a test is wrong, say why before changing it.
- "Done" means `npm run check` passes and, for UI changes, the page was checked in a real browser.
