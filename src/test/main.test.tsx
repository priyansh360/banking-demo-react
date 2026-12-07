import { beforeEach, describe, expect, it, vi } from 'vitest';

const mount = vi.hoisted(() => ({ createRoot: vi.fn(), render: vi.fn() }));

vi.mock('react-dom/client', () => ({ default: { createRoot: mount.createRoot } }));
vi.mock('@/App', () => ({ default: () => null }));

describe('browser entry point', () => {
  beforeEach(() => {
    document.body.innerHTML = '<div id="root"></div>';
    mount.render.mockClear();
    mount.createRoot.mockReturnValue({ render: mount.render });
    vi.resetModules();
  });

  it('mounts the app into the root element', async () => {
    const root = document.getElementById('root');
    await import('@/main');
    expect(mount.createRoot).toHaveBeenCalledWith(root);
    expect(mount.render).toHaveBeenCalledOnce();
  });
});
