import { render, screen } from '@testing-library/react';

import PerceptionPage from '@/app/games/(health)/psychology/(theory)/cognitive/perception/page';

describe('PerceptionPage', () => {
  it('renders the note title', () => {
    render(<PerceptionPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Perception' })
    ).toBeInTheDocument();
  });

  it('renders the first section', () => {
    render(<PerceptionPage />);

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Perception is inference, not copying',
      })
    ).toBeInTheDocument();
  });

  it('covers illusions', () => {
    render(<PerceptionPage />);

    expect(
      screen.getByRole('heading', { level: 2, name: 'Illusions worth knowing' })
    ).toBeInTheDocument();
  });

  it('links back to the cognitive hub', () => {
    render(<PerceptionPage />);

    expect(
      screen.getByRole('link', { name: '← Back to Cognitive Psychology' })
    ).toHaveAttribute('href', '/games/psychology/cognitive');
  });

  it('omits cross-subject visual acuity links outside this standalone site', () => {
    render(<PerceptionPage />);

    expect(screen.queryByRole('link', { name: /Snellen Chart/ })).toBeNull();
    expect(screen.queryByRole('link', { name: /LogMAR Chart/ })).toBeNull();
  });
});
