# CLAUDE.md

Common instructions for Claude Code in this repository. See `AGENTS.md` for the full structure and conventions, which also apply here.

## Quick reference

- Stack: React 18, TypeScript (strict), Vite, react-router-dom v6.
- Path alias: `@/` → `src/`.
- Check: `npm run typecheck`. Build: `npm run build`. Dev: `npm run dev`.
- AI SDLC roles and their suggested workflow are documented in `docs/ai-sdlc/README.md`; repository agent profiles are in `.github/agents/`.

## Working rules

- Keep modules feature-scoped: components in `components/<feature>`, logic in `services/`, reusable code in `shared/`.
- Put new validation rules in `shared/utils/validation.ts` and cover both the happy path and the error message.
- This is a frontend demo without a first-party backend. Keep demo data clearly labeled and do not invent backend endpoints.
- Login uses one static demo email/password check with no field validation; signup keeps its validation.
- Do not weaken TypeScript settings or add `any` to pass type checks.
- Keep changes minimal. Do not reformat unrelated files.
- When adding a new feature, also add its route to `shared/constants/routes.ts` and document it in `AGENTS.md`.
- Add a one-line comment above every function, method, and component describing what it does.
- Share cross-page state through context and reducers. Keep page-only state local and use focused props for reusable presentational components.

## Keep these files updated

When you add a convention, folder, or command, update `AGENTS.md` and this file in the same change.
