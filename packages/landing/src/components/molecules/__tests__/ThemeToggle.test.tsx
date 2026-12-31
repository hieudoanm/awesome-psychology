import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import ThemeToggle, {
  DARK_THEME,
  LIGHT_THEME,
  THEME_STORAGE_KEY,
} from '../ThemeToggle';

describe('ThemeToggle', () => {
  beforeEach(() => {
    document.documentElement.removeAttribute('data-theme');
    localStorage.clear();
  });

  it('toggles from light to dark and persists the choice', () => {
    document.documentElement.setAttribute('data-theme', DARK_THEME);
    render(<ThemeToggle />);
    fireEvent.click(screen.getByRole('button', { name: /toggle dark mode/i }));
    expect(document.documentElement.getAttribute('data-theme')).toBe(
      LIGHT_THEME
    );
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe(LIGHT_THEME);
  });

  it('toggles back to dark when not currently dark', () => {
    document.documentElement.setAttribute('data-theme', LIGHT_THEME);
    render(<ThemeToggle />);
    fireEvent.click(screen.getByRole('button', { name: /toggle dark mode/i }));
    expect(document.documentElement.getAttribute('data-theme')).toBe(
      DARK_THEME
    );
  });

  it('applies the default className and accepts a custom one', () => {
    const { container } = render(<ThemeToggle />);
    expect(container.querySelector('button')?.className).toContain('btn-ghost');
    const { container: custom } = render(<ThemeToggle className="x" />);
    expect(custom.querySelector('button')?.className).toBe('x');
  });

  it('survives localStorage failures', () => {
    const spy = vi
      .spyOn(Storage.prototype, 'setItem')
      .mockImplementation(() => {
        throw new Error('denied');
      });
    render(<ThemeToggle />);
    expect(() =>
      fireEvent.click(screen.getByRole('button', { name: /toggle dark mode/i }))
    ).not.toThrow();
    spy.mockRestore();
  });
});
