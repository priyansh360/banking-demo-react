# AGENTS.md

Instructions for AI coding agents working in this repository.

## Project

React 18 + TypeScript + Vite frontend demo. It has static demo authentication, illustrative banking data, local demo payees, and an external MFAPI integration for mutual fund data. There is no first-party backend.

Repository AI role agents and the suggested workflow are documented in [`docs/ai-sdlc/README.md`](docs/ai-sdlc/README.md) and `.github/agents/`.

## Structure

```
src/
  components/   UI, grouped by feature
    common/       reusable primitives (FormField)
    layout/       page shells (AuthLayout)
    auth/         auth feature components (LoginForm, SignupForm, ProtectedRoute)
    dashboard/    dashboard feature components (DashboardNav, ProfileMenu)
  pages/        route-level components, one per route
  services/     data access and business logic (authService)
  context/      React context providers and their reducers
    AuthContext.tsx, authReducer.ts
    DashboardContext.tsx, dashboardReducer.ts
  shared/
    constants/  routes and other constants
    hooks/      reusable hooks (useForm)
    types/      shared TypeScript types
    utils/      pure helpers (validation)
  styles/       global CSS
```

Layering rules:
- `pages` compose `components`; `components` use `context`/`shared`; never import `pages` from elsewhere.
- Keep external API and local-storage access in `services` where practical. Context owns shared session and dashboard state; page-only state can stay in the page.
- `shared` must not import from `components`, `pages`, or `services`.

## Conventions

- Use the `@/` path alias for imports from `src/`.
- Strict TypeScript. No `any`; use `unknown` and narrow.
- Validation lives in `shared/utils/validation.ts` as pure functions returning `string | undefined`, or a `FormErrors<T>` map for whole forms.
- Login checks one static demo email/password pair in `services/authService.ts`; signup retains validation and creates a temporary session.
- The dashboard's Mutual Funds tab displays `pages/MutualFundsPage.tsx`.
- Mutual fund scheme search and NAV browsing use the protected `pages/MutualFundsExplorerPage.tsx` route at `/dashboard/mutual-funds/explore`.
- The dashboard's Send Money tab displays `pages/SendMoneyPage.tsx`.
- The dashboard's Accounts tab displays `pages/AccountsPage.tsx`.
- Account details use the protected `pages/AccountDetailsPage.tsx` route at `/dashboard/accounts/details`.
- Recent account activity uses the protected `pages/RecentTransactionsPage.tsx` route at `/dashboard/accounts/transactions`.
- The dashboard's Deposits tab displays `pages/DepositsPage.tsx`.
- The dashboard's Demat tab displays `pages/DematPage.tsx`.
- The dashboard's IPO tab displays `pages/IpoPage.tsx` with illustrative issue data.
- Open IPO applications use the protected `pages/IpoApplicationPage.tsx` route at `/dashboard/ipo/apply/:issueId`.
- Deposit applications use the protected `pages/OpenDepositPage.tsx` route at `/dashboard/deposits/open`.
- Payee management uses the protected Add Payee and View Payees routes under `/dashboard/send-money`.
- Mutual fund search and NAV history use the protected `pages/MutualFundsExplorerPage.tsx` route at `/dashboard/mutual-funds/explore`.
- The demo includes protected Account Details and Recent Transactions routes under `/dashboard/accounts`.
- Service functions should expose clear typed results and errors; follow their existing pattern unless the task includes improving it.
- One component per file; file name matches the default export.
- Put a one-line comment above every function, method, and component describing what it does.
- Cross-page state goes in context (`useAuth`, `useDashboard`). Reusable presentational components may receive focused props; avoid passing shared state through long component chains.
- Each context keeps its state in a `useReducer`. The reducer is a pure function in `context/<name>Reducer.ts` and its action types are defined beside it.
- Shared context state changes go through reducer actions. Page-only UI state may use local React state.
- Reducers handle every action type. Keep the `never` exhaustiveness check in the `default` branch.

## Commands

- `npm install`
- `npm run dev` for development
- `npm run typecheck` for type checking
- `npm run build` for type check plus production build

Run `npm run typecheck` and `npm run build` before reporting a task complete.

## Demo credentials

- priyansh.mishra19@gmail.com / 123456
