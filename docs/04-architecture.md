# 04 — Architecture

System architecture and data flow.

## High-level shape

Awesome Psychology is a pnpm/Turborepo monorepo with two active packages:

```text
awesome-psychology/
├── packages/
│   ├── data/      # canonical CSV/collections/roadmap/schemas, parser, validation and exporters
│   └── landing/   # Next.js static-export website
├── assets/        # branding sources and rasterisation/sync scripts
├── docs/          # product and engineering documentation
└── .github/       # CI, health workflow, issue forms and PR template
```

There is no application server. The production system is a static GitHub Pages
site plus generated static data files.

## Data flow

```text
resources.csv ─► parseResources (resources.ts) ─┐
collections.json ───────────────────────────────┼─► validate.ts ──► errors/warnings
roadmap.json ───────────────────────────────────┘        │
                                                         ├─► to-json.ts ───► landing/src/data/resources.json
                                                         │                 └─► public/data/* + llms.txt
                                                         ├─► to-sqlite.ts ─► resources.db
                                                         └─► to-readme.ts ─► root README.md

landing build-time imports ─► static roadmap + directory pages + sitemap
public/data/news.csv ─────► build-time news feed
```

The direction is strictly one-way. Generated files are never edited manually and
never feed back into canonical data.

## `packages/data`

The data package is framework-independent TypeScript intended to run on Node 26
with native type stripping.

### Responsibilities

- define the canonical CSV column list;
- parse RFC 4180 CSV into typed `Resource` objects;
- derive coarse `type` and `slug` values;
- validate canonical data and schema synchronisation;
- export JSON, SQLite, README, public mirrors and `llms.txt`;
- report GitHub metadata enrichment opportunities;
- report primary URL health.

### Important files

| File                       | Role                                                               |
| -------------------------- | ------------------------------------------------------------------ |
| `resources.csv`            | Canonical resource rows                                            |
| `collections.json`         | Canonical curated collections                                      |
| `roadmap.json`             | Canonical roadmap stage/group ordering over resource IDs           |
| `roadmap.ts`               | Roadmap types and structural validation helpers                    |
| `roadmap.schema.json`      | Versioned roadmap contract                                         |
| `resources.ts`             | Shared types, CSV parser and derived fields                        |
| `schema.json`              | Versioned JSON Schema plus custom CSV/vocabulary contract metadata |
| `scripts/validate.ts`      | Data/schema/collection/roadmap validation                          |
| `scripts/to-json.ts`       | JSON export, public mirrors and `llms.txt`                         |
| `scripts/to-sqlite.ts`     | SQLite export                                                      |
| `scripts/to-readme.ts`     | Awesome README generation                                          |
| `scripts/enrich-github.ts` | GitHub licence/language metadata report or controlled write        |
| `scripts/check-health.ts`  | URL reachability report                                            |

## `packages/landing`

The landing package is a Next.js 16 App Router static export. It imports
generated `src/data/resources.json` at build time and uses `transpilePackages`
for the shared data package.

### Routes

| Route                  | Generation            | Purpose                                                       |
| ---------------------- | --------------------- | ------------------------------------------------------------- |
| `/`                    | static                | Interactive staged roadmap, topic progress and full directory |
| `/resources/[slug]/`   | static per resource   | Detail page and related resources                             |
| `/collections/`        | static                | Collection index                                              |
| `/collections/[slug]/` | static per collection | Collection detail                                             |
| `/news/`               | static                | Curated news feed                                             |
| `/games/psychology/…`  | static                | Interactive notes, assessments, practices and cognitive games |
| `/sitemap.xml`         | static metadata route | Crawlable route inventory                                     |

`dynamicParams = false` on dynamic resource/collection routes means unknown
slugs do not generate server-side fallback pages.

The interactive psychology tree is static too: App Router pages under
`src/app/games/(health)/psychology` render self-contained implementations from
`src/games/health/psychology` and markdown sources from
`src/notes/health/psychology`. Route groups such as `(health)` and `(theory)`
organize files without appearing in URLs.

### Client/server boundary

The static pages are server-rendered at build time. Interactive roadmap topic
selection/progress, directory search/filtering, hero search, theme toggling,
news pagination and service-worker registration are client behavior. Filtering
and progress are local in memory or browser storage; no search or progress
network requests occur.

## Generated artifact contract

| Artifact                                           | Generator          | Committed?                  | Deployed?                          |
| -------------------------------------------------- | ------------------ | --------------------------- | ---------------------------------- |
| `README.md`                                        | `export:readme`    | yes                         | repository view                    |
| `packages/landing/src/data/resources.json`         | `export:json`      | yes                         | build input                        |
| `packages/landing/public/data/resources.csv`       | `export:json` copy | yes                         | yes                                |
| `packages/landing/public/data/resources.json`      | `export:json`      | yes                         | yes                                |
| `packages/landing/public/data/collections.json`    | `export:json` copy | yes                         | yes                                |
| `packages/landing/public/data/roadmap.json`        | `export:json` copy | yes                         | yes                                |
| `packages/landing/public/data/roadmap.schema.json` | `export:json` copy | yes                         | yes                                |
| `packages/landing/public/data/schema.json`         | `export:json` copy | yes                         | yes                                |
| `packages/landing/public/llms.txt`                 | `export:json`      | yes                         | yes                                |
| `packages/data/resources.db`                       | `export:sqlite`    | no — ignored local artifact | not currently linked as a download |
| `packages/landing/out/`                            | `next build`       | no                          | uploaded Pages artifact            |

`public/data/news.csv` is a manual source file inside the landing package. It is
not generated from `resources.csv`.

## CI architecture

`CI / Landing` performs the main quality gate:

1. install exact locked dependencies;
2. validate canonical data;
3. regenerate JSON, SQLite and README outputs;
4. fail if committed generated output differs;
5. run `awesome-lint`;
6. typecheck, lint and test with coverage;
7. build the static export;
8. upload the Pages artifact on `master`;
9. deploy the artifact to GitHub Pages in a dependent job.

`Resource Health` is scheduled separately. It validates data, generates GitHub
metadata and URL-health reports, writes a workflow summary and uploads reports
as artifacts.

## Architectural invariants

1. `resources.csv` is the only resource source.
2. `collections.json` is the only collection source.
3. `roadmap.json` is the only roadmap ordering source and maps every resource
   exactly once.
4. Resource IDs are permanent.
5. `type` and `slug` are derived, not independently curated.
6. Generated outputs are deterministic and committed where CI expects them.
7. The landing remains `output: "export"` with no API routes.
8. Automation reports maintenance evidence; it does not silently rewrite
   editorial data.
9. External links are authoritative primary sources; the project does not proxy
   or mirror their content.

## Scaling posture

The current client-side architecture is appropriate for hundreds to low
thousands of resources because the generated JSON is small relative to typical
static assets and filtering is simple linear scan. If the catalogue grows
substantially, prefer incremental static search indexes or precomputed facets
rather than introducing a server. Any such change must preserve static
deployment and public data exports.
