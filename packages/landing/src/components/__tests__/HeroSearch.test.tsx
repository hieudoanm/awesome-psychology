import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import HeroSearch from '../HeroSearch';

const push = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push, replace: vi.fn(), prefetch: vi.fn() }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
  useParams: () => ({}),
}));

describe('HeroSearch', () => {
  it('pushes a query param on submit', () => {
    render(<HeroSearch />);
    const input = screen.getByRole('searchbox');
    fireEvent.change(input, { target: { value: 'cortex' } });
    fireEvent.submit(input.closest('form')!);
    expect(push).toHaveBeenCalledWith('/?q=cortex#directory');
  });

  it('pushes bare home for empty queries', () => {
    render(<HeroSearch />);
    const input = screen.getByRole('searchbox');
    fireEvent.change(input, { target: { value: '   ' } });
    fireEvent.submit(input.closest('form')!);
    expect(push).toHaveBeenCalledWith('/#directory');
  });
});
