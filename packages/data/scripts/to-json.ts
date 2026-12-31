// Export resources.csv → packages/landing/src/data/resources.json,
// mirror machine-readable data into packages/landing/public/data/, and
// regenerate packages/landing/public/llms.txt.
// Run: node scripts/to-json.ts  (Node 26 strips types natively)

import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { listCategories, parseResources } from '../resources.ts';

const HERE = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = join(HERE, '..');
const LANDING = join(HERE, '..', '..', 'landing');
const CSV_PATH = join(DATA_DIR, 'resources.csv');
const COLLECTIONS_PATH = join(DATA_DIR, 'collections.json');
const SCHEMA_PATH = join(DATA_DIR, 'schema.json');
const OUT_PATH = join(LANDING, 'src', 'data', 'resources.json');
const PUBLIC_DIR = join(LANDING, 'public');
const PUBLIC_DATA = join(PUBLIC_DIR, 'data');
const LLMS_PATH = join(PUBLIC_DIR, 'llms.txt');
const SITE = 'https://hieudoanm.github.io/awesome-psychology';
const REPO = 'https://github.com/hieudoanm/awesome-psychology';

interface CollectionDef {
  slug: string;
  title: string;
  description: string;
  ids: string[];
}

const items = parseResources(readFileSync(CSV_PATH, 'utf8'));
const collections = (
  JSON.parse(readFileSync(COLLECTIONS_PATH, 'utf8')) as {
    collections: CollectionDef[];
  }
).collections;

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, `${JSON.stringify(items, null, 2)}\n`);

mkdirSync(PUBLIC_DATA, { recursive: true });
copyFileSync(CSV_PATH, join(PUBLIC_DATA, 'resources.csv'));
copyFileSync(COLLECTIONS_PATH, join(PUBLIC_DATA, 'collections.json'));
copyFileSync(SCHEMA_PATH, join(PUBLIC_DATA, 'schema.json'));
writeFileSync(
  join(PUBLIC_DATA, 'resources.json'),
  `${JSON.stringify(items, null, 2)}\n`
);

const collectionLines = collections
  .map(
    (collection) =>
      `- [${collection.title}](${SITE}/collections/${collection.slug})`
  )
  .join('\n');

const llms = `# Awesome Psychology

> A structured, machine-readable catalogue of interactive psychology notes, validated self-report scales and cognitive games with stable identifiers, taxonomy and evidence-based decision metadata. ${items.length} resources in ${listCategories(items).length} categories, maintained as open data.

- Repository: ${REPO}
- Site: ${SITE}/
- Data (CSV): ${SITE}/data/resources.csv
- Data (JSON): ${SITE}/data/resources.json
- Data (collections): ${SITE}/data/collections.json
- Data schema: ${SITE}/data/schema.json
- Dataset license: CC0-1.0
- Contributing: ${REPO}/blob/master/CONTRIBUTING.md

## Dataset fields

Resources include stable IDs, category/subcategory taxonomy, status and verification dates, authoritative URLs, social links, and decision metadata where evidenced: access cost, license, modality and platform. Empty metadata fields mean unknown or not applicable; do not infer missing values.

## Collections

- [All collections](${SITE}/collections)
${collectionLines}

## Directory

- [Full directory with search and filters](${SITE}/)
- Per-resource pages live at /resources/<slug> (for example /resources/big-five-inventory); the sitemap at /sitemap.xml lists all of them.
`;

writeFileSync(LLMS_PATH, llms);

console.log(
  `wrote ${items.length} items → ${OUT_PATH} (+ public/data mirror, llms.txt)`
);
