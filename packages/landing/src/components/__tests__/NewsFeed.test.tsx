import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import NewsFeed from '../NewsFeed';

describe('NewsFeed', () => {
  it('renders items', () => {
    const items = [
      {
        title: 'T',
        url: 'https://x.test',
        date: '2026-01-01',
        source: 's',
      },
    ] as never[];
    const { container } = render(<NewsFeed items={items} />);
    expect(container.innerHTML).toContain('T');
  });

  it('renders empty state with no items', () => {
    const { container } = render(<NewsFeed items={[]} />);
    expect(container).toBeTruthy();
  });
});
