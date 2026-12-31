import { renderToStaticMarkup } from 'react-dom/server';
import type { ReactElement } from 'react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
  useParams: () => ({}),
}));

describe('root layout', () => {
  it('renders', async () => {
    const mod = await import('../layout');
    const el = await mod.default({ children: null });
    const html = renderToStaticMarkup(el as ReactElement);
    expect(html).toBeTruthy();
  });
});
