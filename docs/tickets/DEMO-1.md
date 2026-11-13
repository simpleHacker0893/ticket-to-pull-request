# DEMO-1: Filter tasks by priority

**Type:** Story  **Reporter:** Principal PM  **Use this file when Jira is not connected.**

As a team member looking at the board, I want to show only tasks of one priority so that I can
focus on what is urgent.

## Notes from refinement
- A control above the list: All, High, Medium, Low. "All" is the default.
- Filtering happens in the API (`GET /tasks?priority=high`) so other clients can use it.
- An unknown priority value is a client error.
- Out of scope: saving the chosen filter, sorting, multi-select.

## Links
- Figma frame: _paste the frame URL here if the designer has one_
- Miro board: _paste the board URL here if refinement notes live there_
