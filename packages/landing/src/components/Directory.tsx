'use client';

import { useEffect, useMemo, useState } from 'react';
import type { FC } from 'react';
import { PiCheck, PiLinkSimple, PiMagnifyingGlass, PiX } from 'react-icons/pi';
import type { Resource } from '@awesome-psychology/data/resources';
import ResourceCard from '@/components/ResourceCard';

interface DirectoryProps {
  items: Resource[];
  categories: string[];
  types: string[];
}

const ALL = 'All';

const slugify = (text: string): string =>
  text
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

const groupBySubcategory = (
  items: Resource[]
): { subcategory: string; items: Resource[] }[] => {
  const groups = new Map<string, Resource[]>();
  for (const item of items) {
    const key = item.subcategory || 'General';
    const group = groups.get(key) ?? [];
    group.push(item);
    groups.set(key, group);
  }
  return [...groups.entries()].map(([subcategory, group]) => ({
    subcategory,
    items: group,
  }));
};

interface FilterSelectProps {
  label: string;
  allLabel: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}

const FilterSelect: FC<FilterSelectProps> = ({
  label,
  allLabel,
  value,
  options,
  onChange,
}) => (
  <select
    value={value}
    onChange={(event) => onChange(event.target.value)}
    aria-label={label}
    className="select border-base-300 bg-base-100 w-full sm:w-auto">
    <option value={ALL}>{allLabel}</option>
    {options.map((option) => (
      <option key={option} value={option}>
        {option}
      </option>
    ))}
  </select>
);

const tagValues = (items: Resource[], field: 'modality' | 'platform') =>
  [
    ...new Set(
      items.flatMap((item) => (item[field] ?? '').split(';')).filter(Boolean)
    ),
  ].sort();

const exactValues = (
  items: Resource[],
  field: 'access' | 'license'
): string[] =>
  [...new Set(items.map((item) => item[field] ?? '').filter(Boolean))].sort();

const hasTag = (value: string, tag: string): boolean =>
  value.split(';').includes(tag);

const matches = (item: Resource, q: string): boolean =>
  q === '' ||
  [
    item.name,
    item.description,
    item.city,
    item.country,
    item.category,
    item.subcategory,
    item.type,
    item.access,
    item.license,
    item.modality,
    item.platform,
  ].some((field) => (field ?? '').toLowerCase().includes(q));

const Directory: FC<DirectoryProps> = ({ items, categories, types }) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(ALL);
  const [type, setType] = useState(ALL);
  const [country, setCountry] = useState(ALL);
  const [access, setAccess] = useState(ALL);
  const [license, setLicense] = useState(ALL);
  const [modality, setModality] = useState(ALL);
  const [platform, setPlatform] = useState(ALL);
  const [copied, setCopied] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate filters from the URL on mount (shareable links).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const timer = setTimeout(() => {
      setQuery(params.get('q') ?? '');
      setCategory(params.get('category') ?? ALL);
      setType(params.get('type') ?? ALL);
      setCountry(params.get('country') ?? ALL);
      setAccess(params.get('access') ?? ALL);
      setLicense(params.get('license') ?? ALL);
      setModality(params.get('modality') ?? ALL);
      setPlatform(params.get('platform') ?? ALL);
      setHydrated(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Mirror filter state into the URL without a navigation.
  useEffect(() => {
    if (!hydrated) return;
    const params = new URLSearchParams();
    if (query !== '') params.set('q', query);
    if (category !== ALL) params.set('category', category);
    if (type !== ALL) params.set('type', type);
    if (country !== ALL) params.set('country', country);
    if (access !== ALL) params.set('access', access);
    if (license !== ALL) params.set('license', license);
    if (modality !== ALL) params.set('modality', modality);
    if (platform !== ALL) params.set('platform', platform);
    const qs = params.toString();
    const base = `${window.location.pathname}${window.location.hash}`;
    window.history.replaceState(
      null,
      '',
      qs === ''
        ? base
        : `${window.location.pathname}?${qs}${window.location.hash}`
    );
  }, [
    hydrated,
    query,
    category,
    type,
    country,
    access,
    license,
    modality,
    platform,
  ]);

  const countries = useMemo(
    () =>
      [...new Set(items.map((item) => item.country).filter(Boolean))].sort(),
    [items]
  );
  const accessValues = useMemo(() => exactValues(items, 'access'), [items]);
  const licenseValues = useMemo(() => exactValues(items, 'license'), [items]);
  const modalityValues = useMemo(() => tagValues(items, 'modality'), [items]);
  const platformValues = useMemo(() => tagValues(items, 'platform'), [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (item) =>
        (category === ALL || item.category === category) &&
        (type === ALL || item.type === type) &&
        (country === ALL || item.country === country) &&
        (access === ALL || item.access === access) &&
        (license === ALL || item.license === license) &&
        (modality === ALL || hasTag(item.modality ?? '', modality)) &&
        (platform === ALL || hasTag(item.platform ?? '', platform)) &&
        matches(item, q)
    );
  }, [
    items,
    query,
    category,
    type,
    country,
    access,
    license,
    modality,
    platform,
  ]);

  const sections = useMemo(
    () =>
      categories
        .map((cat) => ({
          category: cat,
          groups: groupBySubcategory(
            filtered.filter((item) => item.category === cat)
          ),
        }))
        .filter((section) => section.groups.length > 0),
    [categories, filtered]
  );

  const hasFilters =
    query !== '' ||
    category !== ALL ||
    type !== ALL ||
    country !== ALL ||
    access !== ALL ||
    license !== ALL ||
    modality !== ALL ||
    platform !== ALL;

  const clearFilters = () => {
    setQuery('');
    setCategory(ALL);
    setType(ALL);
    setCountry(ALL);
    setAccess(ALL);
    setLicense(ALL);
    setModality(ALL);
    setPlatform(ALL);
  };

  return (
    <div>
      <div className="mb-8 flex flex-col gap-3">
        <div className="flex w-full flex-col gap-2 sm:flex-row">
          <label className="input border-base-300 bg-base-100 flex flex-1 items-center gap-2 border">
            <PiMagnifyingGlass className="text-base-content/40 h-4 w-4" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search notes, scales and games…"
              aria-label="Search resources"
              className="grow"
            />
          </label>
          <div className="flex flex-wrap gap-2">
            <FilterSelect
              label="Filter by resource type"
              allLabel="All types"
              value={type}
              options={types}
              onChange={setType}
            />
            {countries.length > 0 && (
              <FilterSelect
                label="Filter by country"
                allLabel="All countries"
                value={country}
                options={countries}
                onChange={setCountry}
              />
            )}
            <FilterSelect
              label="Filter by access"
              allLabel="All access"
              value={access}
              options={accessValues}
              onChange={setAccess}
            />
            <FilterSelect
              label="Filter by license"
              allLabel="All licenses"
              value={license}
              options={licenseValues}
              onChange={setLicense}
            />
            <FilterSelect
              label="Filter by modality"
              allLabel="All modalities"
              value={modality}
              options={modalityValues}
              onChange={setModality}
            />
            <FilterSelect
              label="Filter by platform"
              allLabel="All platforms"
              value={platform}
              options={platformValues}
              onChange={setPlatform}
            />
          </div>
        </div>
        <div
          className="flex flex-wrap gap-1.5"
          role="group"
          aria-label="Filter by category">
          {[ALL, ...categories].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={`btn btn-sm ${category === cat ? 'btn-primary' : 'btn-ghost'}`}>
              {cat}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <p className="text-base-content/50 text-sm" aria-live="polite">
            {filtered.length} of {items.length} resources
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="btn btn-ghost btn-xs gap-1">
              <PiX className="h-3.5 w-3.5" />
              Clear filters
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              void navigator.clipboard.writeText(window.location.href);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
            className="btn btn-ghost btn-xs gap-1"
            aria-label="Copy shareable link">
            {copied ? (
              <PiCheck className="h-3.5 w-3.5" />
            ) : (
              <PiLinkSimple className="h-3.5 w-3.5" />
            )}
            {copied ? 'Copied' : 'Share'}
          </button>
        </div>
      </div>

      {sections.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-base-content/70 text-lg font-medium">
            No resources match
          </p>
          <p className="text-base-content/50 mt-1 text-sm">
            Try a different search term or clear the filters.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="btn btn-ghost btn-sm mt-4">
            Clear all filters
          </button>
        </div>
      ) : (
        sections.map((section) => (
          <section key={section.category} className="mb-12">
            <h2
              id={slugify(section.category)}
              className="border-base-300 text-base-content border-b pb-2 text-xl font-bold">
              {section.category}{' '}
              <span className="text-base-content/40 font-normal">
                (
                {section.groups.reduce(
                  (total, group) => total + group.items.length,
                  0
                )}
                )
              </span>
            </h2>
            {section.groups.map((group) => (
              <div key={group.subcategory} className="mt-5">
                <h3 className="text-base-content/70 text-sm font-semibold">
                  {group.subcategory}
                </h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((item) => (
                    <ResourceCard key={item.slug} resource={item} />
                  ))}
                </div>
              </div>
            ))}
          </section>
        ))
      )}
    </div>
  );
};

Directory.displayName = 'Directory';

export default Directory;
