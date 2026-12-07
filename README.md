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
```

## Features

- Responsive dashboard navigation for Accounts, Send Money, Deposits, Mutual Funds, Demat, and IPO.
- Demo payee, account, and transaction flows with protected child routes.
- Mutual Funds scheme search and NAV data from MFAPI.
- Repository-specific AI SDLC roles and the `/qa-review` workflow in `.github/` and `docs/ai-sdlc/`.

## QA GitHub issue bridge

The optional `qa-issue-bridge/` folder contains a separate local Next.js MCP server. It gives the QA Reviewer one tool to file confirmed findings in the configured GitHub repository.

1. Copy `qa-issue-bridge/.env.local.example` to `qa-issue-bridge/.env.local`.
2. Set `GITHUB_PERSONAL_ACCESS_TOKEN`, `GITHUB_OWNER`, and `GITHUB_REPO` in `.env.local`. Use a fine-grained PAT with **Issues: Read and write** access to the target repository.
3. In `qa-issue-bridge/`, install dependencies and start the bridge:

   ```bash
   npm install
   npm run dev
   ```

4. Keep the bridge running at `http://127.0.0.1:3210`, and reload the workspace MCP connection if needed.
5. In VS Code Copilot Chat, select **QA Reviewer** and run `/qa-review`. Ask explicitly to create an issue for confirmed findings; a normal review does not create one.

The MCP endpoint is `http://127.0.0.1:3210/api/mcp`. It exposes only `create_github_issue` and uses the owner/repository configured in the bridge environment. The PAT stays in the ignored `.env.local`; do not commit or expose it. More setup details are in [`qa-issue-bridge/README.md`](qa-issue-bridge/README.md).
