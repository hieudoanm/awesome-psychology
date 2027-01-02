# 03 — User Stories

Representative user goals and acceptance scenarios. These stories define
expected behavior; they are not a commitment to implement every possible
enhancement.

## Personas

| Persona       | Context                                                         | Primary success metric                                                                     |
| ------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Learner       | Wants a structured interactive path through psychology learning | Understands what to learn next and tracks topic progress locally                           |
| Educator      | Wants credible learning materials and examples                  | Finds concise resources that can be shared or reused in teaching                           |
| Data consumer | Wants to analyse or reuse the catalogue                         | Downloads stable machine-readable exports with documented semantics                        |
| Contributor   | Knows a missing, incorrect or stale resource                    | Submits evidence through the correct path without learning internal implementation details |
| Maintainer    | Owns quality, taxonomy and currency over time                   | Detects drift, reviews evidence and regenerates deterministic outputs safely               |

## Stories and acceptance scenarios

### US-1 — Learner finds resources by psychological domain

> As a psychology learner, I want to filter resources by modality and
> implementation platform so that I can shortlist notes, assessments and games
> relevant to my learning goal.

Acceptance criteria:

- the directory exposes modality and platform filters;
- multi-value tags match individual values rather than requiring exact cell
  equality;
- search results remain grouped by category/subcategory;
- opening a resource card leads to a detail page with the authoritative primary
  link.

### US-2 — Student follows a learning path

> As a student, I want a staged roadmap through survey materials, research
> methods, notes, practices, assessments and games so that I can choose what to
> learn next without reading the entire catalogue.

Acceptance criteria:

- every catalogue resource appears exactly once in the staged roadmap;
- stages and groups explain their intended learning outcome;
- clicking a topic opens guidance and links to the interactive resource and
  catalogue entry;
- users can mark topics done, learning or skipped;
- progress persists locally without an account or server;
- clinical content explicitly remains educational rather than diagnostic.

### US-3 — Data consumer reuses the catalogue

> As a developer, I want stable IDs and schema-versioned exports so that my
> downstream use does not break when descriptions or presentation change.

Acceptance criteria:

- `/data/resources.json`, `/data/resources.csv` and `/data/roadmap.json` are
  publicly available;
- `schema.json` documents CSV columns, JSON fields, controlled values and
  compatibility rules;
- IDs are lowercase-hyphen permanent identifiers;
- empty metadata is explicitly defined as unknown/unverified/not applicable.

### US-4 — User shares a filtered view

> As a user, I want to send someone a link to my exact search/filter state so
> that they see the same shortlist.

Acceptance criteria:

- changing filters updates query parameters without navigation;
- opening the copied URL hydrates search, category, type, country, access,
  licence, modality and platform controls;
- the Share button copies the current URL;
- clearing filters returns to the unfiltered directory state.

### US-5 — Contributor submits a missing resource

> As a contributor, I want a structured submission form so that maintainers
> receive the authoritative source, taxonomy and evidence needed for review.

Acceptance criteria:

- the submit-resource form asks for name, authoritative URL, factual
  description, proposed taxonomy and evidence;
- the form warns contributors to check duplicates;
- maintainers can map the submission to one canonical CSV row;
- unsupported metadata is left empty rather than guessed.

### US-6 — Contributor corrects metadata

> As a contributor, I want to correct access, licence, modality, platform,
> location or taxonomy metadata with evidence so that the database remains
> trustworthy.

Acceptance criteria:

- the metadata-correction form identifies the affected resource and incorrect
  fields;
- proposed values cite authoritative evidence and a checked date;
- maintainers preserve manually curated values when automated enrichment
  disagrees without stronger evidence.

### US-7 — User reports a stale or dead resource

> As a user, I want to report broken or outdated entries so that maintainers can
> correct, archive or remove them deliberately.

Acceptance criteria:

- the stale-resource form distinguishes dead links, redirects/replacements,
  archived projects, discontinued resources, duplicates and other problems;
- evidence includes the date checked and the observed response or authoritative
  replacement;
- HTTP 401/403/429 responses are treated as blocked/uncertain, not automatically
  as dead;
- editorial action is recorded in the canonical row and exports are regenerated.

### US-8 — Maintainer validates a data change

> As a maintainer, I want deterministic validation and generation so that a pull
> request either preserves the data contract or fails before deployment.

Acceptance criteria:

- validation catches missing required fields, duplicate IDs/URLs, invalid
  controlled values, broken collection references and roadmap coverage errors;
- generated README/JSON/public mirrors are reproducible from source data;
- CI fails when generated committed output is stale;
- warnings are meaningful and reviewed rather than silently ignored.

### US-9 — Maintainer reviews catalogue health

> As a maintainer, I want scheduled health reports so that link rot, redirects
> and metadata drift are visible before users report them.

Acceptance criteria:

- the weekly workflow checks primary URLs and writes machine-readable reports;
- GitHub metadata enrichment can report proposed licence/platform additions;
- reports are uploaded as artifacts and summarized in the workflow;
- automation never edits `resources.csv` unless explicitly run in a controlled
  write mode by a maintainer.

### US-10 — Offline or repeat visitor uses the site

> As a repeat visitor, I want the static site to load quickly and remain usable
> during transient network problems without serving stale data indefinitely.

Acceptance criteria:

- immutable build assets use cache-first behavior;
- HTML and data use network-first behavior;
- old caches are cleared when the service-worker cache name changes;
- a fresh deployment is visible on the next successful network load.

## Non-goals captured as stories

The following are intentionally rejected unless project scope changes:

- user accounts, saved lists or social voting;
- automatic quality scores or rankings;
- full-text indexing of external papers/datasets;
- medical triage or clinical decision support;
- notification systems for resource updates;
- a server-side public API duplicating the static exports.
