# 07 — UI/UX Design

Information architecture, interaction patterns and visual design rules for the
static website.

## Design goal

The site should feel like a trustworthy research directory: dense enough to scan
hundreds of resources, but structured enough to support deliberate filtering. It
is not a marketing landing page and should not use persuasive or promotional
copy.

## Information architecture

### Global chrome

The shared navigation contains the project identity, links to Collections and
News, the GitHub repository and a theme toggle. The footer identifies the
project as a structured psychology database and states the CC0 licence.

### Home

The home page is the primary directory interface, not a separate brochure. Its
order is:

1. hero statement and search;
2. catalogue counts;
3. category cards;
4. featured collections;
5. featured resources;
6. full searchable/filterable directory.

This order supports both exploratory browsing and direct search without hiding
the catalogue behind marketing sections.

### Resource pages

Resource pages prioritise action and verification context:

1. breadcrumb back to the filtered category;
2. type/taxonomy badges;
3. name and factual description;
4. primary external action and social links;
5. structured metadata rows;
6. related resources.

### Collections

Collections are editorial navigation paths. Index cards summarise theme and
count; detail pages explain the grouping before listing resources. They should
complement, not duplicate, category navigation.

### News

News is a separate secondary route. It is a simple HN-style chronological feed
with incremental client-side pagination. It should not compete with the
directory on the home page.

## Interaction design

### Search

The hero search submits to `/?q=<query>`. In the directory, search is instant
and client-side. Search matches multiple factual fields rather than only names
because users often remember a method, location or platform rather than an exact
title.

### Filtering

Category chips support broad scanning, while select controls handle
high-cardinality facets. Filter combinations are conjunctive: a resource must
satisfy every active facet and the text query.

Filter controls use visible “All …” default labels. The result count is exposed
with `aria-live="polite"`, and the empty state explains how to recover by
clearing filters.

### Shareable state

Filter state belongs in the URL because shortlists are a core output of the
product. State is written with `replaceState` rather than push navigation so
adjusting controls does not create browser-history noise. The Share button
copies the exact current URL.

### Resource metadata display

Metadata is shown only when populated. Empty fields do not render as “unknown”
chips because that would visually amplify non-information. On cards, metadata
should remain compact; detail pages can use labelled rows.

### External links

Primary resource and social links open externally with `target="_blank"` and
`rel="noopener noreferrer"`. The UI must make clear when a user is leaving the
directory.

## Visual design

### Typography and layout

The site uses Inter and a restrained maximum-width reading layout. Cards use
compact type, consistent line clamping and enough whitespace to scan dense
collections without visual noise.

### Themes

Two daisyUI themes exist:

- `awesome-psychology-light` — default;
- `awesome-psychology-dark` — dark alternative.

The selected theme is stored under `awesome-psychology-theme`. The
initialisation script sets `data-theme` before hydration to reduce theme
flashing. Current implementation defaults to light when no stored value exists.

### Color and shape

The themes use neutral monochrome surfaces with violet secondary accents, flat
depth, rounded pill buttons and restrained card borders. Visual emphasis should
communicate state and taxonomy, not excitement or ranking.

### Icons

Phosphor icons are used for categories, social links, search, sharing and
navigation affordances. Icons support labels; they are not the sole carrier of
meaning.

## Accessibility requirements

- Inputs and selects have accessible labels.
- Buttons use native button semantics and visible pressed/active state where
  applicable.
- Filter chips expose `aria-pressed`.
- Result counts use a polite live region.
- Keyboard users can reach search, filters, cards, external actions and
  clear/share controls in a logical order.
- Focus states must remain visible in both themes.
- Color is not the only indicator of meaning; text labels accompany badges and
  metadata.
- Empty, error, loading and not-found states provide recovery paths.
- Motion should be restrained and respect the platform’s reduced-motion behavior
  where implemented by the underlying animation primitives.

## Responsive behavior

- Search and filters stack on narrow screens.
- Card grids move from one column to two and then three/four columns as width
  allows.
- Resource detail rows stack label/value pairs on narrow screens.
- Navigation remains usable without relying on hover.

## Content design rules

Descriptions and interface copy must be:

- factual and concise;
- free of exclamation marks, superlatives and marketing claims;
- consistent in terminology (`license` in UI copy where currently implemented,
  even though upstream spelling may vary);
- explicit about uncertainty rather than filling gaps with guesses.

## Service-worker experience

The service worker is a resilience enhancement, not an offline-first application
shell. Immutable build assets are cache-first; HTML and data are network-first.
Users should receive fresh content whenever the network is available and cached
content only as a fallback.

## Design non-goals

- personalized recommendations;
- ranking, voting or popularity badges;
- infinite scroll for the primary directory;
- dark-pattern newsletter/account prompts;
- decorative animations that impede scanning;
- dashboards that imply authoritative quality scoring without evidence.
