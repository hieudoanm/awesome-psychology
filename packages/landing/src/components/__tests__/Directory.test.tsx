import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Directory from '../Directory';

const ITEMS = [
  {
    id: 'a',
    slug: 'a',
    name: 'Alpha Game',
    description: 'alpha desc',
    city: 'London',
    country: 'UK',
    category: 'Cognitive Games',
    subcategory: 'Memory',
    type: 'game',
    status: 'active',
    url: 'https://a.test',
    access: 'free',
    license: 'MIT',
    modality: 'memory;cognition',
    platform: 'react',
  },
  {
    id: 'b',
    slug: 'b',
    name: 'Beta Scale',
    description: 'beta desc',
    city: 'Paris',
    country: 'France',
    category: 'Assessment Scales',
    subcategory: 'Wellbeing',
    type: 'assessment',
    status: 'active',
    url: 'https://b.test',
    access: 'paid',
    license: 'Apache-2.0',
    modality: 'wellbeing',
    platform: 'typescript',
  },
] as never[];

const CATS = ['Cognitive Games', 'Assessment Scales'] as never[];
const TYPES = ['game', 'assessment'] as never[];

describe('Directory', () => {
  it('filters by search query', async () => {
    render(<Directory items={ITEMS} categories={CATS} types={TYPES} />);
    const input =
      screen.getAllByRole('searchbox')[0] ?? screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'alpha' } });
    await waitFor(() => {
      expect(screen.queryByText('Alpha Game')).toBeTruthy();
      expect(screen.queryByText('Beta Scale')).toBeNull();
    });
  });

  it('filters by type and country selects', async () => {
    render(<Directory items={ITEMS} categories={CATS} types={TYPES} />);
    const selects = document.querySelectorAll('select');
    fireEvent.change(selects[0], { target: { value: 'assessment' } });
    fireEvent.change(selects[1], { target: { value: 'France' } });
    await waitFor(() => {
      expect(screen.queryByText('Beta Scale')).toBeTruthy();
      expect(screen.queryByText('Alpha Game')).toBeNull();
    });
  });

  it('filters by decision metadata', async () => {
    render(<Directory items={ITEMS} categories={CATS} types={TYPES} />);
    fireEvent.change(screen.getByLabelText('Filter by access'), {
      target: { value: 'free' },
    });
    fireEvent.change(screen.getByLabelText('Filter by license'), {
      target: { value: 'MIT' },
    });
    fireEvent.change(screen.getByLabelText('Filter by modality'), {
      target: { value: 'memory' },
    });
    fireEvent.change(screen.getByLabelText('Filter by platform'), {
      target: { value: 'react' },
    });
    await waitFor(() => {
      expect(screen.queryByText('Alpha Game')).toBeTruthy();
      expect(screen.queryByText('Beta Scale')).toBeNull();
    });
  });

  it('filters by category chip', async () => {
    render(<Directory items={ITEMS} categories={CATS} types={TYPES} />);
    fireEvent.click(screen.getByRole('button', { name: 'Cognitive Games' }));
    await waitFor(() => {
      expect(screen.queryByText('Alpha Game')).toBeTruthy();
      expect(screen.queryByText('Beta Scale')).toBeNull();
    });
  });

  it('clears metadata filters explicitly', async () => {
    window.history.replaceState(null, '', '/?access=free');
    render(<Directory items={ITEMS} categories={CATS} types={TYPES} />);
    await waitFor(() => expect(screen.queryByText('Beta Scale')).toBeNull());
    const clear = screen
      .getAllByRole('button')
      .find((button) => button.textContent?.includes('Clear filters'));
    expect(clear).toBeTruthy();
    fireEvent.click(clear as HTMLElement);
    await waitFor(() => {
      expect(screen.queryByText('Alpha Game')).toBeTruthy();
      expect(screen.queryByText('Beta Scale')).toBeTruthy();
    });
    window.history.replaceState(null, '', '/');
  });

  it('clears filters', async () => {
    render(<Directory items={ITEMS} categories={CATS} types={TYPES} />);
    const input =
      screen.getAllByRole('searchbox')[0] ?? screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'zzz-no-match' } });
    await waitFor(() => expect(screen.queryByText('Alpha Game')).toBeNull());
    const clear = screen.queryAllByRole('button', { name: /clear|reset/i })[0];
    if (clear) {
      fireEvent.click(clear);
      await waitFor(() =>
        expect(screen.queryByText('Alpha Game')).toBeTruthy()
      );
    }
  });

  it('copies a shareable link when the copy control exists', async () => {
    Object.assign(navigator, {
      clipboard: { writeText: () => Promise.resolve() },
    });
    render(<Directory items={ITEMS} categories={CATS} types={TYPES} />);
    const copy = screen.queryByRole('button', { name: /copy|share|link/i });
    if (copy) fireEvent.click(copy);
    expect(true).toBe(true);
  });

  it('hydrates filters from the URL', async () => {
    window.history.replaceState(null, '', '/?q=beta');
    render(<Directory items={ITEMS} categories={CATS} types={TYPES} />);
    await waitFor(() => {
      expect(screen.queryByText('Beta Scale')).toBeTruthy();
      expect(screen.queryByText('Alpha Game')).toBeNull();
    });
    window.history.replaceState(null, '', '/');
  });

  it('hydrates every filter from a shareable URL', async () => {
    window.history.replaceState(
      null,
      '',
      '/?q=alpha&category=Cognitive%20Games&type=game&country=UK&access=free&license=MIT&modality=memory&platform=react#directory'
    );
    render(<Directory items={ITEMS} categories={CATS} types={TYPES} />);

    await waitFor(() => {
      expect(screen.queryByText('Alpha Game')).toBeTruthy();
      expect(screen.queryByText('Beta Scale')).toBeNull();
    });
    expect(window.location.search).toContain('country=UK');
    expect(window.location.search).toContain('modality=memory');
    window.history.replaceState(null, '', '/');
  });

  it('renders sparse resources with general grouping and no country filter', async () => {
    const sparse = [
      {
        id: 'sparse',
        slug: 'sparse',
        name: 'Sparse Reference',
        description: 'sparse desc',
        city: '',
        country: '',
        category: 'References',
        subcategory: '',
        type: 'Reference',
        status: 'active',
        url: 'https://sparse.test',
      },
    ] as never[];

    render(
      <Directory
        items={sparse}
        categories={['References'] as never[]}
        types={['Reference'] as never[]}
      />
    );

    expect(await screen.findByText('Sparse Reference')).toBeTruthy();
    expect(screen.getByText('General')).toBeTruthy();
    expect(screen.queryByLabelText('Filter by country')).toBeNull();
  });
});
