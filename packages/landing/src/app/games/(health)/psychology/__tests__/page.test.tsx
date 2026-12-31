import { render, screen } from '@testing-library/react';

import PsychologyPage from '@/app/games/(health)/psychology/page';

describe('PsychologyPage', () => {
  it('renders a hub with a link to each theory page', () => {
    render(<PsychologyPage />);
    expect(
      screen.getByRole('heading', { name: 'Psychology' })
    ).toBeInTheDocument();
    expect(screen.getByTestId('psychology-biology')).toHaveAttribute(
      'href',
      '/games/psychology/biology'
    );
    expect(screen.getByTestId('psychology-cognitive')).toHaveAttribute(
      'href',
      '/games/psychology/cognitive'
    );
    expect(screen.getByTestId('psychology-developmental')).toHaveAttribute(
      'href',
      '/games/psychology/developmental'
    );
    expect(screen.getByTestId('psychology-social')).toHaveAttribute(
      'href',
      '/games/psychology/social'
    );
  });

  it('links to each practice page', () => {
    render(<PsychologyPage />);
    expect(screen.getByTestId('psychology-mindfulness')).toHaveAttribute(
      'href',
      '/games/psychology/mindfulness'
    );
    expect(screen.getByTestId('psychology-journaling')).toHaveAttribute(
      'href',
      '/games/psychology/journaling'
    );
    expect(screen.getByTestId('psychology-counselling')).toHaveAttribute(
      'href',
      '/games/psychology/counselling'
    );
  });

  it('links to the clinical topics and the remaining scales', () => {
    render(<PsychologyPage />);
    expect(screen.getByTestId('psychology-depression')).toHaveAttribute(
      'href',
      '/games/psychology/depression'
    );
    expect(screen.getByTestId('psychology-anxiety')).toHaveAttribute(
      'href',
      '/games/psychology/anxiety'
    );
    expect(screen.getByTestId('psychology-swls')).toHaveAttribute(
      'href',
      '/games/psychology/satisfaction-with-life'
    );
  });
});
