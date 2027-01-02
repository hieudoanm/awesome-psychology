# 12 — Operations

Day-to-day maintenance, contribution triage, health monitoring and
troubleshooting.

## Responsibilities

Maintainers review submissions and corrections, preserve stable IDs and schema
compatibility, keep taxonomy coherent, verify lifecycle evidence, regenerate
exports, triage health/metadata reports and protect the project's CC0/open-data
position.

## Routine data-change procedure

1. Edit `packages/data/resources.csv`, `packages/data/collections.json` or
   `packages/data/roadmap.json`.
2. Use authoritative evidence; leave unknown metadata blank.
3. Validate:

   ```bash
   pnpm --filter @awesome-psychology/data validate
   ```

4. Regenerate:

   ```bash
   pnpm --filter @awesome-psychology/data export:json
   pnpm --filter @awesome-psychology/data export:sqlite
   pnpm --filter @awesome-psychology/data export:readme
   ```

5. Review the generated diff, then run:

   ```bash
   pnpm lint:awesome
   pnpm typecheck
   pnpm lint
   pnpm test
   pnpm build
   ```

6. Commit source inputs and committed generated outputs together. Ignored local
   artifacts such as `resources.db` stay uncommitted.

## Adding a resource

Minimum review checklist:

- relevant to psychology or a closely related discipline;
- publicly accessible authoritative primary source;
- not already present by ID, URL or obvious canonical duplicate;
- concise factual description;
- appropriate existing category/subcategory;
- stable lowercase-hyphen ID;
- evidence for populated access/licence/modality/platform values;
- `status` remains `unknown` unless actually verified;
- `last_verified` is set only when the source was actually checked;
- the resource is mapped exactly once in `roadmap.json`.

Self-submissions receive the same or stricter scrutiny. Watch for
general-purpose SEO portals, unsupported privacy claims, inflated metrics and
licences that cover repository text rather than the actual product.

## Maintaining the roadmap

Roadmap changes are editorial structure over stable IDs. Review them for
learning coherence, factual scope and exact coverage. Moving a resource between
stages does not require a resource-schema change, but adding a resource without
mapping it, mapping it twice or referencing a missing ID is a validation
failure. Regenerate public mirrors after every roadmap edit.

## Correcting a resource

Prefer the smallest accurate correction. Update a URL only when the same
authoritative resource moved canonically; correct description, taxonomy or
metadata only with evidence; never rename a stable ID because a display name
changed. If a genuinely different replacement product emerges, evaluate it as a
separate resource rather than silently repurposing the old row.

## Stale-resource triage

| Report type           | Operational response                                                                                                                                       |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dead link             | Look for a canonical replacement on the same domain, upstream repository, DOI or organisation site. Update only when ownership and continuity are clear.   |
| Redirect              | Review whether the destination is canonical, secure and owned by the same project. Do not replace durable DOIs/project URLs with temporary marketing URLs. |
| Archived project      | Use `status: archived` when upstream explicitly archives or freezes the artifact. Archived resources may remain listed when still useful.                  |
| Discontinued resource | Use `status: discontinued` only with authoritative shutdown/evidence.                                                                                      |
| Duplicate entry       | Distinguish true duplicates from intentional artifact/paper pairs. Consolidate true duplicates without reusing IDs for different resources.                |

## Weekly resource-health operations

The `Resource Health` workflow runs Mondays at 06:17 UTC and on manual dispatch.
It validates canonical data, generates GitHub metadata and URL-health reports,
writes a workflow summary and uploads both reports as artifacts.

### Interpreting results

| Classification                               | Response                                                                                    |
| -------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `ok`                                         | No action.                                                                                  |
| `redirect`                                   | Review manually; update only if canonical and stable.                                       |
| `blocked`                                    | Usually bot protection or rate limiting; never sufficient alone to mark dead.               |
| `client-error`                               | Investigate; repeated 404/410 responses across runs are stronger stale evidence.            |
| `server-error` / `timeout` / `network-error` | Often transient or network-dependent; compare across multiple runs before editorial action. |
| `invalid-url`                                | Data bug; find the authoritative replacement and correct it.                                |

Single-run failures are signals, not verdicts. Prefer longitudinal evidence
before changing lifecycle status.

## GitHub metadata enrichment

```bash
pnpm --filter @awesome-psychology/data enrich:github
node packages/data/scripts/enrich-github.ts --report reports/github-metadata.json
pnpm --filter @awesome-psychology/data enrich:github:write
```

Rules:

- use `GITHUB_TOKEN` or `GH_TOKEN` for higher API limits;
- review the dry-run/report before write mode;
- write mode only fills empty licence/platform cells;
- existing curated values are preserved;
- GitHub `NOASSERTION` becomes `other` but still deserves human review;
- repository language is not meaningful for every resource type.

After write mode, run validation and all exporters.

## Schema-change operations

A schema change requires one coherent change set:

1. update `schema.json` and assess `x-version` impact;
2. update parser columns/mapping if fields change;
3. update validation and controlled vocabularies;
4. update JSON/SQLite/README exporters;
5. update landing filters/cards/detail pages when user-visible;
6. update tests and documentation;
7. regenerate all outputs;
8. explain compatibility impact in the pull request.

Adding optional fields/vocabulary is minor. Renaming/removing fields, changing
meanings or changing delimiters is major.

## News operations

`packages/landing/public/data/news.csv` is manually curated. Keep rows
newest-first, use `YYYY-MM-DD`, prefer original newsroom/project sources or
high-quality coverage, quote comma-containing fields and rebuild after changes.
The feed is not validated as strictly as resources, so editorial care is
required.

## Security and privacy

- Do not commit credentials, tokens or private data.
- Do not add analytics, tracking pixels or fingerprinting scripts.
- Do not probe third-party resources from the client UI.
- Keep GitHub tokens in workflow secrets/environment; never write them into
  reports.
- Reports may contain public URLs/statuses but no sensitive personal data.
- Use `SECURITY.md` for sensitive security reports.

## Troubleshooting

| Symptom                                      | Response                                                                                                                      |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Persistent duplicate-name warnings           | Decide whether each pair is an intentional paper/tool pair. Long-term, encode reviewed exceptions instead of ignoring output. |
| Freshness fails only in README               | Do not hand-edit README. Fix `to-readme.ts` or source data, then regenerate.                                                  |
| URL returns 403 but opens in a browser       | Treat as blocked, not dead; Cloudflare/bot protection is common.                                                              |
| GitHub licence missing or `NOASSERTION`      | Inspect upstream licence text before choosing a specific identifier or `other`.                                               |
| Count scripts disagree with generated counts | Check whether empty strings are being counted as set values; fix generators deliberately if needed.                           |
| Service worker serves stale content          | Confirm deployment, hard-refresh, and bump `CACHE_NAME` when caching rules change.                                            |

## Documentation ownership

When commands, workflows, schema fields, routes or validation behavior change,
update the relevant numbered document in `docs/` in the same pull request. The
data contract remains authoritative for schema semantics; these docs explain how
to operate it.
