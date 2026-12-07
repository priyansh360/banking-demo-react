# GitHub MCP Bridge

A local Next.js MCP server that lets authorized repository agents find and read issues, create issues, and open pull requests in one configured GitHub repository.

## Configure

1. Copy `.env.local.example` to `.env.local`.
2. Set `GITHUB_PERSONAL_ACCESS_TOKEN`, `GITHUB_OWNER`, and `GITHUB_REPO` in `.env.local`. Use a fine-grained PAT scoped to this repository with **Issues: Read and write** and **Pull requests: Read and write** permissions. Creating a PR requires its head branch to already exist on GitHub.
3. Install dependencies with `npm install`.
4. Start the service with `npm run dev`.
5. Keep the service running while using the QA Reviewer. It listens only on `127.0.0.1:3210`.

The MCP endpoint is `http://127.0.0.1:3210/api/mcp`. It exposes four tools: `create_github_issue`, `list_github_issues`, `read_github_issue`, and `create_github_pull_request`. The tools always use the configured owner/repository and do not accept arbitrary repository targets from tool calls.

## Use from QA Reviewer

Select **QA Reviewer** and run `/qa-review`. To file an issue, explicitly request it, for example:

> `/qa-review Review the current changes and create a GitHub issue for confirmed findings.`

The QA agent should not create an issue on a normal review request.

## Use from Frontend Developer

Ask the **Frontend Developer** to find or fix a specific issue. It can list issues, read the selected issue and its comments, implement the requested fix, and run checks. Ask explicitly for a pull request when you want one; the agent creates it only after the fix branch exists on GitHub. The agent does not merge the PR.

## Security notes

- `.env.local` is ignored by Git. Never commit the PAT.
- The endpoint binds to loopback; don't expose it through a public tunnel or bind it to a network interface.
- GitHub's API permissions for the PAT still limit what the bridge can do. For creating branches with Git, the user's Git remote credentials must also permit pushes.
