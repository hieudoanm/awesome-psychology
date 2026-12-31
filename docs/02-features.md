# 02 — Features

User-visible behavior across the canonical dataset, generated README, static
website and exports.

## Canonical catalogue

The catalogue stores one row per resource. Each record has a permanent ID,
official display name, concise factual description, taxonomy, lifecycle
metadata, authoritative primary URL and optional social/source links. Optional
decision metadata records access cost, licence, psychology modality and
implementation platform when evidence supports it.

The dataset intentionally includes heterogeneous resource types. Coarse types
are derived rather than hand-maintained:

- theory and clinical notes across major psychology domains;
- reflective practices such as mindfulness, journaling and counselling education;
- validated self-report assessments for personality, relationships, wellbeing,
  anxiety and depression;
- interactive cognitive games spanning attention, memory and reasoning.

Intentional paper/tool pairs may share a display name while remaining separate
records because they represent different artifacts.

## Generated Awesome README

The root README is a generated strict Awesome-list view. It includes:

- Awesome badge and machine-generated resource/category counts;
- project branding and positioning as a structured database;
- a complete contents section;
- category and collection navigation;
- featured resources;
- the full grouped resource directory;
- labelled metadata in compact parenthesised form;
- social/source links for entries that have them;
- inclusion criteria, licence and contribution information.

The README is not edited by hand.
`pnpm --filter @awesome-psychology/data export:readme` regenerates it, and CI
fails if it is stale. The pinned `awesome-lint` check must pass.

## Website home page

The home page presents the project as a structured database rather than a
marketing landing page. It contains:

1. a hero search field that routes into the directory query state;
2. live counts for resources, categories, types, subcategories and countries;
3. category cards linked to prefiltered directory state;
4. featured collections;
5. featured resources;
6. the complete searchable/filterable directory.

All cards are generated from canonical data. Featured names are presentation
choices, not additional resource copies.

## Directory search and filters

The directory supports instant client-side search across:

- name and description;
- city and country;
- category and subcategory;
- derived type;
- access, licence, modality and platform metadata.

Filters are available for:

- category chips;
- derived resource type;
- country;
- access;
- licence;
- modality;
- platform.

Modality and platform filters match individual semicolon-separated tags rather
than exact whole-cell strings. The UI displays the number of matching resources
and provides an explicit clear action.

### Shareable state

Active filters are mirrored into URL query parameters using
`history.replaceState`, so filtering does not cause navigation or lose scroll
context. Supported parameters are `q`, `category`, `type`, `country`, `access`,
`license`, `modality` and `platform`. Opening a URL with those parameters
hydrates the controls. The Share button copies the current URL.

## Resource cards

Cards provide a compact scanning view with:

- resource name and factual description;
- type, category and subcategory badges;
- location where present;
- decision metadata where present;
- links into the static detail page.

Cards must avoid marketing language, ranking, ratings or unsupported claims.

## Resource detail pages

Every resource has a statically generated `/resources/<slug>/` page. The page
includes:

- type and taxonomy badges;
- official name and description;
- primary external link;
- social/source links where present;
- category/subcategory and location;
- access, licence, modality and platform metadata where present;
- source-repository link where distinct;
- related resources from the same category and subcategory.

Unknown slugs render the static not-found page. Slugs currently equal resource
IDs.

## Collections

Collections are curated cross-category groupings maintained in
`collections.json`. The collection index shows title, description and member
count. Each collection page resolves stable IDs into resource cards and links to
other collections.

Collections are editorial groupings, not tags: a resource may appear in multiple
collections, and membership must be intentional.

## News feed

`/news` renders a manually curated feed from
`packages/landing/public/data/news.csv`. Rows contain `title`, `url`, `source`
and `published` (`YYYY-MM-DD`) and are kept newest-first. The feed uses
client-side “More” pagination rather than loading remote data.

The feed is editorial context for the ecosystem. It is not a validation source
for resource lifecycle status unless the linked item is authoritative for the
resource in question.

## Machine-readable exports

Public static exports expose the dataset without requiring users to scrape HTML:

- `/data/resources.csv` — canonical CSV mirror;
- `/data/resources.json` — parsed JSON records with camelCase properties;
- `/data/collections.json` — canonical collection definitions;
- `/data/schema.json` — versioned data contract;
- `/llms.txt` — generated LLM-oriented project/data manifest;
- `/sitemap.xml` — crawlable static route list.

`packages/data/resources.db` is also generated as a SQLite database for local
analysis, although it is not deployed as a public download at present.

## Themes, metadata and offline behavior

The site provides light and dark daisyUI themes using the
`awesome-psychology-theme` local-storage key. The current implementation
defaults to the light theme when no stored choice exists. Open Graph metadata,
icons, a web manifest and Schema.org WebSite/Dataset JSON-LD describe the
project.

A service worker caches immutable Next.js build assets cache-first and uses
network-first behavior for HTML/data so new deployments win over stale offline
copies.

## Contribution and maintenance surfaces

GitHub issue forms provide separate flows for:

- submitting a resource;
- correcting resource metadata;
- reporting a stale, dead, redirected, archived, discontinued or duplicate
  resource.

The pull-request template requires evidence, verification dates, duplicate
checks, validation and regenerated exports. Scheduled health reports and GitHub
metadata enrichment are maintainer tools; neither automatically changes the
canonical dataset.
