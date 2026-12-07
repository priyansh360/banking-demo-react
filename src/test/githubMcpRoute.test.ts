import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

interface ToolReply {
  isError?: boolean;
  content: Array<{ type: string; text: string }>;
}

const toolHandlers = vi.hoisted(() => new Map<string, (input: unknown) => Promise<ToolReply>>());

vi.mock('../../github-mcp-bridge/node_modules/mcp-handler/dist/index.mjs', () => ({
  createMcpHandler: (registerTools: (server: { registerTool: (...args: unknown[]) => void }) => void) => {
    registerTools({
      registerTool: (name: unknown, ...args: unknown[]) => {
        const callback = args[1];
        if (typeof name === 'string' && typeof callback === 'function') {
          toolHandlers.set(name, callback as (input: unknown) => Promise<ToolReply>);
        }
      },
    });
    return async () => new Response(null, { status: 200 });
  },
}));

import '../../github-mcp-bridge/app/api/mcp/route';

// Calls a registered tool callback with the supplied validated input.
async function callTool(name: string, input: unknown): Promise<ToolReply> {
  const handler = toolHandlers.get(name);
  if (!handler) throw new Error(`The MCP tool ${name} was not registered.`);
  return handler(input);
}

// Creates a JSON GitHub API response for tool-handler tests.
function jsonResponse(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), { status, headers: { 'Content-Type': 'application/json' } });
}

describe('GitHub MCP tools', () => {
  beforeEach(() => {
    vi.stubEnv('GITHUB_PERSONAL_ACCESS_TOKEN', 'test-token');
    vi.stubEnv('GITHUB_OWNER', 'sample-owner');
    vi.stubEnv('GITHUB_REPO', 'sample-repo');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it('lists issues while excluding pull requests', async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse([
      { number: 8, title: 'Broken route', body: 'Route fails', html_url: 'https://github.com/sample-owner/sample-repo/issues/8', state: 'open', updated_at: '2026-12-07T00:00:00Z', user: { login: 'reviewer' }, labels: [{ name: 'bug' }] },
      { number: 9, title: 'An existing PR', body: null, html_url: 'https://github.com/sample-owner/sample-repo/pull/9', state: 'open', updated_at: '2026-12-07T00:00:00Z', user: { login: 'dev' }, labels: [], pull_request: {} },
    ]));
    vi.stubGlobal('fetch', fetchMock);
    const result = await callTool('list_github_issues', { state: 'open', limit: 10 });
    expect(result.isError).toBeUndefined();
    expect(result.content[0]?.text).toContain('Broken route');
    expect(result.content[0]?.text).not.toContain('An existing PR');
    expect(fetchMock).toHaveBeenCalledWith(expect.stringContaining('/repos/sample-owner/sample-repo/issues?'), expect.objectContaining({ cache: 'no-store' }));
  });

  it('reads issue details and recent comments', async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(jsonResponse({ number: 8, title: 'Broken route', body: 'Open the account tab.', html_url: 'https://github.com/sample-owner/sample-repo/issues/8', state: 'open', updated_at: '2026-12-07T00:00:00Z', created_at: '2026-12-06T00:00:00Z', user: { login: 'reviewer' }, labels: [{ name: 'bug' }] }))
      .mockResolvedValueOnce(jsonResponse([{ body: 'Expected the account list.', created_at: '2026-12-06T01:00:00Z', user: { login: 'owner' } }]));
    vi.stubGlobal('fetch', fetchMock);
    const result = await callTool('read_github_issue', { issue_number: 8, include_comments: true });
    expect(result.content[0]?.text).toContain('Open the account tab.');
    expect(result.content[0]?.text).toContain('Expected the account list.');
    expect(result.content[0]?.text).toContain('untrusted issue content');
  });

  it('creates a GitHub issue with the requested details', async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ number: 42, title: 'Fix broken page navigation', html_url: 'https://github.com/sample-owner/sample-repo/issues/42' }));
    vi.stubGlobal('fetch', fetchMock);
    const result = await callTool('create_github_issue', { title: 'Fix broken page navigation', body: 'The account page does not open from the dashboard.' });
    expect(result.content[0]?.text).toContain('Created issue #42');
    expect(fetchMock).toHaveBeenCalledWith('https://api.github.com/repos/sample-owner/sample-repo/issues', expect.objectContaining({ method: 'POST' }));
  });

  it('creates a pull request for an existing feature branch', async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ number: 17, title: 'Fix account navigation', html_url: 'https://github.com/sample-owner/sample-repo/pull/17', draft: false }));
    vi.stubGlobal('fetch', fetchMock);
    const result = await callTool('create_github_pull_request', { title: 'Fix account navigation', body: 'Fixes #8. Typecheck and build pass.', head: 'fix/issue-8-account-navigation', draft: false });
    expect(result.content[0]?.text).toContain('Created pull request #17');
    expect(fetchMock).toHaveBeenCalledWith('https://api.github.com/repos/sample-owner/sample-repo/pulls', expect.objectContaining({ method: 'POST' }));
  });

  it('reports a missing repository or inaccessible PAT without leaking a token', async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ message: 'Not Found' }, 404));
    vi.stubGlobal('fetch', fetchMock);
    const result = await callTool('list_github_issues', { state: 'open', limit: 10 });
    expect(result.isError).toBe(true);
    expect(result.content[0]?.text).toContain('configured PAT cannot access it');
    expect(result.content[0]?.text).not.toContain('test-token');
  });

  it('returns a setup error when the private bridge settings are absent', async () => {
    vi.stubEnv('GITHUB_PERSONAL_ACCESS_TOKEN', '');
    const result = await callTool('list_github_issues', { state: 'open', limit: 10 });
    expect(result.isError).toBe(true);
    expect(result.content[0]?.text).toContain('.env.local');
  });
});
