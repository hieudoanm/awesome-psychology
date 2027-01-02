import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Reveal from '../Reveal';

describe('Reveal', () => {
  it('renders in-view mode with default animation values', () => {
    render(<Reveal>Default reveal</Reveal>);
    expect(screen.getByText('Default reveal')).toBeInTheDocument();
  });

  it('renders animate mode with explicit animation values', () => {
    render(
      <Reveal mode="animate" delay={0.1} duration={0.2} y={4} className="x">
        Animated reveal
      </Reveal>
    );
    expect(screen.getByText('Animated reveal')).toBeInTheDocument();
  });
});
