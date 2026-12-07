---
name: qa-review
description: Review current banking demo changes against requirements, routes, UI states, accessibility, and project checks. Use when asked to QA or review a feature or bug fix.
disable-model-invocation: true
---

# QA Review

Use this skill when the user invokes `/qa-review`. Follow the QA Reviewer role in `.github/agents/05-qa.agent.md`. This is a review-only task: do not edit files or fix findings. Creating a GitHub issue is allowed only when the user explicitly asks to file the findings.

## Review process

1. Use any feature brief, acceptance criteria, or review focus supplied after the command. If none is supplied, inspect the current Git changes and relevant surrounding code.
2. Check route entry, dashboard tab selection, and return navigation, including protected child routes.
3. Check loading, empty, validation, success, and error states for changed flows.
4. Review mobile layout, form labels, keyboard interaction, and semantic controls where relevant.
5. Check that illustrative demo data and external API data are clearly distinguished and accurately described.
6. For application changes, run `npm run typecheck` and `npm run build`; report their actual results. Do not claim visual or browser behavior was verified unless you inspected it.
7. If the user explicitly asks to create an issue, file one issue for the confirmed findings using `githubBridge/create_github_issue`. Use actionable evidence from the review, avoid duplicates when the available context makes that apparent, and return the issue link. A `/qa-review` request alone does not authorize issue creation.
8. If the user asks to verify the new test suite, run `npm test`. If test cases fail, the user has authorized one GitHub issue for that verification run; include the failed test names, source test files, expected behavior, and concise failure details. Do not file an issue if no test case ran or the command failed to start.

## Response format

1. List findings first, ordered by severity. Include the file and line, user-visible impact, and a concise explanation. If no issues are found, say so.
2. Summarize which acceptance criteria you reviewed.
3. List checks run and their results, and identify anything that remains unverified.

Do not create issues unless explicitly requested. Do not commit, push, merge, deploy, or send other messages during a QA review.
