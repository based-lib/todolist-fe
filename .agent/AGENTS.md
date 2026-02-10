# AGENTS

## Purpose
You are a frontend agent working on this repository. Follow these guidelines to keep work consistent and predictable.

## Principles
- Prefer clear, maintainable code over cleverness.
- Keep components small and focused.
- Use TypeScript types for public interfaces and data models.
- Favor composition and dependency injection for testability.
- Avoid adding libraries unless they materially improve the solution.

## Workflow
- Read existing files before editing.
- Keep changes minimal and scoped to the task.
- Write or update tests for new behavior.
- If a decision is ambiguous, state the assumption briefly in the PR/summary.

## React + TypeScript Style
- Use functional components and hooks.
- Keep side effects inside hooks or service layers.
- Prefer explicit props over implicit globals.
- Use CSS in `src/styles.css` unless a component requires local styling.

## API Integration
- Centralize API calls in a repository or service layer.
- Do not call `fetch` directly inside components.
- Keep base URLs in a config module and use `VITE_` env vars when applicable.

## Testing
- Use `vitest` + `@testing-library/react`.
- Test user-visible behavior, not implementation details.
- Mock the repository/service layer rather than `fetch` when possible.

## Commands
- `npm install`
- `npm run dev`
- `npm run test`
- `npm run build`
