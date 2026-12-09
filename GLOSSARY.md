# Glossary

The shared language for people and agents. Use these words in code, tests, tickets and handoffs.

## Accepted terms
The repo's own glossary, owned here. Change it by pull request.

| Term | Meaning |
| --- | --- |
| Task | A unit of work on the board with a title, a priority and a done flag. |
| Priority | One of low, medium or high. Medium is the default. |
| Board | The list of all tasks for one team. |
| Handoff | A file one role writes for the next role to read. |
| Slice | The thinnest change that delivers value end to end. |
| Run | One attempt by the agent team to take a ticket to a pull request. |
| Gate | A point where a run stops until a person approves, such as the brief. Only a person can approve a gate. |
| Memory | A short, linked record of a decision, rejected option, review finding or convention that later runs can recall. |
| Message | A note one role sends another during a run: a question, answer, blocker, status or gate request. |
| Storage backend | Where handoffs and runs live: `files` (the default) or `postgres`. |
| Ticket source | Where a ticket is read from: Jira, GitHub Issues, Linear or a file in `docs/tickets/`. |
| Ticket branch | A database branch made for one ticket's run and deleted when its pull request closes. |

## Proposed in this repo
Terms coined during work go here. The liaison agent lists them for the team to accept; once accepted
in a pull request, they move into the table above.

| Term | Meaning | Proposed in |
| --- | --- | --- |
