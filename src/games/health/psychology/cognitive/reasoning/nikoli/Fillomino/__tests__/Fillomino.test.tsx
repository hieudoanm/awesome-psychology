vi.mock('../useFillomino', () => ({
  useFillomino: vi.fn(),
}));

import { render, screen } from '@testing-library/react';
import { useFillomino } from '../useFillomino';
import { Fillomino } from '..';
import { vi } from 'vitest';

const mockedHook = vi.mocked(useFillomino, true);

const baseReturn = {
  puzzle: [
    [2, null, null, null, null, 3],
    [null, 2, null, 4, null, null],
    [5, null, null, null, null, null],
    [null, 5, null, null, 6, null],
    [null, null, 2, null, null, 6],
    [1, null, null, 3, null, null],
  ],
  grid: [
    [2, 1, 1, 1, 1, 3],
    [2, 2, 1, 4, 4, 3],
    [5, 5, 5, 4, 4, 3],
    [5, 5, 5, 6, 6, 6],
    [1, 1, 2, 6, 6, 6],
    [1, 1, 2, 3, 3, 3],
  ],
  selected: null,
  won: false,
  size: 6,
  autoSolving: false,
  emptyCount: 18,
  handleCellClick: vi.fn(),
  setCell: vi.fn(),
  undo: vi.fn(),
  autoSolve: vi.fn(),
  newGame: vi.fn(),
};

beforeEach(() => {
  vi.clearAllMocks();
  mockedHook.mockReturnValue({ ...baseReturn });
});

describe('Fillomino', () => {
  it('renders number buttons 1-6', () => {
    render(<Fillomino />);
    for (let i = 1; i <= 6; i++) {
      expect(screen.getAllByText(String(i)).length).toBeGreaterThanOrEqual(1);
    }
  });

  it('renders clear button', () => {
    render(<Fillomino />);
    const clearBtns = screen.getAllByText('✕');
    expect(clearBtns.length).toBeGreaterThanOrEqual(1);
  });

  it('renders Undo, Auto Solve, New Game buttons', () => {
    render(<Fillomino />);
    expect(screen.getByText('Undo')).toBeInTheDocument();
    expect(screen.getByText('Auto Solve')).toBeInTheDocument();
    expect(screen.getByText('New Game')).toBeInTheDocument();
  });

  it('does not show won message initially', () => {
    render(<Fillomino />);
    expect(screen.queryByText('Puzzle solved!')).not.toBeInTheDocument();
  });

  it('shows won message when puzzle is solved', () => {
    mockedHook.mockReturnValue({ ...baseReturn, won: true });
    render(<Fillomino />);
    expect(screen.getByText('Puzzle solved!')).toBeInTheDocument();
  });

  it('shows Stop text when autoSolving', () => {
    mockedHook.mockReturnValue({ ...baseReturn, autoSolving: true });
    render(<Fillomino />);
    expect(screen.getByText('Stop')).toBeInTheDocument();
  });

  it('renders How to Play button', () => {
    render(<Fillomino />);
    expect(screen.getByText('How to Play')).toBeInTheDocument();
  });
});
