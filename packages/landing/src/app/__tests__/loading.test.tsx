import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';

describe('loading', () => {
  it('renders', async () => {
    const mod = await import('../loading');
    const html = renderToStaticMarkup(createElement(mod.default as never));
    expect(html).toBeTruthy();
  });
});
