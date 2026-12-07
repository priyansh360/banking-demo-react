---
applyTo: "src/**/*.tsx,src/**/*.ts,src/**/*.css"
---

# Quality review instructions

- Compare changes with the request and acceptance criteria before suggesting extra scope.
- Review navigation from dashboard tabs and protected child routes, including return paths.
- Consider success, loading, empty, validation, and failure states for each changed interaction.
- Check responsive layout and keyboard-accessible interaction patterns.
- Run the repository typecheck and build when required. Distinguish automated checks from manual visual review.
- Report actionable findings with severity and file/line references. Do not modify code during a review-only request.
