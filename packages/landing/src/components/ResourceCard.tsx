import Link from 'next/link';
import type { FC } from 'react';
import {
  PiArrowSquareOut,
  PiGithubLogo,
  PiInstagramLogo,
  PiLinkedinLogo,
  PiXLogo,
  PiYoutubeLogo,
} from 'react-icons/pi';
import type { Resource } from '@awesome-psychology/data/resources';
import { resourcePath } from '@/lib/resources';

const TYPE_BADGE: Record<string, string> = {
  Software: 'badge-secondary',
  Paper: 'badge-primary',
  Book: 'badge-primary',
  Dataset: 'badge-accent',
  Repository: 'badge-accent',
  Company: 'badge-neutral',
  Institute: 'badge-neutral',
  Program: 'badge-outline',
  Course: 'badge-outline',
  Journal: 'badge-outline',
  Society: 'badge-outline',
  Organization: 'badge-outline',
  Foundation: 'badge-outline',
  Platform: 'badge-outline',
  Project: 'badge-outline',
  Community: 'badge-outline',
  Directory: 'badge-outline',
};

const SOCIAL_ICONS = [
  ['githubUrl', 'GitHub', PiGithubLogo],
  ['linkedinUrl', 'LinkedIn', PiLinkedinLogo],
  ['instagramUrl', 'Instagram', PiInstagramLogo],
  ['twitterUrl', 'X', PiXLogo],
  ['youtubeUrl', 'YouTube', PiYoutubeLogo],
] as const;

interface ResourceCardProps {
  resource: Resource;
}

const tagText = (value: string | undefined): string =>
  (value ?? '').split(';').filter(Boolean).join(' / ');

const ResourceCard: FC<ResourceCardProps> = ({ resource }) => {
  const socials = SOCIAL_ICONS.filter(([key]) => resource[key] !== '');
  const location = [resource.city, resource.country].filter(Boolean).join(', ');
  const metadata = [
    resource.access ? `access:${resource.access}` : '',
    resource.license ? `license:${resource.license}` : '',
    resource.platform ? `platform:${tagText(resource.platform)}` : '',
    resource.modality ? `modality:${tagText(resource.modality)}` : '',
  ].filter(Boolean);

  return (
    <article className="card border-base-300 bg-base-100 flex h-full flex-col border transition-shadow hover:shadow-md">
      <div className="card-body gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm leading-snug font-semibold">
            <Link
              href={resourcePath(resource)}
              className="hover:text-primary transition-colors">
              {resource.name}
            </Link>
          </h3>
          <span
            className={`badge badge-sm shrink-0 ${TYPE_BADGE[resource.type] ?? 'badge-ghost'}`}>
            {resource.type}
          </span>
        </div>
        <p className="text-base-content/60 line-clamp-3 text-sm leading-relaxed">
          {resource.description}
        </p>
        {metadata.length > 0 && (
          <p className="text-base-content/55 line-clamp-1 text-xs font-medium">
            {metadata.join(' · ')}
          </p>
        )}
        <p className="text-base-content/45 text-xs">
          {resource.category}
          {resource.subcategory !== '' && ` · ${resource.subcategory}`}
          {location !== '' && ` · ${location}`}
        </p>
        <div className="mt-auto flex items-center gap-1 pt-1">
          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${resource.name} website`}
            className="text-base-content/50 hover:text-primary btn btn-ghost btn-xs btn-square">
            <PiArrowSquareOut className="h-3.5 w-3.5" />
          </a>
          {socials.map(([key, label, Icon]) => (
            <a
              key={label}
              href={resource[key]}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${resource.name} on ${label}`}
              className="text-base-content/50 hover:text-primary btn btn-ghost btn-xs btn-square">
              <Icon className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
};

ResourceCard.displayName = 'ResourceCard';

export default ResourceCard;
