# 05 — Data Model

Canonical data structures, validation semantics and export shapes.

## Canonical entities

### Resource

A resource is one row in `packages/data/resources.csv`. It represents a distinct
artifact, organisation, publication, course, dataset, community or other
directory entry.

### Collection

A collection is a curated grouping in `packages/data/collections.json`. It
references resources by stable `id` and has its own slug, title and description.

### Roadmap

A roadmap is the canonical learning-path structure in
`packages/data/roadmap.json`. It references resources by stable `id` and
contains only ordering, grouping and educational stage framing. Resource content
remains in `resources.csv`.

### News item

A news item is one row in `packages/landing/public/data/news.csv`. It is
presentation/editorial data for `/news`, not part of the resource schema.

## Resource CSV contract

Canonical column order is defined by `RESOURCES_CSV_COLUMNS` and mirrored in
`schema.json`:

| Column          | Required             | Semantics                                                                         |
| --------------- | -------------------- | --------------------------------------------------------------------------------- |
| `name`          | yes                  | Official display name.                                                            |
| `id`            | yes                  | Permanent lowercase-hyphen identifier; also the page slug. Never rename or reuse. |
| `description`   | yes                  | One concise factual sentence; no marketing copy.                                  |
| `city`          | optional in practice | Headquarters/publisher/maintainer city when known; blank is better than guessing. |
| `country`       | optional in practice | Plain English country name when known.                                            |
| `category`      | yes                  | Broad taxonomy value; reuse existing categories where possible.                   |
| `subcategory`   | yes                  | Taxonomy refinement within category.                                              |
| `status`        | yes                  | `active`, `archived`, `discontinued` or `unknown`.                                |
| `last_verified` | optional             | `YYYY-MM-DD` when the primary source was actually checked; blank otherwise.       |
| `url`           | yes                  | Authoritative primary public source.                                              |
| `github_url`    | optional             | Canonical GitHub repository/organisation URL.                                     |
| `linkedin_url`  | optional             | LinkedIn URL.                                                                     |
| `instagram_url` | optional             | Instagram URL.                                                                    |
| `twitter_url`   | optional             | X/Twitter URL.                                                                    |
| `youtube_url`   | optional             | YouTube channel URL.                                                              |
| `access`        | optional             | `free`, `freemium`, `paid` or `mixed`; blank when unknown/not applicable.         |
| `license`       | optional             | SPDX-style licence identifier or `other`; blank when unknown/not applicable.      |
| `modality`      | optional             | Semicolon-separated controlled lowercase-hyphen psychology method tags.           |
| `platform`      | optional             | Semicolon-separated lowercase-hyphen implementation/platform tags.                |

The CSV is UTF-8 and uses RFC 4180 quoting. Multivalue metadata uses `;` as its
delimiter, never commas.

## Controlled values

### Status

| Value          | Meaning                                                                                                                |
| -------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `active`       | There is current evidence that the resource is operating or maintained.                                                |
| `archived`     | The upstream source explicitly states that the artifact is archived/read-only or preserved without active development. |
| `discontinued` | There is authoritative evidence that the resource no longer operates.                                                  |
| `unknown`      | Insufficient evidence. This is the safe default.                                                                       |

A successful HTTP response alone does not prove that a project is active.
Conversely, 401/403/429 responses may indicate bot protection rather than
discontinuation.

### Access

| Value      | Meaning                                                                          |
| ---------- | -------------------------------------------------------------------------------- |
| `free`     | No payment is required for the primary artifact.                                 |
| `freemium` | A useful free tier exists alongside paid functionality.                          |
| `paid`     | Payment is required for primary access.                                          |
| `mixed`    | Access cost genuinely varies across the primary artifact or required components. |

### Modality

Current controlled values are:

`assessment`, `attention`, `behavior`, `clinical`, `cognition`, `consciousness`,
`development`, `emotion`, `health`, `intelligence`, `memory`, `motivation`,
`organizational`, `personality`, `relationships`, `research-methods`,
`wellbeing`.

Adding a modality is a vocabulary/schema change and must be synchronised across
`schema.json`, validation and documentation.

### Licence and platform

`license` uses an SPDX-style token or `other`. `platform` uses lowercase-hyphen
language/platform tags such as `nextjs`, `react`, `typescript`, `javascript` or
`python`. Platform values are useful only when meaningful to users; do not copy
repository language statistics blindly when the primary artifact is not
software.

## Derived fields

`type` and `slug` are derived in `parseResources` and appear in JSON/SQLite
exports but not in the canonical CSV.

- `slug` is currently identical to `id`; the slugify fallback only protects
  malformed legacy input.
- `type` is derived from category/subcategory. Examples: `Note`, `Practice`,
  `Assessment`, `Game` and `Resource`.

Because `type` is derived, changing taxonomy can change exported type. Such
changes should be reviewed as user-visible schema behavior even though no CSV
column changes.

## Collection model

`collections.json` has the shape:

```json
{
  "collections": [
    {
      "slug": "memory-training",
      "title": "Memory Training",
      "description": "Interactive games that exercise working memory recognition and recall.",
      "ids": ["memory-match", "n-back", "recall"]
    }
  ]
}
```

Rules:

- `slug` is unique and used in `/collections/<slug>/`;
- every `ids` entry must resolve to an existing resource ID;
- duplicate IDs within one collection are invalid;
- a resource may appear in multiple collections;
- collections are curated and should remain focused.

## Roadmap model

`roadmap.json` has the shape:

```json
{
  "slug": "psychology",
  "title": "Psychology Roadmap",
  "description": "A step-by-step interactive path…",
  "stages": [
    {
      "id": "memory-training",
      "title": "Train memory",
      "summary": "Exercise working memory…",
      "outcome": "You can distinguish…",
      "groups": [
        {
          "id": "memory-exercises",
          "title": "Memory exercises",
          "summary": "Interactive games mapped to memory demands.",
          "resourceIds": ["memory-match", "n-back", "recall"]
        }
      ]
    }
  ]
}
```

Rules:

- roadmap, stage and group IDs are lowercase-hyphen and unique within their
  namespace;
- every `resourceIds` entry must resolve to an existing resource ID;
- a resource may appear only once in the roadmap;
- every catalogue resource must appear exactly once;
- ordering of stages, groups and resource IDs is editorial and user-visible;
- roadmap copy must not duplicate resource descriptions or redefine resources.

`roadmap.schema.json` documents the machine-readable contract. Structural
coverage validation is enforced by `validateRoadmap` because exact catalogue
coverage cannot be expressed by JSON Schema alone.

## Validation rules

The validator fails on:

- missing required text fields;
- malformed, duplicate or missing IDs;
- duplicate primary URLs;
- non-http(s) URLs;
- invalid `status`, `access`, `license`, `last_verified`, `modality` or
  `platform` syntax;
- duplicate tags within a metadata cell;
- unknown controlled modality values;
- schema/parser CSV-column mismatch;
- missing collection title/description;
- duplicate collection slugs;
- duplicate or unknown resource IDs in collections;
- malformed roadmap/stage/group IDs or missing roadmap copy;
- duplicate, unknown or unmapped resource IDs in the roadmap.

The validator warns but does not fail on:

- same normalised display names, which often represent intentional paper/tool
  pairs;
- placeholder-looking locations for software entries.

Warnings should be triaged into explicit documented exceptions or corrected.
Persistent unexamined warnings reduce the value of validation.

## JSON export shape

`resources.json` is an array of objects using camelCase properties. All
schema-required properties are present even when empty strings. Important
mappings include:

| CSV             | JSON           |
| --------------- | -------------- |
| `last_verified` | `lastVerified` |
| `github_url`    | `githubUrl`    |
| `linkedin_url`  | `linkedinUrl`  |
| `instagram_url` | `instagramUrl` |
| `twitter_url`   | `twitterUrl`   |
| `youtube_url`   | `youtubeUrl`   |

Additional derived properties are `type` and `slug`.

## SQLite export shape

`resources.db` contains one `items` table. It stores the resource CSV fields,
derived `type`/`slug`, and uses `resource_id` for the permanent ID because `id`
is the SQLite row key. Indexes exist for category, subcategory, country, type,
slug, status, access, modality and platform.

The SQLite export is a convenience derivative. It is not the canonical contract
and can be regenerated at any time.

## Schema versioning

`schema.json` currently declares `x-version: 1.1.0` for resources;
`roadmap.schema.json` independently declares `x-version: 1.0.0` for roadmap
structure.

Compatibility rules:

- adding optional fields or controlled vocabulary values is a minor change;
- renaming/removing fields, changing meanings or changing the multivalue
  delimiter is a major change;
- IDs are permanent regardless of schema version;
- empty metadata means unknown/unverified/not applicable and must not be
  inferred by consumers.

Any schema change requires synchronising the parser, validator, exporters,
documentation and tests.
