# Contributing to Awesome Psychology

Awesome Psychology is an interactive, machine-readable roadmap and database of
the psychology ecosystem. The dataset is the product — entries are submitted
through resource-specific issue forms and reviewed through pull requests.

## Setup

```bash
pnpm install
pnpm dev          # landing dev server on http://localhost:3000
```

## Project license

The dataset, documentation and generated exports are dedicated to the public
domain under [CC0 1.0](LICENSE). By contributing, you agree that your
contribution is provided under the same terms.

## Adding a directory entry

The dataset is `packages/data/resources.csv` — append one row per resource:

```csv
name,id,description,city,country,category,subcategory,status,last_verified,url,github_url,linkedin_url,instagram_url,twitter_url,youtube_url,access,license,modality,platform
Example Org,example-org,"A one-line description",,,Cognitive Games,Attention,unknown,,https://example.com,,,,,,free,,attention;cognition,nextjs;react;typescript
```

### Columns

| Column                                                                      | Required | Notes                                                                                                                                                                                                                                                                                                                                            |
| --------------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `name`                                                                      | yes      | Display name as the organisation/project uses it.                                                                                                                                                                                                                                                                                                |
| `id`                                                                        | yes      | Stable identifier: lowercase letters, digits and hyphens (e.g. `big-five-inventory`). **Never rename an existing id** — it is the resource's URL (`/resources/<id>`) and collection key. New ids must be unique; check existing ids first.                                                                                                       |
| `description`                                                               | yes      | One factual sentence — what it is and what it's for. No marketing copy, no exclamation marks.                                                                                                                                                                                                                                                    |
| `city` / `country`                                                          | optional | Headquarters for organisations; publisher or lead institution for papers; maintainer location for software when known. Leave empty rather than guessing — `Worldwide`/`Global` is only for genuinely distributed communities. Plain English country names (`USA`, `UK`, `Netherlands`).                                                          |
| `category`                                                                  | yes      | Broad domain — reuse an existing value where one fits (see the README's category table).                                                                                                                                                                                                                                                         |
| `subcategory`                                                               | yes      | Refinement within the category — reuse existing values where possible.                                                                                                                                                                                                                                                                           |
| `status`                                                                    | yes      | `active`, `archived`, `discontinued` or `unknown`. Use `unknown` unless you have verified the resource is currently active.                                                                                                                                                                                                                      |
| `last_verified`                                                             | optional | `YYYY-MM-DD` of the date you checked the primary source. Only set it when you actually verified the entry.                                                                                                                                                                                                                                       |
| `url`                                                                       | yes      | The authoritative primary source — official site, repository, paper or DOI.                                                                                                                                                                                                                                                                      |
| `github_url`, `linkedin_url`, `instagram_url`, `twitter_url`, `youtube_url` | optional | Leave empty when not applicable.                                                                                                                                                                                                                                                                                                                 |
| `access`                                                                    | optional | Cost of access: `free`, `freemium`, `paid` or `mixed`. Use authoritative pricing/access documentation; leave empty when unknown or not applicable.                                                                                                                                                                                               |
| `license`                                                                   | optional | SPDX-style licence identifier for the primary artifact or linked source repository (for example `MIT`, `Apache-2.0`, `GPL-3.0`). Use `other` when a licence exists but is non-standard or not recognised. Leave empty when unknown or not applicable.                                                                                            |
| `modality`                                                                  | optional | Semicolon-separated lowercase-hyphen psychology modality/method tags. Current controlled values: `assessment`, `attention`, `behavior`, `clinical`, `cognition`, `consciousness`, `development`, `emotion`, `health`, `intelligence`, `memory`, `motivation`, `organizational`, `personality`, `relationships`, `research-methods`, `wellbeing`. |
| `platform`                                                                  | optional | Semicolon-separated lowercase-hyphen implementation language or platform tags (for example `python`, `matlab`, `jupyter`). Use the repository's primary language only when it is meaningful to users.                                                                                                                                            |

- Quote fields containing commas: `"Name, Inc","Does things, well",…`
- `type` (Software, Paper, Dataset, Company, …) is **derived** from
  category/subcategory — don't add a column for it.
- Papers about a tool and the tool itself are separate entries (different
  categories); give them distinct ids (for example, a scale and a paper about
  that scale can use distinct ids — ids only need to be stable, not pretty).
- No duplicates: check `url` and `id` aren't already listed.
- Decision metadata must be evidence-based. Populate `access`, `license`,
  `modality` and `platform` only when supported by the primary source, official
  documentation or the linked authoritative repository; otherwise leave the cell
  empty. Empty means unknown/not applicable — it is better than guessing.

### Data contract

`packages/data/schema.json` is the versioned machine-readable contract for the
CSV and JSON resource exports. `packages/data/roadmap.schema.json` is the
separate contract for roadmap structure. Resource `id` values are permanent
identifiers: never rename an existing id or reuse it for a different resource.
Adding optional metadata or vocabulary values is a minor schema change;
renaming/removing fields or changing their meaning is a major schema change.
Empty metadata means unknown/unverified/not applicable, so downstream consumers
must not infer it.

### Inclusion criteria

- Relevant to psychology or a closely related discipline.
- Publicly accessible primary source.
- Useful for research, education, development or clinical applications.
- Accurate, verifiable description.

## Collections

Curated collections live in `packages/data/collections.json`. Each collection
references resources by **id** (not name):

```json
{
  "slug": "my-collection",
  "title": "My Collection",
  "description": "One sentence describing the grouping.",
  "ids": ["big-five-inventory", "mindfulness", "n-back"]
}
```

- Use exact ids from `resources.csv`; every id must resolve.
- No duplicate ids within a collection.
- A resource may appear in multiple collections.
- Keep collections focused — relevance over size.

## Roadmap ordering

The learning roadmap lives in `packages/data/roadmap.json`. It orders existing
resource ids into stages and groups; it must never duplicate resource names,
descriptions or URLs. Every resource in `resources.csv` must appear exactly
once, so adding or removing a resource requires a deliberate roadmap update in
the same pull request.

- Put foundational concepts before measurement and practice where possible.
- Keep groups small enough to scan and use factual stage outcomes.
- Do not treat games or screening instruments as medical or cognitive-training
  guarantees.
- Run validation after changes; unknown, duplicate or unmapped resource ids fail
  CI.

## Regenerating outputs

After editing the CSV, collections or roadmap, regenerate all derived files:

```bash
pnpm --filter @awesome-psychology/data validate   # must pass (warnings OK)
pnpm --filter @awesome-psychology/data export:json   # resources.json + public/data
pnpm --filter @awesome-psychology/data export:sqlite # resources.db
pnpm --filter @awesome-psychology/data export:readme # README.md
```

CI regenerates these and fails if the committed output is stale — always commit
the regenerated files together with your data change.

## Workflow

1. Branch from `master`.
2. Keep functions ≤ 30 lines, files ≤ 200 lines; arrow functions only.
3. Run `pnpm typecheck`, `pnpm lint`, `pnpm test`, and
   `pnpm --filter @awesome-psychology/data validate` before pushing.
4. Conventional Commits (`feat:`, `fix:`, `chore:`, …) — enforced by commitlint.

## Layout

- `packages/data/` — the CSV dataset, collections, roadmap structure, validator
  and export scripts.
- `packages/landing/` — the site: Next.js 16 static export deployed to GitHub
  Pages.
- `assets/branding/` — logo SVG sources + `svg-to-png.sh`/`sync-assets.sh`
  rasterisers.
