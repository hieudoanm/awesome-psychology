import { renderToStaticMarkup } from 'react-dom/server';
import type { ReactElement } from 'react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
  usePathname: () => '/collections',
  useSearchParams: () => new URLSearchParams(),
  useParams: () => ({}),
}));

describe('collections page', () => {
  it('renders without crashing', async () => {
    const mod = await import('../page');
    const props = {
      params: Promise.resolve({}),
      searchParams: Promise.resolve({}),
    };
    const result = await (mod.default as (p: unknown) => unknown)(props);
    const html = renderToStaticMarkup(result as ReactElement);
    expect(html.length).toBeGreaterThan(0);
  });
});
