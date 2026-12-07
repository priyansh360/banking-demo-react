import { afterEach, describe, expect, it, vi } from 'vitest';
import BridgeHomePage from '../../github-mcp-bridge/app/page';
import BridgeLayout, { metadata } from '../../github-mcp-bridge/app/layout';

// Reads display text from a nested React element tree without mounting another React runtime.
function collectText(node: unknown): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(collectText).join(' ');
  if (node && typeof node === 'object' && 'props' in node) {
    const props = (node as { props?: { children?: unknown } }).props;
    return collectText(props?.children);
  }
  return '';
}

describe('GitHub bridge status page and layout', () => {
  afterEach(() => vi.unstubAllEnvs());

  it('shows setup guidance when bridge variables are missing', () => {
    vi.stubEnv('GITHUB_PERSONAL_ACCESS_TOKEN', '');
    vi.stubEnv('GITHUB_OWNER', '');
    vi.stubEnv('GITHUB_REPO', '');
    expect(collectText(BridgeHomePage())).toContain('Add the required values to .env.local');
  });

  it('shows configured status without exposing the PAT', () => {
    vi.stubEnv('GITHUB_PERSONAL_ACCESS_TOKEN', 'test-secret');
    vi.stubEnv('GITHUB_OWNER', 'demo-owner');
    vi.stubEnv('GITHUB_REPO', 'demo-repo');
    const pageText = collectText(BridgeHomePage());
    expect(pageText).toContain('Configuration detected');
    expect(pageText).not.toContain('test-secret');
  });

  it('sets bridge page metadata and wraps children in the document root', () => {
    const layout = BridgeLayout({ children: 'Bridge content' });
    expect(metadata.title).toBe('GitHub MCP Bridge');
    expect(collectText(layout)).toContain('Bridge content');
  });
});
