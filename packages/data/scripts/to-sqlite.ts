// Export resources.csv → packages/data/resources.db (SQLite)
// Run: node scripts/to-sqlite.ts  (Node 26 strips types natively)

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

import { parseResources } from '../resources.ts';

const HERE = dirname(fileURLToPath(import.meta.url));
const CSV_PATH = join(HERE, '..', 'resources.csv');
const DB_PATH = join(HERE, '..', 'resources.db');

const items = parseResources(readFileSync(CSV_PATH, 'utf8'));

const db = new DatabaseSync(DB_PATH);
db.exec(`
  DROP TABLE IF EXISTS items;
  CREATE TABLE items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    resource_id TEXT NOT NULL,
    description TEXT NOT NULL,
    city TEXT NOT NULL,
    country TEXT NOT NULL,
    category TEXT NOT NULL,
    subcategory TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'unknown',
    last_verified TEXT NOT NULL DEFAULT '',
    type TEXT NOT NULL DEFAULT '',
    slug TEXT NOT NULL DEFAULT '',
    url TEXT NOT NULL UNIQUE,
    github_url TEXT NOT NULL DEFAULT '',
    linkedin_url TEXT NOT NULL DEFAULT '',
    instagram_url TEXT NOT NULL DEFAULT '',
    twitter_url TEXT NOT NULL DEFAULT '',
    youtube_url TEXT NOT NULL DEFAULT '',
    access TEXT NOT NULL DEFAULT '',
    license TEXT NOT NULL DEFAULT '',
    modality TEXT NOT NULL DEFAULT '',
    platform TEXT NOT NULL DEFAULT ''
  );
  CREATE INDEX idx_items_category ON items(category);
  CREATE INDEX idx_items_subcategory ON items(subcategory);
  CREATE INDEX idx_items_country ON items(country);
  CREATE INDEX idx_items_type ON items(type);
  CREATE INDEX idx_items_slug ON items(slug);
  CREATE INDEX idx_items_status ON items(status);
  CREATE INDEX idx_items_access ON items(access);
  CREATE INDEX idx_items_modality ON items(modality);
  CREATE INDEX idx_items_platform ON items(platform);
`);

const insert = db.prepare(`
  INSERT INTO items
    (name, resource_id, description, city, country, category, subcategory, status,
     last_verified, type, slug, url,
     github_url, linkedin_url, instagram_url, twitter_url, youtube_url,
     access, license, modality, platform)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

for (const item of items) {
  insert.run(
    item.name,
    item.id,
    item.description,
    item.city,
    item.country,
    item.category,
    item.subcategory,
    item.status,
    item.lastVerified,
    item.type,
    item.slug,
    item.url,
    item.githubUrl,
    item.linkedinUrl,
    item.instagramUrl,
    item.twitterUrl,
    item.youtubeUrl,
    item.access,
    item.license,
    item.modality,
    item.platform
  );
}

db.close();
console.log(`wrote ${items.length} items → ${DB_PATH}`);
