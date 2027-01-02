# 11 — Deployment

Build, hosting and release path for the static product.

## Hosting model

Awesome Psychology is hosted as a GitHub Pages project site:

```text
https://hieudoanm.github.io/awesome-psychology/
```

Production uses:

- `basePath: /awesome-psychology`
- `assetPrefix: /awesome-psychology`
- `output: "export"`
- `trailingSlash: true`
- unoptimized static images

There is no server runtime, database service, edge function or API route to
deploy.

## Local build

From the repository root:

```bash
pnpm install --frozen-lockfile
pnpm --filter @awesome-psychology/data validate
pnpm --filter @awesome-psychology/data export:json
pnpm --filter @awesome-psychology/data export:sqlite
pnpm --filter @awesome-psychology/data export:readme
pnpm build
```

The output directory is:

```text
packages/landing/out/
```

The data package build runs before the landing build through Turborepo
dependency ordering, keeping `packages/landing/src/data/resources.json` fresh.

## CI pipeline

`.github/workflows/ci-landing.yaml` runs on relevant pushes and pull requests,
and can be manually dispatched. Path filters include the landing package, data
package, workspace manifests, Turbo configuration, assets and the workflow
itself.

### Build job

The `Landing - Build` job:

1. checks out the repository;
2. provisions Node.js;
3. installs dependencies with `pnpm install --frozen-lockfile`;
4. validates canonical data;
5. regenerates JSON, SQLite and README exports;
6. fails if committed generated output is stale;
7. runs `awesome-lint README.md`;
8. typechecks all packages;
9. runs lint;
10. runs landing tests with coverage;
11. builds the static export;
12. uploads `packages/landing/out` as a Pages artifact when on `master`.

### Deploy job

The `Landing - Deploy` job:

- runs only after a successful build;
- runs only for `refs/heads/master`;
- uses `actions/deploy-pages` with `pages: write` and `id-token: write`
  permissions;
- deploys exactly the artifact uploaded by the build job.

A successful build therefore does not deploy unless it is on `master`.

## Data artifact deployment

The following files are static assets because they live under
`packages/landing/public`:

```text
data/resources.csv
data/resources.json
data/collections.json
data/roadmap.json
data/schema.json
data/roadmap.schema.json
llms.txt
```

They are deployed as part of `out/` and are not separate release artifacts.
`packages/data/resources.db` is generated locally as an ignored artifact and is
not currently exposed as a public download.

## News deployment

`packages/landing/public/data/news.csv` is manually edited and committed.
Because it is in the landing package, changes to it trigger the landing workflow
and are deployed through the normal static build. Rows should remain
newest-first and use ISO dates.

## Service-worker deployment behavior

`public/sw.js` is deployed with the static site. It uses:

- cache-first for immutable `/_next/static/*` assets;
- network-first for navigations, data files and other same-origin GET requests.

When changing caching behavior, bump `CACHE_NAME`. Otherwise old caches may
persist across deployments. Do not make data files cache-first; stale catalogue
data is worse than a temporary offline fallback miss.

## Rollback

Rollback is Git-based because deployment is static:

1. identify the last good commit on `master`;
2. revert the faulty commit or push a corrective commit;
3. let CI build and deploy the resulting revision.

Do not rewrite published history. If generated output caused the failure, fix
source data or the generator and regenerate rather than manually patching the
deployed artifact.

## Manual verification after deployment

After a production deployment, check:

- the home page loads under `/awesome-psychology/` and renders the staged
  roadmap;
- clicking a roadmap topic opens the detail drawer and a local progress state
  can be set;
- `/data/roadmap.json` and `/data/roadmap.schema.json` return JSON;
- a filtered URL such as
  `/?category=Cognitive%20Games&modality=memory#directory` hydrates correctly;
- one resource detail page loads;
- one collection page loads;
- `/news/` loads;
- `/data/resources.json` returns JSON;
- `/data/schema.json` returns the schema;
- `/llms.txt` reflects current counts;
- browser devtools show no incorrect asset paths or missing base-path prefixes.

## Deployment failure triage

| Symptom                             | Likely cause                                                  | First check                                                   |
| ----------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| CI fails in freshness step          | Generated output edited manually or export not rerun          | Run the three export commands locally and inspect `git diff`  |
| `awesome-lint` fails                | README generator emitted non-compliant markdown               | Fix `to-readme.ts`, regenerate README                         |
| Typecheck fails after data changes  | JSON shape or parser types changed without updating consumers | Inspect `resources.ts` and landing type imports               |
| Pages build succeeds but assets 404 | Missing/incorrect production base path                        | Verify `next.config.ts` and built asset URLs                  |
| Site serves stale content           | Service-worker cache or Pages propagation                     | Confirm deploy completed, hard refresh, inspect cache version |
| Deploy job skipped                  | Push was not to `master` or path filters did not match        | Inspect workflow event, ref and changed paths                 |

## Secrets and permissions

CI requires no project-specific secrets beyond the default `GITHUB_TOKEN`. The
health workflow uses that token only for GitHub API rate limits/reporting. No
deployment credentials should be committed.

## Future release deployment

Versioned dataset releases do not exist yet. When implemented, they should be
additive to Pages deployment: tags or release workflows may package
CSV/JSON/schema/SQLite artifacts, but the canonical generation and freshness
rules must remain unchanged.
