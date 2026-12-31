## Summary

<!-- What resource, collection, metadata or site change does this PR make, and why? -->

## Resource intake

<!-- Complete for directory data changes. Remove this section only for pull requests that do not touch resources or collections. -->

- Resource IDs added:
- Resource IDs updated:
- Resource IDs removed or archived:
- Collections changed:

## Verification

<!-- List authoritative source URLs and the date checked. Do not infer metadata from marketing copy. -->

- Primary source(s) checked:
- Evidence for access/license/modality/platform metadata:
- Date checked (YYYY-MM-DD):

## Checklist

- [ ] I checked `packages/data/resources.csv` for duplicate IDs, URLs and
      existing entries
- [ ] Each URL is the most authoritative public source available
- [ ] New IDs are stable lowercase-hyphen IDs and will not be renamed later
- [ ] Existing category/subcategory values were reused where they fit
- [ ] Decision metadata is evidence-based; unknown values are left blank
- [ ] `pnpm --filter @awesome-psychology/data validate` passes
- [ ] `export:json`, `export:sqlite` and `export:readme` were regenerated after
      data changes
- [ ] `pnpm typecheck`, `pnpm lint` and `pnpm test` pass
- [ ] No secrets or credentials committed
