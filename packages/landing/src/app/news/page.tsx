import type { Metadata } from 'next';
import type { FC } from 'react';
import { PiNewspaper } from 'react-icons/pi';
import NewsFeed from '@/components/NewsFeed';
import { getNews } from '@/lib/news';

export const metadata: Metadata = {
  title: 'News',
  description:
    'A curated feed of psychology news — papers, tools, datasets and industry updates.',
  alternates: { canonical: '/news' },
};

const NewsPage: FC = () => {
  const items = getNews();

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-12">
      <header className="mb-8">
        <h1 className="text-base-content flex items-center gap-2 text-3xl font-bold tracking-tight">
          <PiNewspaper className="text-primary h-7 w-7" />
          Psychology News
        </h1>
        <p className="text-base-content/60 mt-3 text-lg">
          A curated feed — maintained in{' '}
          <code className="bg-base-200 rounded px-1.5 py-0.5 text-xs">
            packages/landing/public/data/news.csv
          </code>
          .
        </p>
      </header>

      {items.length === 0 ? (
        <p className="text-base-content/50 border-base-300 rounded-box border border-dashed p-8 text-center text-sm">
          No items yet — add rows to{' '}
          <code className="bg-base-200 rounded px-1 py-0.5 text-xs">
            public/data/news.csv
          </code>{' '}
          (title, url, source, published).
        </p>
      ) : (
        <NewsFeed items={items} />
      )}
    </main>
  );
};

NewsPage.displayName = 'NewsPage';

export default NewsPage;
