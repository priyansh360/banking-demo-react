# CLAUDE.md

Common instructions for Claude Code in this repository. See `AGENTS.md` for the full structure and conventions, which also apply here.

## Quick reference

- Stack: React 18, TypeScript (strict), Vite, react-router-dom v6.
- Path alias: `@/` → `src/`.
- Check: `npm run typecheck`. Build: `npm run build`. Dev: `npm run dev`.

## Working rules

- Keep modules feature-scoped: components in `components/<feature>`, logic in `services/`, reusable code in `shared/`.
- Put new validation rules in `shared/utils/validation.ts` and cover both the happy path and the error message.
- Do not add a backend call. Extend `services/authService.ts` and its mock data instead.
- Login uses one static demo email/password check with no field validation; signup keeps its validation.
- Do not weaken TypeScript settings or add `any` to pass type checks.
- Keep changes minimal. Do not reformat unrelated files.
- When adding a new feature, also add its route to `shared/constants/routes.ts` and document it in `AGENTS.md`.
- Add a one-line comment above every function, method, and component describing what it does.
- Share state through a context hook, not props. Put state changes in a reducer, and dispatch each action from one place.

## Keep these files updated

When you add a convention, folder, or command, update `AGENTS.md` and this file in the same change.
