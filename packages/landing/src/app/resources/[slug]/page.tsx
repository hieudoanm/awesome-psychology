import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { FC } from 'react';
import {
  PiArrowLeft,
  PiArrowSquareOut,
  PiGithubLogo,
  PiInstagramLogo,
  PiLinkedinLogo,
  PiXLogo,
  PiYoutubeLogo,
} from 'react-icons/pi';
import ResourceCard from '@/components/ResourceCard';
import {
  getRelatedResources,
  getResourceBySlug,
  getResources,
} from '@/lib/resources';

export const dynamicParams = false;

export function generateStaticParams() {
  return getResources().map((resource) => ({ slug: resource.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResourceBySlug(slug);
  if (!resource) return {};
  return {
    title: resource.name,
    description: resource.description,
    alternates: {
      canonical: `/resources/${resource.slug}`,
    },
  };
}

const SOCIAL_LABELS = [
  ['githubUrl', 'GitHub', PiGithubLogo],
  ['linkedinUrl', 'LinkedIn', PiLinkedinLogo],
  ['instagramUrl', 'Instagram', PiInstagramLogo],
  ['twitterUrl', 'X', PiXLogo],
  ['youtubeUrl', 'YouTube', PiYoutubeLogo],
] as const;

const tagText = (value: string): string => value.split(';').join(' / ');

const DetailRow: FC<{ label: string; children: React.ReactNode }> = ({
  label,
  children,
}) => (
  <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-4">
    <dt className="text-base-content/50 w-32 shrink-0 text-sm font-medium">
      {label}
    </dt>
    <dd className="text-sm">{children}</dd>
  </div>
);

const ResourcePage: FC<{ params: Promise<{ slug: string }> }> = async ({
  params,
}) => {
  const { slug } = await params;
  const resource = getResourceBySlug(slug);
  if (!resource) notFound();

  const related = getRelatedResources(resource);
  const socials = SOCIAL_LABELS.filter(([key]) => resource[key] !== '');
  const location = [resource.city, resource.country].filter(Boolean).join(', ');

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10">
      <nav aria-label="Breadcrumb" className="mb-6">
        <Link
          href={`/?category=${encodeURIComponent(resource.category)}`}
          className="text-base-content/50 hover:text-primary inline-flex items-center gap-1.5 text-sm transition-colors">
          <PiArrowLeft className="h-3.5 w-3.5" />
          {resource.category}
        </Link>
      </nav>

      <header className="mb-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="badge badge-secondary badge-sm">
            {resource.type}
          </span>
          <span className="badge badge-ghost badge-sm">
            {resource.category}
            {resource.subcategory !== '' && ` · ${resource.subcategory}`}
          </span>
        </div>
        <h1 className="text-base-content mt-3 text-3xl font-bold tracking-tight">
          {resource.name}
        </h1>
        <p className="text-base-content/65 mt-3 text-lg leading-relaxed">
          {resource.description}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm gap-1.5">
            Visit website <PiArrowSquareOut className="h-3.5 w-3.5" />
          </a>
          {socials.map(([key, label, Icon]) => (
            <a
              key={label}
              href={resource[key]}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${resource.name} on ${label}`}
              className="btn btn-outline btn-sm btn-square">
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </header>

      <dl className="border-base-300 space-y-3 border-t pt-6">
        <DetailRow label="Category">
          {resource.category}
          {resource.subcategory !== '' && ` — ${resource.subcategory}`}
        </DetailRow>
        {location !== '' && <DetailRow label="Location">{location}</DetailRow>}
        {resource.access !== '' && (
          <DetailRow label="Access">
            <span className="capitalize">{resource.access}</span>
          </DetailRow>
        )}
        {resource.license !== '' && (
          <DetailRow label="License">{resource.license}</DetailRow>
        )}
        {resource.modality !== '' && (
          <DetailRow label="Modality">{tagText(resource.modality)}</DetailRow>
        )}
        {resource.platform !== '' && (
          <DetailRow label="Language / platform">
            {tagText(resource.platform)}
          </DetailRow>
        )}
        {resource.githubUrl !== '' && (
          <DetailRow label="Source code">
            <a
              href={resource.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary inline-flex items-center gap-1 hover:underline">
              <PiGithubLogo className="h-4 w-4" />
              GitHub repository
            </a>
          </DetailRow>
        )}
      </dl>

      {related.length > 0 && (
        <section className="mt-12" aria-labelledby="related-heading">
          <h2
            id="related-heading"
            className="text-base-content mb-4 text-lg font-bold">
            Related resources
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {related.map((item) => (
              <ResourceCard key={item.slug} resource={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
};

ResourcePage.displayName = 'ResourcePage';

export default ResourcePage;
