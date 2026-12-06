# AGENTS.md

Instructions for AI coding agents working in this repository.

## Project

React 18 + TypeScript + Vite app: login and signup using mock data (no backend). Login accepts only the static demo credentials; signup retains form validation.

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
- Only `services` touch storage or mock data. Components call services through `context`.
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
- Deposit applications use the protected `pages/OpenDepositPage.tsx` route at `/dashboard/deposits/open`.
- Payee management uses the protected Add Payee and View Payees routes under `/dashboard/send-money`.
- Mutual fund search and NAV history use the protected `pages/MutualFundsExplorerPage.tsx` route at `/dashboard/mutual-funds/explore`.
- The demo includes protected Account Details and Recent Transactions routes under `/dashboard/accounts`.
- Service functions return `ApiResult<T>` instead of throwing for expected failures.
- One component per file; file name matches the default export.
- Put a one-line comment above every function, method, and component describing what it does.
- Shared state goes in a context (`useAuth`, `useDashboard`). Components read it through the hook instead of receiving props from parents (no prop drilling).
- Each context keeps its state in a `useReducer`. The reducer is a pure function in `context/<name>Reducer.ts` and its action types are defined beside it.
- Every state change goes through a dispatched action, and each action is dispatched from one place in the provider. Do not call `setState` directly.
- Reducers handle every action type. Keep the `never` exhaustiveness check in the `default` branch.

## Commands

- `npm install`
- `npm run dev` for development
- `npm run typecheck` for type checking
- `npm run build` for type check plus production build

Run `npm run typecheck` and `npm run build` before reporting a task complete.

## Demo credentials

- priyansh.mishra19@gmail.com / 123456
