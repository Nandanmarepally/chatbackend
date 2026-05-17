# Technical Approach

This document explains the core design choices and engineering tradeoffs for the Layout AI Playground.

1. Hybrid AI architecture

- We use an LLM (Claude) only for semantic reasoning: translating natural-language instructions into a compact JSON action language. The model never mutates the layout JSON directly.
- Deterministic transforms (backend) perform coordinate math and enforce constraints.

2. Semantic reasoning

- The system prompt encourages semantic targets ("headline", "offer badge", "CTA") and instructs the model to return only JSON matching an action schema.

3. Deterministic transforms

- Transform functions (move_node, move_group, resize_node, etc.) are implemented as pure, immutable functions. They compute new normalized coordinates and return new layout objects.

4. Normalized coordinates

- Layout node positions and sizes are normalized (`nx, ny, nw, nh` in [0,1]) to decouple from pixel sizes and allow deterministic resizing across aspect ratios.

5. Validation pipeline

- Zod schemas validate both the model's JSON and the final layout after each transform. Any validation failure aborts and logs an error.

6. Pronoun resolution & context memory

- The backend keeps short-term session memory: messages, actions, and `lastModifiedNode`. Pronouns like "it" are resolved to the last-modified node when appropriate.

7. Semantic grouping

- Transform utilities include heuristics for grouping related nodes (e.g., badge text + badge shape) when the model refers to a semantic group.

8. UX & Demo

- Frontend loads a sample layout by default, submits prompts, displays assistant explanations, action logs, and live wireframe updates.

9. Safety and determinism

- By restricting the LLM to only produce action descriptions and keeping all coordinate math in the backend, we maintain reproducibility, testability, and easier debugging.
