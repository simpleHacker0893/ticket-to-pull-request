# Publish a real DEMO-1 run as a worked example

**Labels:** `area/docs`, `size/M`, `type/docs`  
**Milestone:** v0.1.x Now  

## Why
People decide in minutes. Seeing a real run's handoffs and a short recording shows what the team of agents produces before installing anything.

## What to build
- The maintainer runs DEMO-1 end to end with `claude --agent scrum-master` and copies `docs/handoffs/DEMO-1/` to `docs/examples/DEMO-1/` unchanged, with a short `README.md` saying the date, the tool version and that it is unedited.
- Record the run with asciinema (or a short GIF) and embed it in `README.md` and `site/index.html`.
- State the 10-minute, no-accounts goal in the Quick start.

## Acceptance criteria
- [ ] `docs/examples/DEMO-1/` contains the handoffs of one real run, not edited.
- [ ] The recording plays on the site and in the README.
- [ ] `npm run check` passes.

## Files likely touched
- `docs/examples/DEMO-1/`
- `README.md`
- `site/index.html`

## Out of scope
- Editing the agents' output to look better.
