import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  deriveType,
  listCategories,
  listTypes,
  parseCsv,
  parseResources,
} from './resources.ts';

const HEADER =
  'name,id,description,city,country,category,subcategory,status,last_verified,url,github_url,linkedin_url,instagram_url,twitter_url,youtube_url,access,license,modality,platform';

const row = (overrides: Partial<Record<string, string>> = {}): string => {
  const cols: Record<string, string> = {
    name: 'Example',
    id: 'example',
    description: 'A one-line description',
    city: '',
    country: '',
    category: 'Cognitive Games',
    subcategory: 'Memory',
    status: 'active',
    last_verified: '',
    url: 'https://example.com',
    github_url: '',
    linkedin_url: '',
    instagram_url: '',
    twitter_url: '',
    youtube_url: '',
    access: 'free',
    license: 'MIT',
    modality: 'memory;cognition',
    platform: 'nextjs;react;typescript',
    ...overrides,
  };
  return [
    cols.name,
    cols.id,
    cols.description,
    cols.city,
    cols.country,
    cols.category,
    cols.subcategory,
    cols.status,
    cols.last_verified,
    cols.url,
    cols.github_url,
    cols.linkedin_url,
    cols.instagram_url,
    cols.twitter_url,
    cols.youtube_url,
    cols.access,
    cols.license,
    cols.modality,
    cols.platform,
  ].join(',');
};

describe('parseCsv', () => {
  it('handles quoted fields, escaped quotes and CRLF', () => {
    const rows = parseCsv('a,"b,c","d""e"\r\n1,2,3\n');
    assert.deepEqual(rows, [
      ['a', 'b,c', 'd"e'],
      ['1', '2', '3'],
    ]);
  });
});

describe('parseResources', () => {
  it('maps the id column to id and slug', () => {
    const [item] = parseResources(`${HEADER}\n${row()}`);
    assert.equal(item.id, 'example');
    assert.equal(item.slug, 'example');
  });

  it('maps status and last_verified', () => {
    const [item] = parseResources(
      `${HEADER}\n${row({ last_verified: '2025-01-15' })}`
    );
    assert.equal(item.status, 'active');
    assert.equal(item.lastVerified, '2025-01-15');
  });

  it('maps decision metadata columns', () => {
    const [item] = parseResources(`${HEADER}\n${row()}`);
    assert.equal(item.access, 'free');
    assert.equal(item.license, 'MIT');
    assert.equal(item.modality, 'memory;cognition');
    assert.equal(item.platform, 'nextjs;react;typescript');
  });

  it('throws when a required column is missing', () => {
    assert.throws(
      () => parseResources('name,url\nX,https://x.com'),
      /missing column/
    );
  });
});

describe('deriveType', () => {
  it('classifies the psychology resource categories', () => {
    assert.equal(deriveType('Theory Notes', 'Foundations'), 'Note');
    assert.equal(deriveType('Clinical Notes', 'Anxiety'), 'Note');
    assert.equal(deriveType('Practices', 'Mindfulness'), 'Practice');
    assert.equal(deriveType('Assessment Scales', 'Clinical'), 'Assessment');
    assert.equal(deriveType('Cognitive Games', 'Memory'), 'Game');
    assert.equal(deriveType('Textbooks', 'General Psychology'), 'Textbook');
    assert.equal(deriveType('Textbook Chapters', 'Personality'), 'Chapter');
    assert.equal(deriveType('Courses', 'General Psychology'), 'Course');
    assert.equal(deriveType('References', 'Terminology'), 'Reference');
    assert.equal(deriveType('Other', 'Miscellaneous'), 'Miscellaneous');
  });
});

describe('list helpers', () => {
  it('returns sorted distinct categories and types', () => {
    const items = parseResources(
      `${HEADER}\n${row()}\n${row({ id: 'other', category: 'Practices', subcategory: 'Mindfulness' })}`
    );
    assert.deepEqual(listCategories(items), ['Cognitive Games', 'Practices']);
    assert.deepEqual(listTypes(items), ['Game', 'Practice']);
  });
});
