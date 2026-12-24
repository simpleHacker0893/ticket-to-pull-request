
# DEMO-2: Store tasks in Postgres

**Type:** Story  **Reporter:** Principal PM  **Use this file when Jira is not connected.**

As a team member, I want tasks to be stored in PostgreSQL so that task data can persist between application restarts.

## Notes from refinement
- Add a PostgresTaskStore behind the existing TaskStore interface.
- Create one SQL migration to create the tasks table.
- Use PostgresTaskStore only when DATABASE_URL is set; otherwise, use the in-memory store.
- The existing API contract must not change.
- Out of scope: users, multiple boards.

## Links
- Figma frame: _paste the frame URL here if the designer has one_
- Miro board: _paste the board URL here if refinement notes live there_
