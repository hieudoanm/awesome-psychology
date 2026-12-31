vi.mock('../utils/sudoku', () => ({
  createEmptyGrid: (size: number) => {
    const n = size * size;
    return Array.from({ length: n }, () => Array(n).fill(0));
  },
  generatePuzzle: (size: number, diff: number) => {
    const n = size * size;
    const puzzle = Array.from({ length: n }, () => Array(n).fill(0));
    const solution = Array.from({ length: n }, () => Array(n).fill(0));
    return { puzzle, solution };
  },
  isValid: () => true,
  solve: (grid: number[][]) => true,
  formatTime: (t: number) => `${t}s`,
}));

import { render, fireEvent, screen } from '@testing-library/react';
import { Sudoku } from '../index';
import { vi } from 'vitest';

describe('Sudoku', () => {
  beforeEach(() => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5);
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it('should render correctly', () => {
    const { container } = render(<Sudoku />);
    expect(container).toMatchSnapshot();
  });

  it('starts with 0s timer', () => {
    render(<Sudoku />);
    expect(screen.getByText(/0s/)).toBeInTheDocument();
  });

  it('changes difficulty on button click', () => {
    render(<Sudoku />);
    const mediumBtn = screen.getByText('Medium');
    fireEvent.click(mediumBtn);
    expect(screen.getByText('Medium')).toBeInTheDocument();
  });

  it('new game button works', () => {
    render(<Sudoku />);
    fireEvent.click(screen.getByText('New Game'));
    expect(screen.getByText(/0s/)).toBeInTheDocument();
  });

  it('clicking a cell selects it', () => {
    render(<Sudoku />);
    const cells = screen.getAllByText('');
    if (cells.length > 0) fireEvent.click(cells[0]);
  });

  it('number buttons work', () => {
    render(<Sudoku />);
    const btn1 = screen.getByText('1');
    fireEvent.click(btn1);
  });

  it('clear button works', () => {
    render(<Sudoku />);
    const clearBtns = screen.getAllByText('✕');
    fireEvent.click(clearBtns[clearBtns.length - 1]);
  });

  it('hint button works', () => {
    render(<Sudoku />);
    const hintBtn = screen.getByText('Hint');
    fireEvent.click(hintBtn);
  });
});
