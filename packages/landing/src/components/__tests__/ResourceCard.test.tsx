import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Resource } from '@awesome-psychology/data/resources';
import ResourceCard from '../ResourceCard';

const resource = (overrides: Partial<Resource>): Resource =>
  ({
    name: 'Minimal Resource',
    id: 'minimal-resource',
    slug: 'minimal-resource',
    description: 'A minimal fixture',
    city: '',
    country: '',
    category: 'References',
    subcategory: '',
    status: 'active',
    lastVerified: '',
    type: 'Reference',
    url: 'https://example.com',
    githubUrl: '',
    linkedinUrl: '',
    instagramUrl: '',
    twitterUrl: '',
    youtubeUrl: '',
    access: '',
    license: '',
    modality: '',
    platform: '',
    ...overrides,
  }) as Resource;

describe('ResourceCard', () => {
  it('renders a minimal resource without optional metadata', () => {
    render(
      <ResourceCard
        resource={resource({ modality: undefined, platform: undefined })}
      />
    );
    expect(screen.getByText('Minimal Resource')).toBeInTheDocument();
    expect(screen.queryByText(/access:/)).not.toBeInTheDocument();
  });

  it('renders metadata and social links when present', () => {
    render(
      <ResourceCard
        resource={resource({
          city: 'Houston',
          country: 'USA',
          subcategory: 'Terminology',
          access: 'free',
          license: 'CC-BY-4.0',
          modality: 'memory;cognition',
          platform: 'web;pdf',
          githubUrl: 'https://github.com/example',
          youtubeUrl: 'https://youtube.com/example',
        })}
      />
    );
    expect(screen.getByText(/access:free/)).toBeInTheDocument();
    expect(
      screen.getByLabelText('Minimal Resource on GitHub')
    ).toBeInTheDocument();
    expect(
      screen.getByLabelText('Minimal Resource on YouTube')
    ).toBeInTheDocument();
  });
});
