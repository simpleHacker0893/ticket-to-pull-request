---
name: diagrams
description: Which diagram tool to use and how to draw it. Use when asked for a diagram, architecture sketch, flow, sequence, ERD or board.
---
# Diagrams

| Need | Tool | Why |
| --- | --- | --- |
| Architecture, sequence, ERD, state machine that lives with the code | Mermaid block in a `.md` file | Plain text, reviewed in pull requests, renders on GitHub |
| Loose, hand-drawn sketch to think with | Excalidraw MCP, then share the exported link | Fast and informal |
| Team workshop board, retro, story map | Miro MCP, given the board URL | The team already works there |
| Screen design, components, tokens | Figma MCP, given the frame URL | The designer's source of truth |

Default to Mermaid. Use the others only when asked or when a URL for that tool is provided.

## Mermaid conventions
- One diagram answers one question. Put the question in the heading above it.
- `flowchart LR` for pipelines, `sequenceDiagram` for request flows, `erDiagram` for data.
- Label every arrow with a verb. No more than about 12 nodes; split if larger.
- Store architecture diagrams in `docs/architecture/` and ticket diagrams in `docs/handoffs/<KEY>/`.
- If a Miro, Figma or Excalidraw tool is not connected, say so and fall back to Mermaid.
