/**
 * E2E screenshot capture — renders the static export (out/) in headless
 * Chromium and saves one 16:9 PNG per page into ../screenshots/.
 *
 * The production build lives under the `/awesome-psychology` basePath, so this script
 * serves `out/` with that prefix stripped — same URLs GitHub Pages uses.
 *
 * Usage: pnpm e2e:screenshots   (run `pnpm build` first if out/ is stale)
 * Requires: playwright or @playwright/test in devDependencies
 *           (or PLAYWRIGHT_PKG=/abs/path/to/playwright).
 */

import { createServer } from 'node:http';
import { mkdir, readFile, rm, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
let chromium;
for (const spec of [
  'playwright',
  '@playwright/test',
  process.env.PLAYWRIGHT_PKG,
].filter(Boolean)) {
  try {
    ({ chromium } = require(spec));
    break;
  } catch {
    // try next candidate
  }
}
if (!chromium) {
  console.error(
    'playwright not found — run `pnpm add -D playwright` in packages/landing'
  );
  process.exit(1);
}

const ROOT = fileURLToPath(new URL('..', import.meta.url)); // packages/landing/
const OUT_DIR = join(ROOT, 'out');
const SHOTS_DIR = join(ROOT, 'screenshots');
const LIGHT_THEME = 'awesome-psychology-light';
const BASE_PATH = '/awesome-psychology';

const PAGES = [
  { path: '/', name: 'home' },
  { path: '/collections', name: 'collections' },
  { path: '/news', name: 'news' },
];

const VIEWPORT = { width: 1600, height: 900 }; // 16:9

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

async function resolveFile(urlPath) {
  // Strip the production basePath, then map to out/.
  let p = decodeURIComponent(urlPath);
  if (p.startsWith(BASE_PATH)) p = p.slice(BASE_PATH.length) || '/';
  let file = normalize(join(OUT_DIR, p));
  if (!file.startsWith(OUT_DIR)) return null;
  const s = await stat(file).catch(() => null);
  if (s?.isDirectory()) {
    const idx = join(file, 'index.html');
    file = (await stat(idx).catch(() => null))?.isFile() ? idx : `${file}.html`;
  } else if (!extname(file)) file += '.html';
  return (await stat(file).catch(() => null))?.isFile() ? file : null;
}

function serve() {
  return new Promise((resolve) => {
    const server = createServer(async (req, res) => {
      const file = await resolveFile(new URL(req.url, 'http://x').pathname);
      if (!file) {
        res.writeHead(404).end('not found');
        return;
      }
      res.writeHead(200, {
        'content-type': MIME[extname(file)] ?? 'application/octet-stream',
      });
      res.end(await readFile(file));
    });
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

const server = await serve();
const port = server.address().port;
const base = `http://127.0.0.1:${port}${BASE_PATH}`;

try {
  await rm(SHOTS_DIR, { recursive: true, force: true });
  await mkdir(SHOTS_DIR, { recursive: true });

  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: VIEWPORT,
    deviceScaleFactor: 2,
  });

  for (const [i, { path, name }] of PAGES.entries()) {
    const url = `${base}${path}`;
    const resp = await page.goto(url, { waitUntil: 'networkidle' });
    if (!resp || !resp.ok()) throw new Error(`${url} → HTTP ${resp?.status()}`);
    await page.evaluate(
      (t) => document.documentElement.setAttribute('data-theme', t),
      LIGHT_THEME
    );
    await page.waitForTimeout(400); // fonts/animations settle
    const file = `${String(i).padStart(2, '0')}-${name}.png`;
    await page.screenshot({ path: join(SHOTS_DIR, file) });
    console.log(`saved screenshots/${file} (${url})`);
  }

  await browser.close();
} finally {
  server.close();
}
