import { describe, expect, it, vi } from 'vitest';

describe('main.tsx', () => {
  it('monta o app no #root', async () => {
    const root = document.createElement('div');
    root.id = 'root';
    document.body.replaceChildren(root);
    vi.resetModules();
    await import('../src/main');
    await vi.waitFor(() =>
      expect(document.getElementById('root')?.textContent).toContain('QR Trocado'),
    );
  });
  it('lança erro claro sem #root', async () => {
    document.body.replaceChildren();
    vi.resetModules();
    await expect(import('../src/main')).rejects.toThrow('#root');
  });
});
