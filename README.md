# Layout AI Playground

## 🎬 Demo Video

[![Watch the demo on Loom](https://img.shields.io/badge/Watch%20Demo-Loom-blueviolet?style=for-the-badge&logo=loom)](https://www.loom.com/share/005d88c27ee242f5b20f4fe321188149)

> 📹 **[Click here to watch the full walkthrough →](https://www.loom.com/share/005d88c27ee242f5b20f4fe321188149)**

---

This repository demonstrates a backend-driven layout transformation service powered by a Claude-like LLM and a deterministic transform engine, with a lightweight React frontend for visualization.

## Project Overview

- Backend: Node.js + TypeScript, Express, Anthropic/Claude integration, deterministic immutable transforms, Zod validation, in-memory session memory.
- Frontend: React + Vite + TailwindCSS, Zustand for state, minimal Framer Motion for smooth updates.

## Architecture (simplified)

User -> Frontend (React) -> POST /api/chat -> Backend Controller -> LLM (Claude) -> parse actions -> transform engine -> validate -> return updated layout -> Frontend renders wireframe

```
User
  ↓
Frontend (Chat UI)
  ↓ POST /api/chat
Backend Controller
  ↓ (system prompt + context)
LLM (Claude) -> returns JSON actions
  ↓ parse & validate
Transform Engine (deterministic math)
  ↓ validate
Updated Layout (JSON)
  ↓
Frontend (wireframe + JSON viewer)
```

## AI Reasoning Pipeline

- System prompt enforces JSON-only responses.
- LLM returns semantic actions (move_node, move_group, resize_node, resize_artboard, align_node).
- Backend resolves pronouns using session memory and performs deterministic coordinate math.
- Zod schemas validate actions and final layout.

## Run locally

1. Start backend

```bash
cd server
npm install
npm run dev
```

2. Start frontend

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173 — a sample layout loads automatically and you can try preset commands or type your own prompts.

## Example prompts

- "Convert to 9:16"
- "Move the headline to the top"
- "Make the headline smaller"
- "Move the offer badge higher"

## Testing

- Backend tests: Vitest (unit, scenario, integration)

```bash
cd server
npm test
```

## Screenshots

- Add screenshots to `docs/screenshots/` for the final submission.

## Notes

- The frontend is intentionally minimal and focused on demonstrating the backend AI pipeline.

# Chat-Based Layout Agent (Backend)

This repository contains the backend for a Chat-Based Layout Agent using Anthropic Claude and TypeScript.

Quick start

1. Install dependencies

```bash
npm install
```

2. Set environment variables

```
export CLAUDE_API_KEY=your_key_here
```

3. Run development server

```bash
npm run dev
```

Run tests

```bash
npm test
```

API

- `POST /api/chat` — main chat endpoint. Body: `{ sessionId?, prompt, layout }`.

Standard response

```json
{
  "success": true,
  "assistantMessage": "...",
  "actions": [...],
  "updatedLayout": { ... }
}
```

What I implemented

- Anthropic SDK integration with retries
- Advanced system prompt enforcing strict JSON output
- Deterministic immutable transforms (move, resize, align, normalize)
- Zod validation for layouts and actions
- Context memory for follow-up prompts (in-memory sessions)
- Detailed logging and validation utilities
- Unit tests for transforms (Vitest)
- Postman collection and curl examples

Next steps

- Harden persistent session store (Redis)
- Add streaming support for large Claude responses
- Add integration tests with real Claude API
