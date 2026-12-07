---
applyTo: "src/services/**/*.ts,src/shared/types/**/*.ts"
---

# API and data instructions

- Centralize network requests in `src/services`; keep components free of raw fetch logic when a service can own it.
- Define API request and response shapes in `src/shared/types` and handle non-success responses explicitly.
- The Mutual Funds integration calls the external MFAPI. It is distinct from any first-party backend.
- The app's account, transaction, payee, and deposit examples are demo data. Keep them clearly identified as such.
- Never put credentials, tokens, or private customer data in source files, fixtures, logs, or documentation.
- Do not invent endpoints or silently substitute mock values when a live API request fails.
