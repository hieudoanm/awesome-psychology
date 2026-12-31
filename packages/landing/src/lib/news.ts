import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export interface NewsItem {
  title: string;
  url: string;
  source: string;
  published: string;
}

const NEWS_CSV = join(process.cwd(), 'public', 'data', 'news.csv');

// Minimal RFC 4180 parser — handles quoted fields, embedded commas/newlines.
const parseCsv = (text: string): string[][] => {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else inQuotes = false;
      } else field += ch;
    } else if (ch === '"') inQuotes = true;
    else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(field);
      field = '';
      if (row.some((cell) => cell !== '')) rows.push(row);
      row = [];
    } else field += ch;
  }
  if (field !== '' || row.length > 0) {
    row.push(field);
    if (row.some((cell) => cell !== '')) rows.push(row);
  }
  return rows;
};

const domainOf = (url: string): string => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
};

export const getNews = (): NewsItem[] => {
  let text: string;
  try {
    text = readFileSync(NEWS_CSV, 'utf8');
  } catch {
    return [];
  }
  const [header, ...rows] = parseCsv(text);
  if (!header) return [];
  const idx = Object.fromEntries(header.map((h, i) => [h.trim(), i]));
  const cell = (row: string[], key: string): string =>
    (idx[key] !== undefined ? row[idx[key]] : '')?.trim() ?? '';
  return rows
    .map((row) => ({
      title: cell(row, 'title'),
      url: cell(row, 'url'),
      source: cell(row, 'source') || domainOf(cell(row, 'url')),
      published: cell(row, 'published'),
    }))
    .filter((item) => item.title !== '' && item.url !== '');
};
