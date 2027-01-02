// Shared types + CSV parser for the awesome-psychology dataset.
// Pure TypeScript — safe to bundle into the Next.js landing.

export interface Resource {
  name: string;
  /** Stable identifier — lowercase-hyphen slug, never renamed. Also the URL slug. */
  id: string;
  description: string;
  city: string;
  country: string;
  category: string;
  subcategory: string;
  /** Verification state: active | archived | discontinued | unknown. */
  status: string;
  /** ISO date (YYYY-MM-DD) of last manual verification, or empty. */
  lastVerified: string;
  /** Derived resource kind (Note, Practice, Assessment, Game, …) — see deriveType. */
  type: string;
  /** URL slug — identical to `id`. */
  slug: string;
  url: string;
  githubUrl: string;
  linkedinUrl: string;
  instagramUrl: string;
  twitterUrl: string;
  youtubeUrl: string;
  /** Cost/access tier: free | freemium | paid | mixed, or empty when unknown. */
  access: string;
  /** SPDX/CC licence identifier or short licence label, or empty when unknown. */
  license: string;
  /** Semicolon-separated lowercase-hyphen psychology modality tags. */
  modality: string;
  /** Semicolon-separated lowercase-hyphen platform/language tags. */
  platform: string;
}

export const RESOURCES_CSV_COLUMNS = [
  'name',
  'id',
  'description',
  'city',
  'country',
  'category',
  'subcategory',
  'status',
  'last_verified',
  'url',
  'github_url',
  'linkedin_url',
  'instagram_url',
  'twitter_url',
  'youtube_url',
  'access',
  'license',
  'modality',
  'platform',
] as const;

/** Minimal RFC-4180 parser: handles quoted fields, escaped quotes, CRLF. */
export const parseCsv = (text: string): string[][] => {
  const rows: string[][] = [];
  let field = '';
  let row: string[] = [];
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(field);
      field = '';
      if (row.some((cell) => cell.trim() !== '')) rows.push(row);
      row = [];
    } else {
      field += ch;
    }
  }
  row.push(field);
  if (row.some((cell) => cell.trim() !== '')) rows.push(row);
  return rows;
};

/**
 * Derive a coarse resource type from category/subcategory. This is a
 * classification of what the entry *is*, not new metadata — it lets the site
 * filter and badge resources without adding CSV columns.
 */
export const deriveType = (category: string, subcategory: string): string => {
  if (category === 'Theory Notes' || category === 'Clinical Notes') {
    return 'Note';
  }
  if (category === 'Practices') return 'Practice';
  if (category === 'Assessment Scales') return 'Assessment';
  if (category === 'Cognitive Games') return 'Game';
  if (category === 'Textbooks') return 'Textbook';
  if (category === 'Textbook Chapters') return 'Chapter';
  if (category === 'Courses') return 'Course';
  if (category === 'References') return 'Reference';
  return subcategory || 'Resource';
};

/** URL-safe slug for a resource name. */
export const slugify = (text: string): string =>
  text
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

/** Parse resources.csv text into typed items. Throws on missing columns. */
export const parseResources = (csvText: string): Resource[] => {
  const [header, ...records] = parseCsv(csvText);
  if (!header) throw new Error('resources.csv is empty');

  const columns = header.map((h) => h.trim());
  const index = (name: string): number => {
    const i = columns.indexOf(name);
    if (i === -1) throw new Error(`resources.csv missing column "${name}"`);
    return i;
  };

  const idx = Object.fromEntries(
    RESOURCES_CSV_COLUMNS.map((col) => [col, index(col)])
  ) as Record<(typeof RESOURCES_CSV_COLUMNS)[number], number>;

  return records.map((record) => {
    const name = record[idx.name]?.trim() ?? '';
    const id = record[idx.id]?.trim() ?? '';
    const category = record[idx.category]?.trim() ?? '';
    const subcategory = record[idx.subcategory]?.trim() ?? '';
    return {
      name,
      id,
      description: record[idx.description]?.trim() ?? '',
      city: record[idx.city]?.trim() ?? '',
      country: record[idx.country]?.trim() ?? '',
      category,
      subcategory,
      status: record[idx.status]?.trim() ?? '',
      lastVerified: record[idx.last_verified]?.trim() ?? '',
      type: deriveType(category, subcategory),
      slug: id || slugify(name) || 'resource',
      url: record[idx.url]?.trim() ?? '',
      githubUrl: record[idx.github_url]?.trim() ?? '',
      linkedinUrl: record[idx.linkedin_url]?.trim() ?? '',
      instagramUrl: record[idx.instagram_url]?.trim() ?? '',
      twitterUrl: record[idx.twitter_url]?.trim() ?? '',
      youtubeUrl: record[idx.youtube_url]?.trim() ?? '',
      access: record[idx.access]?.trim() ?? '',
      license: record[idx.license]?.trim() ?? '',
      modality: record[idx.modality]?.trim() ?? '',
      platform: record[idx.platform]?.trim() ?? '',
    };
  });
};

/** Distinct categories, sorted — drives the landing's filter chips. */
export const listCategories = (items: Resource[]): string[] =>
  [...new Set(items.map((item) => item.category).filter(Boolean))].sort(
    (a, b) => a.localeCompare(b)
  );

/** Distinct derived resource types, sorted — drives the type filter. */
export const listTypes = (items: Resource[]): string[] =>
  [...new Set(items.map((item) => item.type).filter(Boolean))].sort((a, b) =>
    a.localeCompare(b)
  );
