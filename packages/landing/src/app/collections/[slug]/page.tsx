import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { FC } from 'react';
import { PiArrowLeft } from 'react-icons/pi';
import ResourceCard from '@/components/ResourceCard';
import { getCollectionBySlug, getCollections } from '@/lib/resources';

export const dynamicParams = false;

export function generateStaticParams() {
  return getCollections().map((collection) => ({
    slug: collection.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) return {};
  return {
    title: collection.title,
    description: collection.description,
    alternates: { canonical: `/collections/${collection.slug}` },
  };
}

const CollectionPage: FC<{ params: Promise<{ slug: string }> }> = async ({
  params,
}) => {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) notFound();

  const others = getCollections().filter((c) => c.slug !== collection.slug);

  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-12">
      <nav aria-label="Breadcrumb" className="mb-6">
        <Link
          href="/collections"
          className="text-base-content/50 hover:text-primary inline-flex items-center gap-1.5 text-sm transition-colors">
          <PiArrowLeft className="h-3.5 w-3.5" />
          All collections
        </Link>
      </nav>

      <header className="mb-10 max-w-2xl">
        <h1 className="text-base-content text-3xl font-bold tracking-tight">
          {collection.title}
        </h1>
        <p className="text-base-content/60 mt-3 text-lg leading-relaxed">
          {collection.description}
        </p>
        <p className="text-base-content/45 mt-3 text-sm">
          {collection.resources.length} resources · curated in{' '}
          <code className="bg-base-200 rounded px-1.5 py-0.5 text-xs">
            collections.json
          </code>
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {collection.resources.map((resource) => (
          <ResourceCard key={resource.slug} resource={resource} />
        ))}
      </div>

      {others.length > 0 && (
        <section className="mt-14" aria-labelledby="other-collections">
          <h2
            id="other-collections"
            className="text-base-content mb-4 text-lg font-bold">
            Other collections
          </h2>
          <div className="flex flex-wrap gap-2">
            {others.map((other) => (
              <Link
                key={other.slug}
                href={`/collections/${other.slug}`}
                className="badge badge-outline hover:badge-primary badge-lg transition-colors">
                {other.title} · {other.resources.length}
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
};

CollectionPage.displayName = 'CollectionPage';

export default CollectionPage;
