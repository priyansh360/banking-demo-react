import { createMcpHandler } from "mcp-handler";
import { z } from "zod";

const handler = createMcpHandler((server) => {
  server.registerTool(
    "create_github_issue",
    {
      title: "Create GitHub issue from a QA finding",
      description:
        "Create one issue in the configured repository. Call only after the user explicitly asks to file confirmed QA findings.",
      inputSchema: z.object({
        title: z.string().trim().min(8).max(200),
        body: z.string().trim().min(20).max(60000),
        labels: z.array(z.string().trim().min(1).max(50)).max(10).optional(),
      }),
    },
    async ({ title, body, labels }) => {
      const token = process.env.GITHUB_PERSONAL_ACCESS_TOKEN;
      const owner = process.env.GITHUB_OWNER;
      const repo = process.env.GITHUB_REPO;

      if (!token || !owner || !repo) {
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: "Issue bridge is not configured. Set GITHUB_PERSONAL_ACCESS_TOKEN, GITHUB_OWNER, and GITHUB_REPO in .env.local.",
            },
          ],
        };
      }

      const response = await fetch(
        `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/issues`,
        {
          method: "POST",
          headers: {
            Accept: "application/vnd.github+json",
            Authorization: `Bearer ${token}`,
            "X-GitHub-Api-Version": "2022-11-28",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ title, body, ...(labels?.length ? { labels } : {}) }),
          cache: "no-store",
        },
      );

      if (!response.ok) {
        const message = await response.text();
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: `GitHub rejected issue creation (${response.status}): ${message.slice(0, 1000)}`,
            },
          ],
        };
      }

      const issue = (await response.json()) as { html_url: string; number: number; title: string };
      return {
        content: [
          {
            type: "text",
            text: `Created issue #${issue.number}: ${issue.title}\n${issue.html_url}`,
          },
        ],
      };
    },
  );
});

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export { handler as GET, handler as POST };
