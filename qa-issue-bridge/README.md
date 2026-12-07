# QA GitHub Issue Bridge

A local Next.js MCP server that lets the QA Reviewer create an issue in one configured GitHub repository.

## Configure

1. Copy `.env.local.example` to `.env.local`.
2. Set `GITHUB_PERSONAL_ACCESS_TOKEN`, `GITHUB_OWNER`, and `GITHUB_REPO` in `.env.local`. Use a fine-grained PAT scoped to this repository with **Issues: Read and write** permission.
3. Install dependencies with `npm install`.
4. Start the service with `npm run dev`.
5. Keep the service running while using the QA Reviewer. It listens only on `127.0.0.1:3210`.

The MCP endpoint is `http://127.0.0.1:3210/api/mcp`. It exposes only `create_github_issue` and does not accept arbitrary owner/repository values from tool calls.

## Use from QA Reviewer

Select **QA Reviewer** and run `/qa-review`. To file an issue, explicitly request it, for example:

> `/qa-review Review the current changes and create a GitHub issue for confirmed findings.`

The QA agent should not create an issue on a normal review request.

## Security notes

- `.env.local` is ignored by Git. Never commit the PAT.
- The endpoint binds to loopback; don't expose it through a public tunnel or bind it to a network interface.
- GitHub's API permissions for the PAT still limit what the bridge can do.
