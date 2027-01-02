import type { Metadata } from 'next';
import type { FC } from 'react';
import { PiArrowDown, PiMapTrifold } from 'react-icons/pi';

import Directory from '@/components/Directory';
import HeroSearch from '@/components/HeroSearch';
import RoadmapExplorer from '@/components/roadmap/RoadmapExplorer';
import RoadmapGuide from '@/components/roadmap/RoadmapGuide';
import { getCategories, getResources, getTypes } from '@/lib/resources';
import { countRoadmapTopics, getRoadmap } from '@/lib/roadmap';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const GITHUB = 'https://github.com/hieudoanm/awesome-psychology';
const SITE = 'https://hieudoanm.github.io/awesome-psychology';
const BASE = process.env.NODE_ENV === 'production' ? '/awesome-psychology' : '';

const Home: FC = () => {
  const items = getResources();
  const categories = getCategories();
  const types = getTypes();
  const roadmap = getRoadmap();
  const topicCount = countRoadmapTopics();
  const games = items.filter((item) => item.type === 'Game').length;
  const assessments = items.filter((item) => item.type === 'Assessment').length;

  return (
    <main id="top" className="mx-auto w-full max-w-6xl px-5">
      <section className="border-base-300 pt-16 pb-12 text-center sm:pt-24">
        {/* eslint-disable-next-line @next/next/no-img-element -- static SVG logo */}
        <img
          src={`${BASE}/logo.svg`}
          alt=""
          className="mx-auto mb-6 h-16 w-16"
          width={64}
          height={64}
        />
        <p className="text-primary mb-4 inline-flex items-center gap-2 text-sm font-bold tracking-wide uppercase">
          <PiMapTrifold className="h-4 w-4" />
          Interactive learning path
        </p>
        <h1 className="text-base-content text-4xl font-bold tracking-tight sm:text-6xl">
          Psychology Roadmap
        </h1>
        <p className="text-base-content/60 mx-auto mt-5 max-w-3xl text-lg leading-relaxed">
          A step-by-step path through psychology foundations, clinical literacy,
          self-assessment, reflective practice and cognitive training — powered
          by {items.length} interactive open resources.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href="#roadmap" className="btn btn-primary gap-2">
            Start the roadmap
            <PiArrowDown className="h-4 w-4" />
          </a>
          <a href="#directory" className="btn btn-outline">
            Browse the directory
          </a>
        </div>
        <dl className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm">
          {[
            [`${roadmap.stages.length}`, 'stages'],
            [`${topicCount}`, 'topics'],
            [`${assessments}`, 'assessments'],
            [`${games}`, 'games'],
            [`${categories.length}`, 'categories'],
          ].map(([value, label]) => (
            <div key={label} className="flex items-baseline gap-1.5">
              <dt className="text-base-content font-semibold">{value}</dt>
              <dd className="text-base-content/50">{label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="roadmap" aria-labelledby="roadmap-heading" className="py-10">
        <div className="mb-8 max-w-3xl">
          <p className="text-primary text-sm font-bold tracking-wide uppercase">
            The roadmap
          </p>
          <h2
            id="roadmap-heading"
            className="text-base-content mt-2 text-3xl font-bold tracking-tight">
            Learn in sequence, practise in context
          </h2>
          <p className="text-base-content/60 mt-4 leading-relaxed">
            Click a topic to open guidance and links, then mark it as learning,
            done or skipped. Progress is stored locally in your browser.
          </p>
        </div>
        <RoadmapExplorer roadmap={roadmap} />
      </section>

      <RoadmapGuide />

      <section
        id="directory"
        aria-labelledby="directory-heading"
        className="border-base-300 border-t py-12">
        <div className="mb-8 text-center">
          <p className="text-primary text-sm font-bold tracking-wide uppercase">
            Open data
          </p>
          <h2
            id="directory-heading"
            className="text-base-content mt-2 text-3xl font-bold tracking-tight">
            Browse the full directory
          </h2>
          <p className="text-base-content/60 mx-auto mt-4 max-w-2xl leading-relaxed">
            Search and filter the same machine-readable catalogue that powers
            the roadmap, including {types.length} resource types across{' '}
            {categories.length} categories.
          </p>
          <div className="mt-7">
            <HeroSearch />
          </div>
        </div>
        <Directory items={items} categories={categories} types={types} />
      </section>

      <footer className="border-base-300 text-base-content/50 mt-8 border-t py-8 text-center text-sm">
        Resources live in{' '}
        <code className="bg-base-200 rounded px-1.5 py-0.5 text-xs">
          packages/data/resources.csv
        </code>{' '}
        and roadmap ordering lives in{' '}
        <code className="bg-base-200 rounded px-1.5 py-0.5 text-xs">
          packages/data/roadmap.json
        </code>
        — see{' '}
        <a
          href={`${GITHUB}/blob/master/CONTRIBUTING.md`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline">
          CONTRIBUTING.md
        </a>{' '}
        to improve either. Machine-readable exports are mirrored at{' '}
        <a href={SITE} className="text-primary hover:underline">
          {SITE.replace('https://', '')}
        </a>
        .
      </footer>
    </main>
  );
};

export default Home;
