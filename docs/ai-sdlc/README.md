# AI-assisted SDLC workflow

This workflow gives a feature request a clear path from customer need to reviewed code. It supplements `AGENTS.md`; it does not replace it.

## Roles

Repository custom agents are in `.github/agents/`:

1. **Business Analyst** — prepares a feature brief with customer outcomes and acceptance criteria.
2. **Solution Architect** — maps accepted scope to pages, routes, state, services, and data contracts.
3. **Frontend Developer** — implements approved React UI and behavior.
4. **Backend Developer** — defines or implements server-side work only when a backend is explicitly in scope. This repository currently has no first-party backend.
5. **QA Reviewer** — checks acceptance criteria, navigation, responsive behavior, application states, and available checks.

## Suggested workflow

1. Give the Business Analyst the request and relevant reference. Ask for `templates/feature-brief.md`.
2. Give the brief to the Solution Architect. Ask for `templates/architecture-note.md`.
3. Review and accept the brief and plan. Use the Frontend Developer for the agreed client changes. Add the Backend Developer only when the task needs a server or a defined API contract.
4. Ask the QA Reviewer to compare the finished change with the acceptance criteria and report gaps.
5. A person reviews the diff and decides whether to commit, push, or release it.

The agents can be selected as custom agents in supported GitHub Copilot tooling. If a tool does not support repository custom agents, use these files as role prompts in order.

To run a review of the current changes in VS Code Copilot chat, select the **QA Reviewer** agent and use `/qa-review`. The workspace skill is `.github/skills/qa-review/SKILL.md`; it is manual-invocation only and follows the QA role profile in `.github/agents/05-qa.agent.md`. For GitHub issue and PR operations, start the local Next.js MCP server in `github-mcp-bridge/` and configure its `.env.local` as described in that folder's README. The QA Reviewer can create issues when explicitly asked; when asked to verify the test suite, it is authorized to file one issue for confirmed failing test cases. The Frontend Developer can list and read issues, fix requested issues, and create a PR when explicitly asked.

## Practical use cases

- New feature: brief → route and component plan → implementation → acceptance review.
- Bug fix: capture expected and actual route behavior → trace state and routes → focused fix → regression review.
- External API integration: define response and failure states → map service and types → implement UI → verify loading, empty, and error behavior.
- Future backend work: agree on schemas and authorization first, then implement only in an identified backend project.

## Project boundaries

- This is a React/TypeScript/Vite frontend demo, not a banking backend.
- Account, payee, transaction, and deposit values are examples. MFAPI is a separate external service used by Mutual Funds.
- Do not describe demo data as real banking data or investment advice.
- Do not expose secrets or private customer information in source, prompts, logs, examples, or commits.
- The usual application checks are `npm run typecheck` and `npm run build`. A passing build does not replace browser or visual review.
- Agent roles do not authorize external actions. A human must explicitly authorize commits, pushes, merges, deployments, or messages.
