# 09 — Testing Strategy

Quality gates and test layers for a data-centric static product.

## Testing objectives

1. Preserve canonical data integrity.
2. Keep schema, parser, validator and exporters synchronised.
3. Prevent stale generated artifacts from reaching deployment.
4. Verify roadmap progression, directory interaction and static rendering
   behavior.
5. Detect regressions before GitHub Pages deployment.
6. Provide maintainers with actionable health signals rather than noisy
   automation.

## Layer 1 — data validation

Command:

```bash
pnpm --filter @awesome-psychology/data validate
```

Covers:

- required fields;
- lowercase-hyphen unique IDs;
- unique primary URLs;
- HTTP(S) URL syntax;
- status/access/modality controlled values;
- date and licence syntax;
- semicolon-separated tag syntax and duplicate tags;
- schema/parser column synchronisation;
- collection slug uniqueness;
- collection member existence and duplicates;
- roadmap structure, member existence, duplicates and exact catalogue coverage.

Validation warnings are part of the quality signal. They currently include
suspected duplicate display names and placeholder locations. Persistent warnings
should either be fixed or explicitly encoded as intentional exceptions in future
validation design.

## Layer 2 — data unit tests

Command:

```bash
pnpm --filter @awesome-psychology/data test
```

The Node test suite covers parser/derivation behavior in `resources.ts` and
roadmap ordering/coverage validation in `roadmap.ts`, including schema
expectations around columns, parsing, type derivation and exact resource
mapping. Add focused tests whenever schema semantics, derivation rules or
roadmap invariants change.

## Layer 3 — export freshness

CI regenerates:

```bash
pnpm --filter @awesome-psychology/data export:json
pnpm --filter @awesome-psychology/data export:sqlite
pnpm --filter @awesome-psychology/data export:readme
git diff --exit-code -- README.md packages/landing/src/data/resources.json packages/landing/public/data packages/landing/public/llms.txt
```

This is a deterministic-build test. It catches manual edits, forgotten
regeneration and non-deterministic generation.

`resources.db` is regenerated as an ignored local artifact, so freshness is
enforced through the canonical inputs plus the committed JSON/public/README
outputs rather than binary SQLite diffing.

## Layer 4 — Awesome README conformance

Command:

```bash
pnpm lint:awesome
```

The generated root README must pass pinned `awesome-lint` rules. This tests the
presentation contract without hand-editing generated markdown.

## Layer 5 — typecheck, lint and formatting

Commands:

```bash
pnpm typecheck
pnpm lint
```

Expectations:

- strict TypeScript compilation passes in both packages;
- ESLint passes in the landing package;
- Prettier checks pass in the data package and lint-staged formats changed
  files;
- no type suppression or lint disable is added without a specific reason.

## Layer 6 — landing unit/component tests

Commands:

```bash
pnpm --filter @awesome-psychology/landing test
pnpm --filter @awesome-psychology/landing test:coverage
```

Current tests cover areas such as:

- roadmap resolution, topic drawer interaction and local progress persistence;
- directory filtering and interaction behavior;
- cards and shared molecule chrome;
- static page smoke behavior;
- special files/metadata behavior.

Coverage thresholds are 90% for lines, functions, branches and statements.
Coverage is a floor, not proof of correctness; meaningful assertions matter more
than superficial rendering snapshots.

## Layer 7 — static production build

Command:

```bash
pnpm build
```

The build verifies that:

- all resource/collection static params can be generated;
- generated JSON imports successfully;
- static export constraints are respected;
- no server-only behavior is accidentally introduced;
- `packages/landing/out/` is produced.

## Layer 8 — visual and smoke checks

Command:

```bash
cd packages/landing
pnpm build
pnpm e2e:screenshots
```

The Playwright screenshot script serves the static export with the production
`/awesome-psychology` base path and captures key pages. It is currently a
manual/local visual verification aid rather than a blocking CI visual-diff
system.

Use it after major UI/theme/layout changes. Review screenshots for content
overflow, illegible contrast, broken navigation and incorrect base-path asset
loading.

## Layer 9 — operational health reports

Scheduled automation runs:

```bash
node packages/data/scripts/enrich-github.ts --report reports/github-metadata.json
node packages/data/scripts/check-health.ts --output reports/resource-health.json
```

These are monitoring tests of the real-world catalogue, not pass/fail build
gates. Interpretation rules:

- `blocked` often means bot protection;
- redirects require canonical-owner review before updating;
- repeated client/server/network failures across runs are stronger evidence than
  one transient failure;
- GitHub licence/language proposals are evidence for missing metadata, not
  automatic truth.

## Required pull-request gate

For ordinary changes, the minimum local verification sequence is:

```bash
pnpm --filter @awesome-psychology/data validate
pnpm --filter @awesome-psychology/data export:json
pnpm --filter @awesome-psychology/data export:sqlite
pnpm --filter @awesome-psychology/data export:readme
pnpm lint:awesome
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

For documentation-only changes, `pnpm lint` or a targeted Prettier check is
usually sufficient. For data changes, validation plus all exports is mandatory.
For UI changes, typecheck, lint, tests and production build are mandatory.

## Test data policy

Do not fabricate realistic-looking psychology resources in canonical data solely
for tests. Parser and component tests should use inline fixtures or test-local
objects. Canonical rows must represent real, reviewed resources.

## Known testing gaps

- JSON exports are synchronised with `schema.json` structurally, but not yet
  validated by a full JSON Schema validator in CI.
- Duplicate-name warnings are not yet represented as an explicit reviewed
  allowlist.
- Health reports are artifacts only; they do not yet create/update a triage
  issue.
- Visual screenshots are not compared automatically against approved baselines.
- There is no versioned release artifact test because versioned data releases do
  not exist yet.
