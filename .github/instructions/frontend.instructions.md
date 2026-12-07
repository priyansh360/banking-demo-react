---
applyTo: "src/pages/**/*.tsx,src/components/**/*.tsx,src/styles/**/*.css"
---

# Frontend and responsive UI instructions

- Reuse shared dashboard chrome and existing CSS patterns before adding parallel UI.
- Use semantic headings, explicit form labels, visible focus states, and accessible names for icon-only buttons.
- Support the narrow-screen layout; the dashboard's top navigation becomes a sidebar on mobile.
- Keep route-level screens in one page component and extract repeated visual patterns into focused components.
- Use Bootstrap already installed in the project; do not add a second component framework without approval.
- Keep API feedback visible and human-readable. Do not hide failures behind empty results.
