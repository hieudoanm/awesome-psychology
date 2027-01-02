// Validate resources.csv + collections.json — the canonical dataset for
// awesome-psychology. Run: node scripts/validate.ts
// (Node 26 strips types natively)
//
// Errors fail CI; warnings are printed for human review and do not fail.

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { parseResources, RESOURCES_CSV_COLUMNS } from '../resources.ts';
import { validateRoadmap, type RoadmapDefinition } from '../roadmap.ts';

interface DatasetSchema {
  'x-version': string;
  'x-csv': { columns: string[] };
  'x-controlled-vocabularies': {
    status: string[];
    access: string[];
    modality: string[];
  };
}

const HERE = dirname(fileURLToPath(import.meta.url));
const CSV_PATH = join(HERE, '..', 'resources.csv');
const COLLECTIONS_PATH = join(HERE, '..', 'collections.json');
const ROADMAP_PATH = join(HERE, '..', 'roadmap.json');
const SCHEMA_PATH = join(HERE, '..', 'schema.json');
const schema = JSON.parse(readFileSync(SCHEMA_PATH, 'utf8')) as DatasetSchema;

const STATUSES = schema['x-controlled-vocabularies'].status;
const ACCESS_VALUES = schema['x-controlled-vocabularies'].access;
const MODALITY_VALUES = schema['x-controlled-vocabularies'].modality;
const ID_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const LICENSE_PATTERN = /^[A-Za-z0-9][A-Za-z0-9.+-]*$/;
const TAG_LIST_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*(;[a-z0-9]+(-[a-z0-9]+)*)*$/;

const errors: string[] = [];
const warnings: string[] = [];

const schemaColumns = schema['x-csv'].columns.join(',');
const parserColumns = RESOURCES_CSV_COLUMNS.join(',');
if (schemaColumns !== parserColumns) {
  errors.push(
    `schema x-csv.columns does not match RESOURCES_CSV_COLUMNS in resources.ts`
  );
}

const items = parseResources(readFileSync(CSV_PATH, 'utf8'));

const seenIds = new Set<string>();
const seenUrls = new Set<string>();
const seenNames = new Map<string, string>();

for (const item of items) {
  const label = item.id || item.name || '(unnamed)';

  for (const field of [
    'name',
    'id',
    'description',
    'category',
    'subcategory',
    'url',
  ] as const) {
    if (item[field] === '') errors.push(`${label}: empty "${field}"`);
  }

  if (item.id !== '' && !ID_PATTERN.test(item.id)) {
    errors.push(`${label}: id "${item.id}" is not lowercase-hyphen`);
  }
  if (seenIds.has(item.id)) errors.push(`${label}: duplicate id`);
  seenIds.add(item.id);

  if (seenUrls.has(item.url))
    errors.push(`${label}: duplicate url ${item.url}`);
  seenUrls.add(item.url);

  for (const url of [
    item.url,
    item.githubUrl,
    item.linkedinUrl,
    item.instagramUrl,
    item.twitterUrl,
    item.youtubeUrl,
  ]) {
    if (url !== '' && !/^https?:\/\//.test(url)) {
      errors.push(`${label}: not an http(s) URL: ${url}`);
    }
  }

  if (!STATUSES.includes(item.status)) {
    errors.push(
      `${label}: invalid status "${item.status}" (expected ${STATUSES.join('|')})`
    );
  }
  if (
    item.lastVerified !== '' &&
    (!DATE_PATTERN.test(item.lastVerified) ||
      Number.isNaN(Date.parse(item.lastVerified)))
  ) {
    errors.push(`${label}: invalid last_verified "${item.lastVerified}"`);
  }
  if (item.access !== '' && !ACCESS_VALUES.includes(item.access)) {
    errors.push(
      `${label}: invalid access "${item.access}" (expected ${ACCESS_VALUES.join('|')})`
    );
  }
  if (item.license !== '' && !LICENSE_PATTERN.test(item.license)) {
    errors.push(`${label}: invalid license "${item.license}"`);
  }
  for (const field of ['modality', 'platform'] as const) {
    if (item[field] === '') continue;
    if (!TAG_LIST_PATTERN.test(item[field])) {
      errors.push(
        `${label}: invalid ${field} "${item[field]}" (expected semicolon-separated lowercase-hyphen tags)`
      );
      continue;
    }
    const values = item[field].split(';');
    if (new Set(values).size !== values.length) {
      errors.push(`${label}: duplicate ${field} tag in "${item[field]}"`);
    }
    if (field === 'modality') {
      for (const value of values) {
        if (!MODALITY_VALUES.includes(value)) {
          errors.push(`${label}: unknown modality tag "${value}"`);
        }
      }
    }
  }

  const normName = item.name.toLowerCase().replace(/[^a-z0-9]/g, '');
  const prev = seenNames.get(normName);
  if (prev && prev !== item.id) {
    warnings.push(
      `${label}: same name as "${prev}" — confirm these are distinct resources`
    );
  }
  seenNames.set(normName, item.id);

  if (
    item.category === 'Software' &&
    /^(global|worldwide|online|remote|n\/a)$/i.test(
      `${item.city} ${item.country}`.trim()
    )
  ) {
    warnings.push(
      `${label}: placeholder location "${item.city}, ${item.country}"`
    );
  }
}

// --- collections.json ---
interface CollectionDef {
  slug: string;
  title: string;
  description: string;
  ids: string[];
}
const collections = (
  JSON.parse(readFileSync(COLLECTIONS_PATH, 'utf8')) as {
    collections: CollectionDef[];
  }
).collections;

const seenCollectionSlugs = new Set<string>();
for (const collection of collections) {
  const cl = collection.slug || '(no slug)';
  if (collection.title === '' || collection.description === '') {
    errors.push(`collection ${cl}: missing title or description`);
  }
  if (seenCollectionSlugs.has(collection.slug)) {
    errors.push(`collection ${cl}: duplicate slug`);
  }
  seenCollectionSlugs.add(collection.slug);

  const seen = new Set<string>();
  for (const id of collection.ids ?? []) {
    if (seen.has(id)) {
      errors.push(`collection ${cl}: duplicate member id "${id}"`);
    }
    seen.add(id);
    if (!seenIds.has(id)) {
      errors.push(`collection ${cl}: unknown resource id "${id}"`);
    }
  }
}

const roadmap = JSON.parse(
  readFileSync(ROADMAP_PATH, 'utf8')
) as RoadmapDefinition;
errors.push(...validateRoadmap(roadmap, seenIds));

for (const warning of warnings) console.warn(`warning: ${warning}`);
if (errors.length > 0) {
  for (const error of errors) console.error(`error: ${error}`);
  console.error(`${errors.length} error(s), ${warnings.length} warning(s)`);
  process.exit(1);
}

console.log(
  `OK — ${items.length} resources, ${collections.length} collections, schema v${schema['x-version']}, ${warnings.length} warning(s)`
);
