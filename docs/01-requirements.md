# 01 — Requirements

Normative functional and non-functional requirements. IDs are stable references
for planning and review.

## Functional requirements

| ID    | Requirement                                                                                                                                           |
| ----- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-1  | Maintain exactly one canonical resource record per row in `packages/data/resources.csv`.                                                              |
| FR-2  | Give every resource a unique permanent lowercase-hyphen `id`; never rename or reuse an existing ID.                                                   |
| FR-3  | Require factual `name`, `description`, `category`, `subcategory` and primary `url` values for every resource.                                         |
| FR-4  | Support optional authoritative social/source URLs for GitHub, LinkedIn, Instagram, X/Twitter and YouTube.                                             |
| FR-5  | Support optional decision metadata for access cost, licence, psychology modality and implementation platform.                                         |
| FR-6  | Keep controlled vocabularies and CSV column ordering synchronised between `resources.ts`, `schema.json` and the validator.                            |
| FR-7  | Derive coarse `type` and URL-safe `slug` values from taxonomy/ID rather than storing duplicate CSV columns.                                           |
| FR-8  | Maintain curated collections in `collections.json`, referencing resources only by stable ID.                                                          |
| FR-9  | Validate required fields, ID/URL uniqueness, URL syntax, dates, controlled values, tag syntax, collection slugs and collection membership.            |
| FR-10 | Warn about suspicious duplicate names and placeholder locations without automatically rejecting intentional paper/tool pairs.                         |
| FR-11 | Generate the strict Awesome-compatible root README from canonical data.                                                                               |
| FR-12 | Generate `resources.json` for the site and public mirror, copy CSV/collections/roadmap/schema mirrors into `public/data`, and regenerate `llms.txt`.  |
| FR-13 | Generate a SQLite export with query indexes for common taxonomy and metadata fields.                                                                  |
| FR-14 | Render a static roadmap-first home page with staged clickable topics, explanatory guidance, local progress and the complete directory.                |
| FR-15 | Provide client-side search across names, descriptions, locations, taxonomy, type and decision metadata.                                               |
| FR-16 | Provide filters for category, type, country, access, licence, modality and platform.                                                                  |
| FR-17 | Mirror active search/filter state into shareable query parameters and restore it when a shared URL is opened.                                         |
| FR-18 | Render one static detail page per resource with metadata, primary/social links and related resources.                                                 |
| FR-19 | Render collection index and detail pages using canonical collection membership.                                                                       |
| FR-20 | Render a manually curated psychology news feed from `public/data/news.csv`.                                                                           |
| FR-21 | Generate a sitemap covering the home page, collection index/detail pages and resource detail pages.                                                   |
| FR-22 | Expose public machine-readable files under `/data/` and `/llms.txt` on the deployed site.                                                             |
| FR-23 | Provide resource-specific issue forms for submission, metadata correction and stale/dead resource reports.                                            |
| FR-24 | Run scheduled resource-health checks and upload machine-readable reports without editing data automatically.                                          |
| FR-25 | Support reproducible GitHub metadata enrichment for missing licence/platform fields while preserving manually curated values.                         |
| FR-26 | Fail CI when committed generated outputs are stale.                                                                                                   |
| FR-27 | Keep the README compliant with the pinned `awesome-lint` rules used by the project.                                                                   |
| FR-28 | Maintain the canonical roadmap in `roadmap.json` as stage/group ordering over stable resource IDs, with every catalogue resource mapped exactly once. |
| FR-29 | Persist roadmap topic status (`done`, `learning`, `skipped`) only in browser-local storage and expose progress without accounts or tracking.          |

## Non-functional requirements

| ID     | Requirement                                                                                                                                                               |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NFR-1  | Static-first: the public site must remain a Next.js static export with no API routes or server runtime dependency.                                                        |
| NFR-2  | Accuracy: descriptions and metadata must be factual, concise and supported by authoritative sources.                                                                      |
| NFR-3  | Stability: resource IDs and schema semantics must remain backwards-compatible within a major schema version.                                                              |
| NFR-4  | Reproducibility: running the documented export scripts on the same inputs must produce byte-identical committed outputs except for intentionally ignored local artifacts. |
| NFR-5  | Transparency: automation must report evidence and uncertainty; blocked URLs must not be treated as proof that a resource is dead.                                         |
| NFR-6  | Performance: search and filtering must run client-side over the generated in-memory dataset without network requests.                                                     |
| NFR-7  | Accessibility: interactive controls must have labels, keyboard access, visible state and usable empty states.                                                             |
| NFR-8  | Portability: the dataset must be consumable as UTF-8 CSV, JSON and SQLite without requiring the website.                                                                  |
| NFR-9  | Security: no credentials, tokens, private data or hidden tracking may be committed or embedded in the static product.                                                     |
| NFR-10 | Licensing: project data, documentation and generated exports are dedicated under CC0 1.0; upstream resources retain their own licences.                                   |
| NFR-11 | Dependency discipline: runtime and development dependencies are exact-pinned and updated through controlled dependency automation.                                        |
| NFR-12 | Maintainability: files should remain small and focused, with shared parsing/derivation logic in the data package rather than duplicated in UI code.                       |
| NFR-13 | Offline resilience: static assets may be cached by the service worker, but fresh network responses must win for HTML and data.                                            |
| NFR-14 | Internationalisation scope: the UI and dataset are currently English-only; resource names may retain their official spelling.                                             |

## Requirement priorities

| Priority | Meaning                                                                    |
| -------- | -------------------------------------------------------------------------- |
| P0       | Required for data correctness, stable identity and static deployment.      |
| P1       | Required for trustworthy maintenance and good user experience.             |
| P2       | Valuable downstream/product enhancement; must not weaken P0/P1 guarantees. |

Current P0 items are FR-1 through FR-13, FR-21, FR-22, FR-26, FR-28 and NFR-1
through NFR-10. Current P1 items are FR-14 through FR-20, FR-23 through FR-25,
FR-27, FR-29 and the accessibility/performance requirements. Future versioning,
release packaging and richer provenance are P2 unless promoted by maintainer
decision.
