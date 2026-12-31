'use client';

import type { FC } from 'react';
import { useState } from 'react';
import type { NewsItem } from '@/lib/news';

const PAGE_SIZE = 30;

const NewsFeed: FC<{ items: NewsItem[] }> = ({ items }) => {
  const [shown, setShown] = useState(PAGE_SIZE);
  const visible = items.slice(0, shown);

  return (
    <>
      <ol className="divide-base-300 divide-y">
        {visible.map((item, i) => (
          <li key={item.url + i} className="flex gap-4 py-3">
            <span className="text-base-content/35 w-6 shrink-0 pt-0.5 text-right text-sm tabular-nums">
              {i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base-content hover:text-primary font-medium">
                {item.title}
              </a>
              <p className="text-base-content/50 mt-0.5 text-xs">
                {item.source}
                {item.published && ` · ${item.published}`}
              </p>
            </div>
          </li>
        ))}
      </ol>
      {shown < items.length && (
        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={() => setShown((n) => n + PAGE_SIZE)}
            className="text-primary hover:underline">
            More
          </button>
        </div>
      )}
    </>
  );
};

NewsFeed.displayName = 'NewsFeed';

export default NewsFeed;
