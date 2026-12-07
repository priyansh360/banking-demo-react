# Architecture note: IPO application

## Summary

Add a protected IPO application screen reached from an open issue on the existing IPO dashboard tab. The screen will collect demo application details, validate them locally, save an illustrative application in browser storage, and return customers to the IPO page with the application count updated.

This remains a frontend-only demo. No real IPO order, ASBA instruction, payment, demat action, or exchange submission is created.

## Existing behavior and affected routes

- `/dashboard` renders the current dashboard and can select the `ipo` tab.
- `IpoPage` currently shows static issues, filters, selected issue details, and a demo-only notice.
- No application route or application state exists.
- Existing protected-route behavior will be preserved.
- Proposed route: `/dashboard/ipo/apply/:issueId`
- `IpoApplicationPage` will be protected in `App.tsx` and will read the issue ID from the route parameters.
- Direct navigation to a missing, upcoming, or closed issue will show a visible error and provide a return action to `/dashboard` with the IPO tab selected.

## Proposed changes

- `src/shared/constants/routes.ts`: add `IPO_APPLICATION` with an issue-ID parameter convention.
- `src/App.tsx`: register the protected `IpoApplicationPage` route.
- `src/pages/IpoPage.tsx`: route open issues to the application screen instead of using the current placeholder notice; keep issue browsing and details in this page.
- `src/pages/IpoApplicationPage.tsx`: compose the application form, selected issue summary, validation, submission state, confirmation, and invalid-route behavior.
- `src/components/ipo/IpoIssueCard.tsx`: present one issue and expose a focused apply/details action.
- `src/components/ipo/IpoApplicationForm.tsx`: collect lot quantity, bid price, and consent with explicit labels and validation feedback.
- `src/components/ipo/IpoApplicationConfirmation.tsx`: present the demo confirmation and application reference.
- `src/shared/types/ipo.ts`: define `IpoStatus`, `IpoIssue`, `IpoApplicationDraft`, and `IpoApplication` contracts.
- `src/services/ipoService.ts`: own static demo issues plus typed local-storage reads and writes for applications.
- `src/shared/utils/validation.ts`: add pure IPO lot, bid-price, and consent validation helpers when the shared utility already exists.
- `src/context/IpoContext.tsx` and `src/context/ipoReducer.ts`: hold cross-page applications and expose load/add actions if a provider is needed for immediate updates between the application route and IPO tab.
- `src/styles/app.css`: add application layout, form, confirmation, error, and mobile styles using existing IPO and surface-card patterns.
- `AGENTS.md`: document the IPO application route only if it is implemented.
- `CLAUDE.md`: remain unchanged unless project conventions or commands change.

## State and data flow

Static IPO issues continue to come from demo data in `ipoService.ts`.

The application data flow will be:

1. `IpoApplicationPage` reads `issueId` from the route.
2. The page requests the matching issue from `ipoService.ts`.
3. If the issue is open, the page renders `IpoApplicationForm`.
4. Form state remains local to `IpoApplicationPage`.
5. Submission validates the issue, quantity, bid price, consent, and duplicate application status.
6. `ipoService.ts` creates a typed demo application and persists it to local storage.
7. The IPO context, if used, dispatches an add action so `IpoPage` can update immediately.
8. `IpoPage` derives active applications from IPO context or rehydrates them through the service when mounted.
9. The application confirmation is shown locally or at the application route, with an explicit "No real application submitted" message.

Recommended application fields:

- `issueId`
- `lots`
- `bidPrice`
- `consent`
- `status`
- `createdAt`
- `reference`

Quantity is assumed to be entered in lots. Bid price is assumed to be a numeric value within the issue price band. These assumptions may change if the approved brief is revised.

## Failure and accessibility behavior

- Loading:
  - The submit action is disabled while the demo application is being saved.
  - The button text changes to "Submitting demo application..." and an announced status message is shown.
- Empty:
  - The IPO overview remains "0 active" until a demo application is saved.
- Error or validation:
  - Lot quantity must be a positive integer.
  - Bid price must be numeric and within the issue price band.
  - Consent is required.
  - Duplicate application for the same issue is rejected in the UI and service.
  - Missing or corrupted local-storage data displays a readable error rather than a fabricated successful application.
- Keyboard and responsive behavior:
  - Use semantic labels, `aria-describedby`, visible focus states, and `role="alert"` for validation errors.
  - Use `role="status"` for submission progress and success.
  - On narrow screens, issue summaries, form fields, and actions stack vertically.
  - Dialog markup is unnecessary if the flow uses a full protected route.

## Backend or external dependencies

No backend or external dependency is required.

IPO issue data remains illustrative. Local storage is only demo persistence and is not a durable banking or exchange record.

MFAPI behavior is unaffected and should not be confused with this feature.

## Risks and assumptions

- A route parameter exposes only a demo issue ID and must not provide real order or account identifiers.
- Local-storage persistence is device/browser-specific and may be cleared or unavailable.
- `IpoIssue` price and lot fields need typed numeric values or parsing helpers rather than ad-hoc string parsing.
- Application state should use one source of truth: context for live cross-page state, service for persistence.
- The selected issue can become unavailable between navigation and submission; the submit handler must re-check issue status.
- The feature should not imply real allotment, debit, mandate, or regulatory approval.
- Existing dashboard navigation must leave child routes and select the IPO tab consistently.

## Verification

- Run `npm run typecheck`.
- Run `npm run build`.
- Confirm open issues expose an Apply action.
- Confirm direct access to upcoming or closed issue IDs is blocked.
- Confirm incomplete and out-of-range submissions show field-level errors.
- Confirm one successful submission updates the "My applications" count.
- Confirm a duplicate submission cannot create a second active demo application.
- Confirm invalid or unavailable local-storage data shows a visible error.
- Review keyboard focus, form labels, status announcements, and narrow-screen layout.
