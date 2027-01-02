# 10 — Implementation Plan

Delivery status and forward plan. This is a product/engineering plan, not a
promise of dates.

## Completed phases

### Phase 0 — Repository and static-site foundation — complete

- pnpm/Turborepo workspace.
- Canonical `resources.csv` and `collections.json`.
- Next.js static-export landing site.
- Generated JSON input and public data mirrors.
- GitHub Pages deployment pipeline.

### Phase 1 — Catalogue growth and navigation — complete

- Scaled the catalogue to hundreds of resources.
- Added category/subcategory taxonomy.
- Added static resource pages.
- Added curated collections and collection pages.
- Added manually curated news feed.

### Phase 2 — Structured database positioning — complete

- Reframed the project as a machine-readable psychology database.
- Added decision metadata fields: access, licence, modality and platform.
- Exposed metadata in README entries, cards, detail pages and search.
- Added directory filters for access, licence, modality and platform.
- Added shareable query-string filter state.

### Phase 3 — Contract and compliance — complete

- Added versioned `schema.json` contract.
- Adopted CC0 1.0 for project data/documentation/exports.
- Generated strict Awesome-compatible README with badge and contents.
- Added pinned `awesome-lint` verification.
- Added resource-specific issue forms and PR evidence checklist.

### Phase 4 — Maintenance automation foundation — complete

- Added reproducible GitHub licence/platform enrichment script.
- Added URL health-check script.
- Added weekly resource-health workflow with machine-readable artifacts.
- Added generated-output freshness enforcement in CI.

### Phase 5 — Roadmap transformation — complete

- Added canonical `roadmap.json` stage/group ordering over stable resource IDs.
- Required exact roadmap coverage of every catalogue resource.
- Added the versioned `roadmap.schema.json` contract and public mirrors.
- Rebuilt the home page as an interactive staged roadmap.
- Added topic detail drawers, type-specific guidance and clinical-scope
  cautions.
- Added browser-local `done`/`learning`/`skipped` progress tracking without
  accounts or tracking.
- Kept the full searchable/filterable directory as the secondary open-data
  interface.

## Active quality concerns

These are known gaps that should shape the next work items:

1. Most lifecycle statuses remain `unknown`; verification is incomplete.
2. Many rows still lack `last_verified` dates.
3. Duplicate-name warnings are persistent rather than represented as reviewed
   exceptions.
4. Health reports are artifacts, not yet a maintainer triage loop.
5. The schema contract is not yet enforced by a full JSON Schema validation
   pass.
6. There are no versioned dataset releases, changelogs or citation metadata.

## Forward plan

### Milestone A — Health-report triage loop

Goal: turn scheduled reports into actionable maintenance work.

Scope:

- create or update one durable GitHub issue from the weekly health report;
- group findings by canonical redirects, repeated failures, blocked URLs and
  network/server errors;
- include run/artifact links and first/last-seen dates where available;
- never auto-edit or auto-remove resources;
- document triage outcomes in the issue or linked pull requests.

Acceptance criteria:

- maintainers can open one current issue rather than downloading artifacts
  manually;
- repeated transient failures do not create noisy duplicate issues;
- blocked URLs are clearly labelled uncertain;
- the workflow remains read-only with respect to canonical data.

### Milestone B — Verification and lifecycle semantics

Goal: make `status` and `last_verified` meaningful.

Scope:

- define evidence standards for `active`, `archived` and `discontinued`;
- document correction/archive/removal rules;
- verify high-value resources in batches by type;
- add explicit pruning rules;
- resolve or encode the known duplicate-name cases.

Acceptance criteria:

- contributors can determine which status applies without guessing;
- `last_verified` is set only when a primary source was actually checked;
- validation warnings are either eliminated or intentionally allowlisted with
  reasons.

### Milestone C — Duplicate-pair allowlist

Goal: restore a high signal-to-noise ratio in validation.

Scope:

- add a reviewed allowlist for intentional same-name paper/tool pairs;
- require a reason for each allowed pair;
- keep unexpected duplicate-name warnings visible;
- document the model for paper versus artifact records.

Acceptance criteria:

- ordinary validation output has no long-standing unexplained warnings;
- a new accidental duplicate is obvious in CI output.

### Milestone D — Stronger schema enforcement

Goal: make the versioned contract executable.

Scope:

- validate generated `resources.json` against `schema.json` in CI;
- add a schema or documented contract for `collections.json`;
- add fixtures/tests for controlled vocabulary and multivalue behavior;
- consider SPDX validation or an explicit licence-token policy.

Acceptance criteria:

- schema drift fails before deployment;
- downstream consumers can rely on documented required fields and types;
- contract version changes are tested deliberately.

### Milestone E — Versioned dataset releases

Goal: make the database citeable and easier to consume downstream.

Scope:

- define release cadence or milestone-based release triggers;
- generate changelogs of added/updated/removed resources;
- publish CSV/JSON/schema/SQLite artifacts with checksums;
- add `CITATION.cff`;
- evaluate Zenodo DOI archiving.

Acceptance criteria:

- users can pin a dataset version;
- release notes distinguish data additions, metadata corrections and removals;
- artifacts are reproducible from the tagged commit.

### Milestone F — Diff-aware contribution automation

Goal: reduce maintainer burden as submissions increase.

Scope:

- detect changed rows in pull requests;
- report added/updated/removed IDs in a PR comment or summary;
- check reachability only for newly added/changed URLs;
- detect canonical duplicate URLs and suspicious taxonomy combinations;
- optionally run enrichment for newly added GitHub-backed software rows.

Acceptance criteria:

- contributors receive specific feedback before maintainer review;
- whole-catalogue health scanning is not repeated unnecessarily on every PR;
- automation remains advisory where editorial judgment is required.

### Milestone G — Selective metadata depth

Goal: increase decision value without turning the schema into an unmaintainable
wide table.

Scope:

- software: maintenance state, implementation language and release activity;
- datasets: species, access requirements, licence and size/subject count where
  authoritative;
- courses: cost, level, pacing and hands-on materials;
- assessments: evidence basis, intended population, scoring interpretation and
  safety framing.

Acceptance criteria:

- new metadata has clear semantics and evidence requirements;
- high-value subsets are curated before broad expansion;
- schema versioning and UI filters are updated deliberately.

## Implementation ordering recommendation

Recommended order:

1. Milestone A — health-report triage loop.
2. Milestone B/C — lifecycle semantics plus duplicate allowlist.
3. Milestone D — executable schema validation.
4. Milestone E — versioned releases and citation.
5. Milestone F/G — contribution automation and selective metadata depth.

This order prioritises trust and maintainability before additional scale.

## Change-control rules

- Do not widen the CSV schema casually; every new column needs documentation,
  validation, export support and a versioning decision.
- Do not rename resource IDs even during cleanup.
- Do not let generated output become manually edited implementation.
- Do not introduce server dependencies to solve problems that static generation
  can solve.
- Do not automate editorial removals.
