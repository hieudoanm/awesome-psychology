import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getNews } from '@/lib/news';

const fsMock = vi.hoisted(() => ({ readFileSync: vi.fn() }));

vi.mock('node:fs', () => ({ readFileSync: fsMock.readFileSync }));

describe('getNews', () => {
  beforeEach(() => fsMock.readFileSync.mockReset());

  it('parses quoted fields, escaped quotes, commas and CRLF rows', () => {
    fsMock.readFileSync.mockReturnValue(
      'title,url,source,published\r\n' +
        '"Hello, ""World""",https://www.example.com/a,Example,2025-01-01\r\n' +
        'Fallback,https://www.example.org/post,,2025-01-02\r\n'
    );

    expect(getNews()).toEqual([
      {
        title: 'Hello, "World"',
        url: 'https://www.example.com/a',
        source: 'Example',
        published: '2025-01-01',
      },
      {
        title: 'Fallback',
        url: 'https://www.example.org/post',
        source: 'example.org',
        published: '2025-01-02',
      },
    ]);
  });

  it('supports embedded newlines in quotes and rows without a trailing newline', () => {
    fsMock.readFileSync.mockReturnValue(
      'title,url,source,published\n"Multi\nline",https://x.test/a,,\nFinal,https://x.test/f,,2026-02-03'
    );

    const items = getNews();
    expect(items).toHaveLength(2);
    expect(items[0].title).toBe('Multi\nline');
    expect(items[1].published).toBe('2026-02-03');
  });

  it('returns an empty list when the file cannot be read or has no header', () => {
    fsMock.readFileSync.mockImplementationOnce(() => {
      throw new Error('missing');
    });
    expect(getNews()).toEqual([]);

    fsMock.readFileSync.mockReturnValueOnce('');
    expect(getNews()).toEqual([]);
  });

  it('handles missing columns, invalid URLs and incomplete rows', () => {
    fsMock.readFileSync.mockReturnValue(
      'url,title\n' +
        'https://x.test/kept,Kept\n' +
        'not-a-url,Invalid source fallback\n' +
        ',Missing url\n' +
        'https://x.test/missing-title,\n'
    );

    expect(getNews()).toEqual([
      {
        title: 'Kept',
        url: 'https://x.test/kept',
        source: 'x.test',
        published: '',
      },
      {
        title: 'Invalid source fallback',
        url: 'not-a-url',
        source: '',
        published: '',
      },
    ]);
  });

  it('ignores blank rows and supports carriage-return-only newlines', () => {
    fsMock.readFileSync.mockReturnValue(
      'title,url,source,published\r\rOne,https://one.test,,2024-01-01\r,\rTwo,https://two.test,,'
    );

    const items = getNews();
    expect(items.map((item) => item.title)).toEqual(['One', 'Two']);
  });
});
