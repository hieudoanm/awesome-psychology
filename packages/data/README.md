# @awesome-psychology/data

The canonical dataset for awesome-psychology: `resources.csv`, one row per
directory entry, plus `collections.json` and the versioned `schema.json`
contract.

## Schema

| Column          | Required column | Description                                               |
| --------------- | --------------- | --------------------------------------------------------- |
| `name`          | yes             | Display name                                              |
| `id`            | yes             | Stable lowercase-hyphen identifier and page slug          |
| `description`   | yes             | One-line factual summary                                  |
| `city`          | yes             | Headquarters/publisher city; empty when unknown           |
| `country`       | yes             | Plain English country name; empty when unknown            |
| `category`      | yes             | Grouping label                                            |
| `subcategory`   | yes             | Sub-grouping within category                              |
| `status`        | yes             | `active`, `archived`, `discontinued` or `unknown`         |
| `last_verified` | yes             | `YYYY-MM-DD` when actually checked; empty otherwise       |
| `url`           | yes             | Primary link (http/https)                                 |
| `github_url`    | yes             | GitHub repo/org; empty when unknown                       |
| `linkedin_url`  | yes             | LinkedIn profile; empty when unknown                      |
| `instagram_url` | yes             | Instagram profile; empty when unknown                     |
| `twitter_url`   | yes             | X/Twitter profile; empty when unknown                     |
| `youtube_url`   | yes             | YouTube channel; empty when unknown                       |
| `access`        | yes             | `free`, `freemium`, `paid`, `mixed`; empty when unknown   |
| `license`       | yes             | SPDX-style license or `other`; empty when unknown         |
| `modality`      | yes             | Semicolon-separated psychology domain tags; empty allowed |
| `platform`      | yes             | Semicolon-separated implementation tags; empty allowed    |

“Required column” means the column must exist in the CSV. Optional facts are
represented as empty cells rather than placeholder text.

## Commands

```bash
pnpm validate      # check schema, required fields, URL format, duplicates
pnpm export:json   # resources.json + public/data mirrors + llms.txt
pnpm export:sqlite # resources.db
pnpm export:readme # root README.md
pnpm typecheck     # tsc --noEmit
```

`pnpm build` runs the json+sqlite exports — turbo's `^build` ordering keeps
`resources.json` fresh before the landing builds.
