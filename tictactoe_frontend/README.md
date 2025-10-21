# Tic Tac Toe Frontend (Nuxt 3) - Ocean Professional

A production-ready Tic Tac Toe UI built with Nuxt 3 adhering to Ocean Professional styling and GxP-aligned scaffolding (audit logs, validation, errors).

## Features
- Player vs Player and Player vs Computer modes
- Simple AI: winning move, block, center, corners, sides
- Score tracking persisted to localStorage (session-scoped app state)
- GxP-aligned audit utility: action, timestamp, before/after snapshots, reason
- Defensive validation for indices and mode changes
- Non-intrusive error area
- Modern, responsive styling

## Run
- Port: 3000 (preconfigured)
- Install: `npm install`
- Dev: `npm run dev` → http://localhost:3000

## Files Overview
- `assets/styles/theme.css` — Ocean Pro theme
- `composables/useTicTacToe.ts` — Core game logic, AI, audit integration, validation, scores
- `components/*` — GameBoard, ScoreBoard, ModeToggle, AuditLogViewer
- `utils/audit.ts` — Session-level audit trail
- `utils/validation.ts` — Input validation helpers
- `pages/index.vue` — Home with controls and board
- `nuxt.config.ts` — Global CSS and meta

## GxP Notes
- Audit trail (ALCOA+): Attributable (userId stub: `local-user`), contemporaneous (ISO timestamps), complete (before/after), accurate (validation), enduring (sessionStorage), available (viewer).
- Input validation at all entry points; friendly error handling.
- Role/access controls are out of scope for this local UI; hooks in place via audit utilities.

## Testing
- Unit test scaffolding references are included inline in `useTicTacToe.ts` as comments; a separate test agent will supply test files.

## Resetting
- Click Reset to clear the current board (scores persist for session).
