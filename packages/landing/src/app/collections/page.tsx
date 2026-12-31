import CollectionsGrid from '@/components/CollectionsGrid';
import { getCollections } from '@/lib/resources';
import type { Metadata } from 'next';
import type { FC } from 'react';

export const metadata: Metadata = {
  title: 'Collections',
  description:
    'Curated collections of psychology resources — theory, clinical screening, wellbeing and cognitive training.',
  alternates: { canonical: '/collections' },
};

const CollectionsPage: FC = () => (
  <main className="mx-auto w-full max-w-4xl px-5 py-12">
    <header className="mb-10">
      <h1 className="text-base-content text-3xl font-bold tracking-tight">
        Collections
      </h1>
      <p className="text-base-content/60 mt-3 max-w-xl text-lg">
        Curated groupings of resources across categories — maintained in{' '}
        <code className="bg-base-200 rounded px-1.5 py-0.5 text-xs">
          packages/data/collections.json
        </code>
        .
      </p>
    </header>

    <CollectionsGrid collections={getCollections()} />
  </main>
);

CollectionsPage.displayName = 'CollectionsPage';

export default CollectionsPage;
