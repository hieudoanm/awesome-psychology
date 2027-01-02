import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { SlidingPuzzle } from '../index';

const mockUseSlidingPuzzle = vi.hoisted(() => vi.fn());

vi.mock('../useSlidingPuzzle', () => ({
  useSlidingPuzzle: mockUseSlidingPuzzle,
}));

const state = (overrides: Record<string, unknown> = {}) => ({
  imageUrl: 'blob:image',
  tileImages: Array.from({ length: 9 }, (_, i) => `tile-${i}`),
  tiles: [1, 2, 3, 4, 0, 6, 7, 8, 5],
  gridSize: 3,
  movesCount: 2,
  solved: false,
  autoSolving: false,
  dragging: false,
  error: null,
  handleFile: vi.fn(),
  handleClick: vi.fn(),
  startAutoSolve: vi.fn(),
  handleGridSizeChange: vi.fn(),
  handleNewGame: vi.fn(),
  handleChangeImage: vi.fn(),
  ...overrides,
});

describe('SlidingPuzzle branch states', () => {
  beforeEach(() => mockUseSlidingPuzzle.mockReset());

  it('shows drag and error states while waiting for an image', () => {
    mockUseSlidingPuzzle.mockReturnValue(
      state({ imageUrl: null, dragging: true, error: 'Failed' })
    );
    render(<SlidingPuzzle />);
    expect(screen.getByText('Failed')).toBeInTheDocument();
  });

  it('renders loaded empty and non-empty tiles and wires board controls', () => {
    const current = state();
    mockUseSlidingPuzzle.mockReturnValue(current);
    render(<SlidingPuzzle />);

    expect(screen.getByText('Moves:')).toBeInTheDocument();
    fireEvent.click(document.querySelector('#tile-0')!);
    expect(current.handleClick).toHaveBeenCalledWith(0);

    fireEvent.change(screen.getByRole('slider'), { target: { value: '4' } });
    expect(current.handleGridSizeChange).toHaveBeenCalledWith(4);

    fireEvent.click(screen.getByRole('button', { name: 'Auto Solve' }));
    fireEvent.click(screen.getByRole('button', { name: 'New Game' }));
    fireEvent.click(screen.getByRole('button', { name: 'Change Image' }));
    expect(current.startAutoSolve).toHaveBeenCalled();
    expect(current.handleNewGame).toHaveBeenCalled();
    expect(current.handleChangeImage).toHaveBeenCalled();
  });

  it('renders solved and auto-solving states', () => {
    mockUseSlidingPuzzle.mockReturnValue(
      state({ solved: true, autoSolving: true, movesCount: 7 })
    );
    render(<SlidingPuzzle />);

    expect(screen.getByText('Solved in 7 moves!')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Stop' })).toBeInTheDocument();
    expect(screen.getByRole('slider')).toBeDisabled();
    expect(screen.getByRole('button', { name: 'New Game' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Change Image' })).toBeDisabled();
  });
});
