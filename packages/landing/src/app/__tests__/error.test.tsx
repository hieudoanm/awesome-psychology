import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';

describe('error', () => {
  it('renders', async () => {
    const mod = await import('../error');
    const html = renderToStaticMarkup(
      createElement(mod.default as never, {
        error: new Error('x'),
        reset: () => undefined,
      })
    );
    expect(html).toBeTruthy();
  });
});
