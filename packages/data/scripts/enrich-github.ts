// Enrich missing license/platform metadata from canonical GitHub repositories.
// Run: node scripts/enrich-github.ts [--write] [--report path]
// Node 26 strips types natively. Set GITHUB_TOKEN or GH_TOKEN for higher API limits.

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { parseCsv } from '../resources.ts';

const HERE = dirname(fileURLToPath(import.meta.url));
const CSV_PATH = join(HERE, '..', 'resources.csv');
const CONCURRENCY = 6;
const ENRICHABLE_CATEGORIES = new Set([
  'Software',
  'Education',
  'Data & Repositories',
  'Books & Papers',
]);
const LANGUAGE_TAGS: Record<string, string> = {
  Python: 'python',
  'Jupyter Notebook': 'jupyter',
  MATLAB: 'matlab',
  'C++': 'cpp',
  C: 'c',
  'C#': 'csharp',
  JavaScript: 'javascript',
  TypeScript: 'typescript',
  R: 'r',
  Shell: 'shell',
  Cython: 'cython',
  Java: 'java',
  Julia: 'julia',
  Go: 'go',
  Rust: 'rust',
};

interface RepoMetadata {
  archived: boolean;
  language: string;
  license: string;
  pushedAt: string;
}

interface MetadataChange {
  id: string;
  repo: string;
  field: 'license' | 'platform';
  before: string;
  after: string;
}

interface FetchFailure {
  id: string;
  repo: string;
  error: string;
}

const args = process.argv.slice(2);
const WRITE = args.includes('--write');
const reportIndex = args.indexOf('--report');
const REPORT_PATH =
  reportIndex === -1 ? '' : (args[reportIndex + 1] ?? '').trim();

const csvEscape = (value: string): string =>
  /[",\n\r]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value;

const writeCsv = (rows: string[][]): string =>
  `${rows.map((row) => row.map(csvEscape).join(',')).join('\n')}\n`;

const githubRepo = (url: string): string => {
  const match = /^https?:\/\/(?:www\.)?github\.com\/([^/?#]+)\/([^/?#]+)/.exec(
    url.trim()
  );
  if (!match) return '';
  const owner = match[1];
  const repo = match[2].replace(/\.git$/, '');
  if (owner === '' || repo === '') return '';
  return `${owner}/${repo}`;
};

const indexRows = (rows: string[][]): Map<string, number> => {
  const index = new Map<string, number>();
  rows[0].forEach((name, position) => index.set(name, position));
  return index;
};

const cell = (
  row: string[],
  index: Map<string, number>,
  name: string
): string => row[index.get(name) ?? -1]?.trim() ?? '';

const fetchRepo = async (repo: string): Promise<RepoMetadata> => {
  const token = process.env.GITHUB_TOKEN ?? process.env.GH_TOKEN ?? '';
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'awesome-psychology-metadata-enrichment',
  };
  if (token !== '') headers.Authorization = `Bearer ${token}`;
  const response = await fetch(`https://api.github.com/repos/${repo}`, {
    headers,
  });
  if (!response.ok) {
    throw new Error(`GitHub API returned HTTP ${response.status}`);
  }
  const data = (await response.json()) as {
    archived?: boolean;
    language?: string | null;
    license?: { spdx_id?: string | null } | null;
    pushed_at?: string | null;
  };
  const licenseId = data.license?.spdx_id ?? '';
  return {
    archived: data.archived === true,
    language: data.language ?? '',
    license: licenseId === 'NOASSERTION' ? 'other' : licenseId,
    pushedAt: data.pushed_at ?? '',
  };
};

const enrich = async (): Promise<void> => {
  const rows = parseCsv(readFileSync(CSV_PATH, 'utf8'));
  const index = indexRows(rows);
  for (const required of [
    'id',
    'category',
    'url',
    'github_url',
    'license',
    'platform',
  ]) {
    if (!index.has(required)) {
      throw new Error(`resources.csv missing column: ${required}`);
    }
  }

  const candidates: { rowIndex: number; id: string; repo: string }[] = [];
  const skipped: { id: string; reason: string }[] = [];
  rows.slice(1).forEach((row, offset) => {
    const rowIndex = offset + 1;
    const id = cell(row, index, 'id');
    const category = cell(row, index, 'category');
    const repo =
      githubRepo(cell(row, index, 'github_url')) ||
      githubRepo(cell(row, index, 'url'));
    if (repo === '') return;
    if (!ENRICHABLE_CATEGORIES.has(category)) {
      skipped.push({ id, reason: 'category is not artifact-scoped' });
      return;
    }
    candidates.push({ rowIndex, id, repo });
  });

  const failures: FetchFailure[] = [];
  const metadata = new Map<string, RepoMetadata>();
  let cursor = 0;
  const worker = async (): Promise<void> => {
    while (cursor < candidates.length) {
      const candidate = candidates[cursor];
      cursor += 1;
      if (metadata.has(candidate.repo)) continue;
      try {
        metadata.set(candidate.repo, await fetchRepo(candidate.repo));
      } catch (error) {
        failures.push({
          id: candidate.id,
          repo: candidate.repo,
          error: error instanceof Error ? error.message : String(error),
        });
      }
    }
  };
  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));

  const changes: MetadataChange[] = [];
  const preserved: { id: string; field: string; value: string }[] = [];
  for (const candidate of candidates) {
    const item = metadata.get(candidate.repo);
    if (!item) continue;
    const row = rows[candidate.rowIndex];
    const proposedLicense = item.license;
    const proposedPlatform = LANGUAGE_TAGS[item.language] ?? '';
    const licenseIndex = index.get('license') ?? -1;
    const platformIndex = index.get('platform') ?? -1;
    if (proposedLicense !== '') {
      if ((row[licenseIndex] ?? '').trim() === '') {
        row[licenseIndex] = proposedLicense;
        changes.push({
          id: candidate.id,
          repo: candidate.repo,
          field: 'license',
          before: '',
          after: proposedLicense,
        });
      } else if ((row[licenseIndex] ?? '').trim() !== proposedLicense) {
        preserved.push({
          id: candidate.id,
          field: 'license',
          value: (row[licenseIndex] ?? '').trim(),
        });
      }
    }
    if (proposedPlatform !== '') {
      if ((row[platformIndex] ?? '').trim() === '') {
        row[platformIndex] = proposedPlatform;
        changes.push({
          id: candidate.id,
          repo: candidate.repo,
          field: 'platform',
          before: '',
          after: proposedPlatform,
        });
      } else if ((row[platformIndex] ?? '').trim() !== proposedPlatform) {
        preserved.push({
          id: candidate.id,
          field: 'platform',
          value: (row[platformIndex] ?? '').trim(),
        });
      }
    }
  }

  if (WRITE && changes.length > 0) {
    writeFileSync(CSV_PATH, writeCsv(rows));
  }

  const report = {
    generated_at: new Date().toISOString(),
    mode: WRITE ? 'write' : 'dry-run',
    csv: CSV_PATH,
    candidates: candidates.length,
    repositories_fetched: metadata.size,
    failures,
    changes,
    preserved_manual_values: preserved,
    skipped,
    note: 'Dry-run mode does not edit resources.csv. Re-run with --write to fill empty license/platform cells only; existing manually curated values are never overwritten.',
  };
  const output = `${JSON.stringify(report, null, 2)}\n`;
  if (REPORT_PATH !== '') {
    writeFileSync(REPORT_PATH, output);
  } else {
    process.stdout.write(output);
  }
  console.error(
    `github enrichment: ${candidates.length} candidates, ${metadata.size} fetched, ${changes.length} proposed changes, ${failures.length} failures (${report.mode})`
  );
};

await enrich();
