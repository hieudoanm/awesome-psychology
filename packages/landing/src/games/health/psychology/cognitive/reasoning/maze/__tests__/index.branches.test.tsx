import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Maze } from '../index';

const mockUseMaze = vi.hoisted(() => vi.fn());

vi.mock('../useMaze', () => ({ useMaze: mockUseMaze }));

const cell = (
  row: number,
  col: number,
  walls: Partial<Record<'top' | 'right' | 'bottom' | 'left', boolean>> = {}
) => ({
  row,
  col,
  walls: { top: true, right: true, bottom: true, left: true, ...walls },
  visited: false,
});

const state = (overrides: Record<string, unknown> = {}) => ({
  grid: [
    [cell(0, 0, { right: false }), cell(0, 1, { left: false, bottom: false })],
    [cell(1, 0, { top: false }), cell(1, 1, { top: false })],
  ],
  size: 2,
  start: { row: 0, col: 0 },
  end: { row: 1, col: 1 },
  path: [
    { row: 0, col: 0 },
    { row: 0, col: 1 },
    { row: 1, col: 1 },
  ],
  revealed: 2,
  solving: true,
  solved: true,
  newMaze: vi.fn(),
  toggleSolve: vi.fn(),
  ...overrides,
});

describe('Maze branch states', () => {
  beforeEach(() => mockUseMaze.mockReset());

  it('renders endpoints, lit path cells, mixed walls and solving state', () => {
    mockUseMaze.mockReturnValue(state());
    render(<Maze />);

    expect(
      screen.getByRole('gridcell', { name: 'Row 1 column 1, start, on path' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('gridcell', { name: 'Row 2 column 2, end' })
    ).toBeInTheDocument();
    expect(
      screen.getByText('Shortest path found in 2 steps.')
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Stop' })).toBeInTheDocument();
    expect(screen.getByLabelText('Maze size')).toBeDisabled();
    expect(screen.getByRole('button', { name: 'New maze' })).toBeDisabled();
  });

  it('handles keyboard shortcuts, slider input and button actions', () => {
    const current = state({ solving: false, solved: false });
    mockUseMaze.mockReturnValue(current);
    const { container } = render(<Maze />);
    const root = container.firstElementChild as HTMLElement;

    fireEvent.keyDown(root, { key: 'r' });
    fireEvent.keyDown(root, { key: 'R' });
    fireEvent.keyDown(root, { key: 's' });
    fireEvent.keyDown(root, { key: 'S' });
    fireEvent.keyDown(root, { key: 'x' });
    expect(current.newMaze).toHaveBeenCalledTimes(2);
    expect(current.toggleSolve).toHaveBeenCalledTimes(2);

    fireEvent.change(screen.getByLabelText('Maze size'), {
      target: { value: '12' },
    });
    expect(current.newMaze).toHaveBeenCalledWith(12);

    fireEvent.click(screen.getByRole('button', { name: 'Show shortest path' }));
    fireEvent.click(screen.getByRole('button', { name: 'New maze' }));
    expect(current.toggleSolve).toHaveBeenCalledTimes(3);
    expect(current.newMaze).toHaveBeenCalledTimes(4);
  });
});
