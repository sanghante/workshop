# opencode-workshop

A small task-list app used as the shared codebase for the team's opencode
training sessions. It is deliberately simple: a Vite + React + TypeScript
frontend with Vitest + React Testing Library, and no backend.

Some things are intentionally missing (status filtering, `src/lib/`,
an `EmptyState` component) — they get built live during the hands-on lab.

## Commands

- `npm install` — install dependencies
- `npm test` — run the test suite (must pass on a clean clone)
- `npm run dev` — dev server at http://localhost:5173
- `npm run lint` — ESLint

## Before the session

Follow `prework/README.md`, then run `bash prework/verify-setup.sh` and
post the summary in #workshop-help.
