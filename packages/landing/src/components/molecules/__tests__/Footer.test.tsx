import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Footer from '../Footer';

describe('Footer', () => {
  it('renders the name, tagline, and GitHub links', () => {
    render(
      <Footer name="X" tagline="tag" githubUrl="https://github.com/a/b" />
    );
    expect(screen.getByText(/X/).textContent).toContain('X');
    expect(screen.getByText('tag')).toBeTruthy();
    const gh = screen.getByRole('link', { name: /github/i });
    expect(gh.getAttribute('href')).toBe('https://github.com/a/b');
    const readme = screen.getByRole('link', { name: /readme/i });
    expect(readme.getAttribute('href')).toBe('https://github.com/a/b#readme');
  });
});
