// Regenerate the root README.md as an awesome-list from resources.csv.
// Run: node scripts/to-readme.ts  (Node 26 strips types natively)
// The README is GENERATED — edit resources.csv / collections.json, not this file.

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { listCategories, parseResources } from '../resources.ts';

const HERE = dirname(fileURLToPath(import.meta.url));
const CSV_PATH = join(HERE, '..', 'resources.csv');
const COLLECTIONS_PATH = join(HERE, '..', 'collections.json');
const ROADMAP_PATH = join(HERE, '..', 'roadmap.json');
const README_PATH = join(HERE, '..', '..', '..', 'README.md');

const REPO = 'https://github.com/hieudoanm/awesome-psychology';
const SITE = 'https://hieudoanm.github.io/awesome-psychology';

const SOCIAL_LABELS = [
  ['githubUrl', 'GitHub'],
  ['linkedinUrl', 'LinkedIn'],
  ['instagramUrl', 'Instagram'],
  ['twitterUrl', 'X'],
  ['youtubeUrl', 'YouTube'],
] as const;

const items = parseResources(readFileSync(CSV_PATH, 'utf8'));
const categories = listCategories(items);
const subcategories = new Set(items.map((item) => item.subcategory)).size;

const collections = (
  JSON.parse(readFileSync(COLLECTIONS_PATH, 'utf8')) as {
    collections: {
      slug: string;
      title: string;
      description: string;
      ids: string[];
    }[];
  }
).collections;

const roadmap = JSON.parse(readFileSync(ROADMAP_PATH, 'utf8')) as {
  description: string;
  stages: {
    id: string;
    title: string;
    summary: string;
    outcome: string;
    groups: { resourceIds: string[] }[];
  }[];
};

const tagText = (value: string): string => value.split(';').join('/');

const sentence = (text: string): string =>
  /[.!?]$/.test(text) ? text : `${text}.`;

const entryLine = (item: (typeof items)[number]): string => {
  const links = SOCIAL_LABELS.filter(([key]) => item[key] !== '')
    .map(([key, label]) => `[${label}](${item[key]})`)
    .join(' · ');
  const location = [item.city, item.country].filter(Boolean).join(', ');
  const metadata = [
    item.access === '' ? '' : `access:${item.access}`,
    item.license === '' ? '' : `license:${item.license}`,
    item.platform === '' ? '' : `platform:${tagText(item.platform)}`,
    item.modality === '' ? '' : `modality:${tagText(item.modality)}`,
  ]
    .filter(Boolean)
    .join(' · ');
  const parts = [
    `- [${item.name}](${item.url}) - ${sentence(item.description)}`,
    location === '' ? '' : `_${location}_`,
    metadata === '' ? '' : `(${metadata})`,
    links,
  ].filter((part) => part !== '');
  return sentence(parts.join(' · '));
};

const groupBySubcategory = (
  categoryItems: (typeof items)[number][]
): [string, (typeof items)[number][]][] => {
  const groups = new Map<string, (typeof items)[number][]>();
  for (const item of categoryItems) {
    const key = item.subcategory || 'General';
    const group = groups.get(key) ?? [];
    group.push(item);
    groups.set(key, group);
  }
  return [...groups.entries()];
};

const sections = categories
  .map((category) => {
    const categoryItems = items.filter((item) => item.category === category);
    const groups = groupBySubcategory(categoryItems)
      .map(
        ([subcategory, group]) =>
          `### ${subcategory}\n\n${group.map(entryLine).join('\n')}\n`
      )
      .join('\n');
    return `## ${category}\n\n${groups}`;
  })
  .join('\n');

// GitHub heading anchors: lowercase, strip punctuation, each space → '-'
// (no collapsing — "Books & Papers" anchors to #books--papers).
const slugify = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/ /g, '-');

const countByCategory = (name: string): number =>
  items.filter((item) => item.category === name).length;

const markdownTable = (
  headers: string[],
  rows: string[][],
  rightAlignedColumns: number[] = []
): string => {
  const widths = headers.map((header, index) =>
    Math.max(header.length, 3, ...rows.map((row) => row[index].length))
  );
  const renderRow = (row: string[]): string =>
    `| ${row
      .map((cell, index) =>
        rightAlignedColumns.includes(index)
          ? cell.padStart(widths[index])
          : cell.padEnd(widths[index])
      )
      .join(' | ')} |`;
  const separator = widths.map((width, index) =>
    rightAlignedColumns.includes(index)
      ? `${'-'.repeat(width - 1)}:`
      : '-'.repeat(width)
  );
  return [
    renderRow(headers),
    `| ${separator.join(' | ')} |`,
    ...rows.map(renderRow),
  ].join('\n');
};

// Category navigation table: name (anchor link) + resource count.
const categoryNav = markdownTable(
  ['Category', 'Resources'],
  categories.map((cat) => [cat, String(countByCategory(cat))]),
  [1]
);

const contents = [
  'Overview',
  'At a glance',
  'Roadmap',
  'Explore categories',
  'Featured collections',
  'Featured resources',
  'News',
  'Resource directory',
  ...categories,
  'Inclusion criteria',
  'About',
]
  .map((heading) => `- [${heading}](#${slugify(heading)})`)
  .join('\n');

const roadmapTopicCount = roadmap.stages.reduce(
  (total, stage) =>
    total +
    stage.groups.reduce((count, group) => count + group.resourceIds.length, 0),
  0
);

const atAGlance = markdownTable(
  ['', '', '', '', ''],
  [
    [
      `**${items.length}** resources`,
      `**${roadmap.stages.length}** stages`,
      `**${roadmapTopicCount}** roadmap topics`,
      `**${categories.length}** categories`,
      `**${collections.length}** collections`,
    ],
  ]
);

const roadmapLines = roadmap.stages
  .map(
    (stage) =>
      `- [${stage.title}](${SITE}/#${stage.id}) - ${sentence(stage.summary)} _Outcome: ${sentence(stage.outcome)}_`
  )
  .join('\n');

// One entry per name; prefer the non-paper/software record when a name
// appears both as a methods paper and as the tool itself.
const byName = new Map<string, (typeof items)[number]>();
for (const item of items) {
  const existing = byName.get(item.name);
  if (
    !existing ||
    (existing.type === 'Paper' && item.type !== 'Paper') ||
    (existing.type === 'Book' && item.type !== 'Book' && item.type !== 'Paper')
  ) {
    byName.set(item.name, item);
  }
}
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
const featured = FEATURED_NAMES.flatMap((name) => {
  const item = byName.get(name);
  return item ? [item] : [];
});

const collectionLines = collections
  .map(
    (c) =>
      `- [${c.title}](${SITE}/collections/${c.slug}) - ${sentence(c.description)}`
  )
  .join('\n');

const featuredLines = featured
  .map(
    (item) =>
      `- [${item.name}](${SITE}/resources/${item.slug}) - ${sentence(`${item.description} (${item.type})`)}`
  )
  .join('\n');

const badge = (label: string, value: string, color: string): string =>
  `![${label}](https://img.shields.io/badge/${label}-${value}-${color})`;

const markdown = `# Awesome Psychology [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

${badge('resources', String(items.length), '2dd4bf')} ${badge('categories', String(categories.length), '7c6cf0')} [![Contributors](https://img.shields.io/github/contributors/${REPO.replace('https://github.com/', '')})](${REPO}/graphs/contributors) [![Stars](https://img.shields.io/github/stars/${REPO.replace('https://github.com/', '')}?style=flat)](${REPO})

![Awesome Psychology — an interactive psychology roadmap](assets/branding/svg/og.svg)

An interactive, machine-readable psychology roadmap and catalogue of learning resources.

Follow a staged path through open textbooks and courses, interactive theory notes, clinical explainers, validated self-report scales, reflective practices and cognitive games — with stable identifiers, local progress tracking and reusable open-data exports.


## Contents

${contents}

## Overview

Awesome Psychology is a curated, community-maintained interactive roadmap through psychology learning resources: open textbooks and courses, authoritative references, theory notes, clinical explainers, reflective practices, validated self-report scales and cognitively meaningful games. It is built for students, educators, self-learners, clinicians-in-training and developers exploring how psychological knowledge can be taught interactively.

Resources remain structured data — one row per resource in \`packages/data/resources.csv\` — while \`packages/data/roadmap.json\` orders every resource into a staged learning path. The website renders that roadmap first, with clickable topic guidance and browser-local progress tracking, followed by the searchable directory. Beyond names, descriptions and links, entries can carry decision metadata such as access cost, license, psychology modality and implementation platform when those facts are supported by authoritative sources. The same canonical data powers CSV, JSON and SQLite exports, making the project reusable as a dataset rather than only readable as a list.

## At a glance

${atAGlance}

## Roadmap

${roadmap.description} The roadmap is maintained in \`packages/data/roadmap.json\` as ordering and grouping over stable resource IDs; every catalogue resource is mapped exactly once.

${roadmapLines}

_Open the [interactive roadmap](${SITE}/#roadmap) to track progress locally in your browser._

## Explore categories

${categoryNav}

## Featured collections

${collectionLines}

_Browse all collections on the [website](${SITE}/collections) — maintained in \`packages/data/collections.json\`._

## Featured resources

${featuredLines}

## News

The [news feed](${SITE}/news) tracks noteworthy announcements and writing across psychology education, assessment, cognitive training and research tooling. Items live in \`packages/landing/public/data/news.csv\`, sorted newest-first.

## Resource directory

The full catalogue below is generated from \`packages/data/resources.csv\` and powers the roadmap above. Parenthesised values are labelled decision metadata for access cost, license, implementation platform and psychology modality when available. The [website](${SITE}) adds full-text search across those fields, filtering by type, access, license, modality and platform, structured detail pages, and machine-readable CSV/JSON downloads.

${sections}
---

## Contributing

Help grow the interactive psychology roadmap and catalogue. Contributions of useful open learning materials, educational notes, evidence-based self-report instruments and cognitively meaningful interactive exercises are welcome — use the resource-specific issue forms to submit a resource, correct metadata or report a stale entry, or add it directly in a pull request.

- Entries live in \`packages/data/resources.csv\` — one row per resource, see [CONTRIBUTING.md](CONTRIBUTING.md) for the format.
- Curated collections live in \`packages/data/collections.json\`.
- Roadmap ordering lives in \`packages/data/roadmap.json\`.
- The README is generated by \`packages/data/scripts/to-readme.ts\` — edit the data files, not this file.

## Inclusion criteria

A resource belongs in the directory when it:

- Is relevant to psychology education, assessment or cognitive training.
- Has a clear, publicly accessible primary source or interactive page.
- Is useful for learning, reflection, screening education or cognitive practice.
- Has an accurate, concise description — no marketing copy.
- Is not already listed (check the \`url\` column for duplicates).

## About

Awesome Psychology exists to make interactive psychology learning navigable and computable: a single, structured, openly licensed roadmap through notes, scales and exercises. The project is maintained by [@hieudoanm](https://github.com/hieudoanm) and the community; entries are added and reviewed through resource-specific issue intake and pull requests.

Data sources: \`packages/data/resources.csv\` (resources), \`packages/data/collections.json\` (collections), \`packages/data/roadmap.json\` (roadmap ordering). Exports are generated into the landing site, this README and \`resources.db\` — all reproducible via the scripts in \`packages/data/scripts/\`.
`;

writeFileSync(README_PATH, markdown);
console.log(
  `wrote README.md — ${items.length} entries across ${categories.length} categories`
);
