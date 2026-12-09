# Add .nvmrc, npm run doctor and a dev container

**Labels:** `area/dx`, `size/S`, `type/chore`, `good first issue`  
**Milestone:** v0.1.x Now  
**Depends on:** #01 (draft numbers; replaced with issue numbers when filed)  

## Why
New contributors lose time on the wrong Node version and on missing tools. `doctor` names what is missing in plain words, and a dev container gives a working setup with nothing installed locally.

## What to build
- Add `.nvmrc` containing `22`.
- Add the root script `"doctor": "node scripts/setup.mjs --dry-run"` (the dry run already reports without installing).
- Document `npm run doctor` in the commands tables of `README.md` and `CONTRIBUTING.md`, and as the first troubleshooting step in `docs/INSTALL.md`.
- Add `.devcontainer/devcontainer.json` using the `mcr.microsoft.com/devcontainers/javascript-node:22` image, `postCreateCommand: npm ci && npx playwright install --with-deps chromium`, and `forwardPorts: [3000, 3001]`, plus an "Open in GitHub Codespaces" badge in `README.md`.
- Add `scripts/project-files.test.mjs` asserting that `.nvmrc`'s major version satisfies `engines.node` in `package.json` and that `scripts.doctor` exists.

## Acceptance criteria
- [ ] `npm run doctor` prints the setup report and installs nothing.
- [ ] The new test passes.
- [ ] In a fresh Codespace, `npm run check` and `npm run e2e` pass (say so in the pull request).
- [ ] `npm run check` passes.

## Files likely touched
- `.nvmrc`
- `.devcontainer/devcontainer.json`
- `package.json`
- `scripts/project-files.test.mjs`
- `README.md`
- `CONTRIBUTING.md`
- `docs/INSTALL.md`

## Out of scope
- Changing what `setup.mjs` checks.
