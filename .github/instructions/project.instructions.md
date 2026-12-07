---
applyTo: "src/**"
---

# Project-wide coding instructions

- This is a React 18, TypeScript, and Vite frontend demo. It has no first-party backend.
- Keep `pages` responsible for composition, `components` for reusable UI, `services` for external API and storage access, and `shared` for reusable types and constants.
- Use the `@/` alias for imports from `src/`.
- Keep strict TypeScript enabled. Do not introduce `any` or weaken compiler options.
- Use the existing dashboard context and reducer for shared dashboard navigation state. Keep page-only state local unless it is shared across screens.
- Preserve protected-route behavior and make dashboard tab navigation leave child routes when a tab is selected.
- Clearly label illustrative content and demo-only actions. Do not represent samples as actual account balances or investment recommendations.
- Add a brief comment above each new function and component describing its purpose.
- For application changes, run `npm run typecheck` and `npm run build` and report the results.
