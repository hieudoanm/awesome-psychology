import type { Metadata } from 'next';
import type { FC } from 'react';
import Link from 'next/link';
import {
  PiArrowRight,
  PiBookOpen,
  PiBrain,
  PiChartBar,
  PiFirstAid,
  PiGlobe,
  PiGraduationCap,
} from 'react-icons/pi';

import Directory from '@/components/Directory';
import HeroSearch from '@/components/HeroSearch';
import ResourceCard from '@/components/ResourceCard';
import {
  collectionPath,
  getCategories,
  getCollections,
  getResources,
  getTypes,
} from '@/lib/resources';
import type { Resource } from '@awesome-psychology/data/resources';
import Reveal from '@/components/Reveal';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const GITHUB = 'https://github.com/hieudoanm/awesome-psychology';
const SITE = 'https://hieudoanm.github.io/awesome-psychology';
const BASE = process.env.NODE_ENV === 'production' ? '/awesome-psychology' : '';

const CATEGORY_ICONS: Record<string, FC<{ className?: string }>> = {
  'Theory Notes': PiBookOpen,
  'Clinical Notes': PiFirstAid,
  Practices: PiGraduationCap,
  'Assessment Scales': PiChartBar,
  'Cognitive Games': PiBrain,
};

const FEATURED_NAMES = [
  'Big Five Inventory',
  'Patient Health Questionnaire',
  'Satisfaction With Life Scale',
  'Mindfulness',
  'N-Back',
  '2048',
  'Sudoku',
  'Masyu',
];

const Home: FC = () => {
  const items = getResources();
  const categories = getCategories();
  const types = getTypes();
  const collections = getCollections();
  const subcategories = new Set(items.map((item) => item.subcategory)).size;

  const countByCategory = (name: string): number =>
    items.filter((item: Resource) => item.category === name).length;

  // One card per name — prefer the tool/dataset record over its methods paper.
  const byName = new Map<string, Resource>();
  for (const item of items) {
    const existing = byName.get(item.name);
    if (
      !existing ||
      (existing.type === 'Paper' && item.type !== 'Paper') ||
      (existing.type === 'Book' &&
        item.type !== 'Book' &&
        item.type !== 'Paper')
    ) {
      byName.set(item.name, item);
    }
  }
  const featured = FEATURED_NAMES.flatMap((name) => {
    const item = byName.get(name);
    return item ? [item] : [];
  });

  return (
    <main id="top" className="mx-auto w-full max-w-6xl px-5">
      {/* Hero */}
      <section className="border-base-300 pt-16 pb-12 text-center sm:pt-24">
        {/* eslint-disable-next-line @next/next/no-img-element -- static SVG logo */}
        <img
          src={`${BASE}/logo.svg`}
          alt=""
          className="mx-auto mb-6 h-16 w-16"
          width={64}
          height={64}
        />
        <h1 className="text-base-content text-4xl font-bold tracking-tight sm:text-5xl">
          Psychology learning, structured.
        </h1>
        <p className="text-base-content/60 mx-auto mt-4 max-w-2xl text-lg">
          A machine-readable catalogue of interactive psychology notes,
          validated self-report scales and cognitive games — searchable,
          filterable and reusable as open data.
        </p>
        <div className="mt-8">
          <Reveal mode="animate" duration={0.55} y={24}>
            <HeroSearch />
          </Reveal>
        </div>
        <dl className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm">
          {[
            [`${items.length}`, 'resources'],
            [`${categories.length}`, 'categories'],
            [`${types.length}`, 'types'],
            [`${subcategories}`, 'subcategories'],
            [`${collections.length}`, 'collections'],
          ].map(([value, label]) => (
            <div key={label} className="flex items-baseline gap-1.5">
              <dt className="text-base-content font-semibold">{value}</dt>
              <dd className="text-base-content/50">{label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Explore by category */}
      <section aria-labelledby="categories-heading" className="py-10">
        <div className="mb-6 flex items-end justify-between">
          <h2
            id="categories-heading"
            className="text-base-content text-2xl font-bold">
            Explore by category
          </h2>
          <span className="text-base-content/50 text-sm">
            {categories.length} categories
          </span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const Icon = CATEGORY_ICONS[cat] ?? PiGlobe;
            return (
              <Link
                key={cat}
                href={`/?category=${encodeURIComponent(cat)}`}
                className="card border-base-300 bg-base-100 hover:border-primary/40 group border transition-colors">
                <div className="card-body gap-2 p-4">
                  <div className="flex items-center justify-between">
                    <Icon className="text-primary h-5 w-5" />
                    <span className="text-base-content/40 text-xs font-medium">
                      {countByCategory(cat)}
                    </span>
                  </div>
                  <h3 className="group-hover:text-primary text-sm font-semibold transition-colors">
                    {cat}
                  </h3>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured collections */}
      <section aria-labelledby="collections-heading" className="py-10">
        <div className="mb-6 flex items-end justify-between">
          <h2
            id="collections-heading"
            className="text-base-content text-2xl font-bold">
            Featured collections
          </h2>
          <Link
            href="/collections"
            className="text-primary inline-flex items-center gap-1 text-sm font-medium hover:underline">
            All collections <PiArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((collection) => (
            <Link
              key={collection.slug}
              href={collectionPath(collection)}
              className="card border-base-300 bg-base-100 hover:border-secondary/50 group border transition-colors">
              <div className="card-body gap-2 p-4">
                <div className="flex items-center justify-between">
                  <h3 className="group-hover:text-secondary text-sm font-semibold transition-colors">
                    {collection.title}
                  </h3>
                  <span className="text-base-content/40 text-xs">
                    {collection.resources.length}
                  </span>
                </div>
                <p className="text-base-content/55 line-clamp-2 text-xs leading-relaxed">
                  {collection.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured resources */}
      <section aria-labelledby="featured-heading" className="py-10">
        <div className="mb-6 flex items-end justify-between">
          <h2
            id="featured-heading"
            className="text-base-content text-2xl font-bold">
            Featured resources
          </h2>
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary inline-flex items-center gap-1 text-sm font-medium hover:underline">
            Suggest one <PiArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((resource) => (
            <ResourceCard key={resource.slug} resource={resource} />
          ))}
        </div>
      </section>

      {/* Full directory */}
      <section aria-labelledby="directory-heading" className="py-10">
        <h2 id="directory-heading" className="sr-only">
          Resource directory
        </h2>
        <Directory items={items} categories={categories} types={types} />
      </section>

      <footer className="border-base-300 text-base-content/50 mt-8 border-t py-8 text-center text-sm">
        Entries live in{' '}
        <code className="bg-base-200 rounded px-1.5 py-0.5 text-xs">
          packages/data/resources.csv
        </code>{' '}
        — see{' '}
        <a
          href={`${GITHUB}/blob/master/CONTRIBUTING.md`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline">
          CONTRIBUTING.md
        </a>{' '}
        to add one. Machine-readable CSV and JSON exports are mirrored at{' '}
        <a href={SITE} className="text-primary hover:underline">
          {SITE.replace('https://', '')}
        </a>
        .
      </footer>
    </main>
  );
};

export default Home;
