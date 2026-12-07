# Banking Demo

A responsive React, TypeScript, and Vite banking dashboard used to demonstrate account, transfer, deposit, and investment workflows. Account and transaction information is illustrative demo data; this project is not a banking backend.

## Run the banking dashboard

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

The Vite development server prints the local URL. Demo login credentials are documented in `AGENTS.md` for this training project.

Useful checks:

```bash
npm run typecheck
npm run build
npm test
```

Vitest cases cover the banking services, reducers and contexts, reusable components, every page, app routing, and the GitHub bridge tools and status UI. Static CSS and type-only definitions are validated through build/type checks rather than runtime unit tests.

## Features

- Responsive dashboard navigation for Accounts, Send Money, Deposits, Mutual Funds, Demat, and IPO.
- Demo payee, account, and transaction flows with protected child routes.
- Mutual Funds scheme search and NAV data from MFAPI.
- Repository-specific AI SDLC roles and the `/qa-review` workflow in `.github/` and `docs/ai-sdlc/`.

## QA GitHub issue bridge

The optional `github-mcp-bridge/` folder contains a separate local Next.js MCP server for GitHub issue and pull request workflows.

1. Copy `github-mcp-bridge/.env.local.example` to `github-mcp-bridge/.env.local`.
2. Set `GITHUB_PERSONAL_ACCESS_TOKEN`, `GITHUB_OWNER`, and `GITHUB_REPO` in `.env.local`. Use a fine-grained PAT with **Issues: Read and write** and **Pull requests: Read and write** access to the target repository.
3. In `github-mcp-bridge/`, install dependencies and start the bridge:

   ```bash
   npm install
   npm run dev
   ```

4. Keep the bridge running at `http://127.0.0.1:3210`, and reload the workspace MCP connection if needed.
5. In VS Code Copilot Chat, select **QA Reviewer** and run `/qa-review`. Ask explicitly to create an issue for confirmed findings; a normal review does not create one.

To have QA execute the suite, ask it to verify the tests. If one or more test cases fail, it is authorized to file one GitHub issue listing the confirmed failures through the MCP bridge.

The MCP endpoint is `http://127.0.0.1:3210/api/mcp`. It exposes `create_github_issue`, `list_github_issues`, `read_github_issue`, and `create_github_pull_request`, using the owner/repository configured in the bridge environment. The PAT stays in the ignored `.env.local`; do not commit or expose it. More setup details are in [`github-mcp-bridge/README.md`](github-mcp-bridge/README.md).
