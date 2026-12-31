// Check primary resource URLs and write a machine-readable health report.
// Run: node scripts/check-health.ts [--output path]
// Node 26 strips types natively. This script reports problems; it never edits data.

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { parseResources } from '../resources.ts';

const HERE = dirname(fileURLToPath(import.meta.url));
const CSV_PATH = join(HERE, '..', 'resources.csv');
const CONCURRENCY = 12;
const TIMEOUT_MS = 12_000;

interface HealthResult {
  id: string;
  name: string;
  url: string;
  final_url: string;
  status: number;
  ok: boolean;
  redirected: boolean;
  method: string;
  classification:
    | 'ok'
    | 'redirect'
    | 'blocked'
    | 'client-error'
    | 'server-error'
    | 'timeout'
    | 'network-error'
    | 'invalid-url';
  duration_ms: number;
  error: string;
}

const args = process.argv.slice(2);
const outputIndex = args.indexOf('--output');
const OUTPUT_PATH =
  outputIndex === -1 ? '' : (args[outputIndex + 1] ?? '').trim();

const classify = (
  status: number,
  redirected: boolean
): HealthResult['classification'] => {
  if (status >= 200 && status < 400) return redirected ? 'redirect' : 'ok';
  if (status === 401 || status === 403 || status === 429) return 'blocked';
  if (status >= 500) return 'server-error';
  return 'client-error';
};

const request = async (
  url: string,
  method: 'HEAD' | 'GET'
): Promise<Response> =>
  fetch(url, {
    method,
    redirect: 'follow',
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: {
      Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      'User-Agent': 'awesome-psychology-resource-health/1.0',
    },
  });

const checkOne = async (
  id: string,
  name: string,
  url: string
): Promise<HealthResult> => {
  const started = performance.now();
  const base = {
    id,
    name,
    url,
    final_url: '',
    status: 0,
    ok: false,
    redirected: false,
    method: 'HEAD',
    classification: 'network-error' as HealthResult['classification'],
    duration_ms: 0,
    error: '',
  };
  try {
    new URL(url);
  } catch {
    return {
      ...base,
      classification: 'invalid-url',
      duration_ms: Math.round(performance.now() - started),
      error: 'invalid URL',
    };
  }
  try {
    let response = await request(url, 'HEAD');
    let method: 'HEAD' | 'GET' = 'HEAD';
    if (response.status === 405 || response.status === 501) {
      response = await request(url, 'GET');
      method = 'GET';
    }
    const classification = classify(response.status, response.redirected);
    return {
      ...base,
      final_url: response.url,
      status: response.status,
      ok: response.status >= 200 && response.status < 400,
      redirected: response.redirected,
      method,
      classification,
      duration_ms: Math.round(performance.now() - started),
      error: '',
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return {
      ...base,
      classification: /timeout|aborted/i.test(message)
        ? 'timeout'
        : 'network-error',
      duration_ms: Math.round(performance.now() - started),
      error: message,
    };
  }
};

const run = async (): Promise<void> => {
  const items = parseResources(readFileSync(CSV_PATH, 'utf8'));
  const results: HealthResult[] = new Array(items.length);
  let cursor = 0;
  const worker = async (): Promise<void> => {
    while (cursor < items.length) {
      const position = cursor;
      cursor += 1;
      const item = items[position];
      results[position] = await checkOne(item.id, item.name, item.url);
    }
  };
  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));

  const summary: Record<string, number> = {};
  for (const result of results) {
    summary[result.classification] = (summary[result.classification] ?? 0) + 1;
  }
  const failures = results.filter(
    (result) => !result.ok && result.classification !== 'blocked'
  );
  const report = {
    generated_at: new Date().toISOString(),
    total: results.length,
    summary,
    failures: failures.length,
    blocked: summary.blocked ?? 0,
    redirected: summary.redirect ?? 0,
    note: 'HEAD/GET reachability report for primary URLs. Blocked responses can indicate bot protection rather than dead resources; inspect before changing data.',
    results,
  };
  const output = `${JSON.stringify(report, null, 2)}\n`;
  if (OUTPUT_PATH !== '') {
    writeFileSync(OUTPUT_PATH, output);
  } else {
    process.stdout.write(output);
  }
  console.error(
    `resource health: ${results.length} checked, ${failures.length} failures, ${summary.blocked ?? 0} blocked, ${summary.redirect ?? 0} redirected`
  );
};

await run();
