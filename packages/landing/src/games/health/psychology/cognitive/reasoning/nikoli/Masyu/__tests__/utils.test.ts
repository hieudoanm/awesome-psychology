import { SIZE, generatePuzzle, checkWin } from '../utils';
import { Grid } from '../types';

const emptyGrid = (): Grid =>
  Array.from({ length: SIZE }, () => Array(SIZE).fill(false));

const rectangleLoop = (): Grid => {
  const grid = emptyGrid();
  for (let c = 1; c <= 5; c++) {
    grid[1][c] = true;
    grid[5][c] = true;
  }
  for (let r = 1; r <= 5; r++) {
    grid[r][1] = true;
    grid[r][5] = true;
  }
  return grid;
};

const smallSquareLoop = (): Grid => {
  const grid = emptyGrid();
  grid[1][1] = true;
  grid[1][2] = true;
  grid[2][1] = true;
  grid[2][2] = true;
  return grid;
};

describe('Masyu utils', () => {
  describe('SIZE', () => {
    it('is 7', () => {
      expect(SIZE).toBe(7);
    });
  });

  describe('generatePuzzle', () => {
    it('returns pearls and solution', () => {
      const { pearls, solution } = generatePuzzle();
      expect(Array.isArray(pearls)).toBe(true);
      expect(solution).toHaveLength(SIZE);
    });

    it('solution grid has correct dimensions', () => {
      const { solution } = generatePuzzle();
      for (const row of solution) expect(row).toHaveLength(SIZE);
    });

    it('pearls have valid coordinates', () => {
      const { pearls } = generatePuzzle();
      for (const pearl of pearls) {
        expect(pearl.row).toBeGreaterThanOrEqual(0);
        expect(pearl.row).toBeLessThan(SIZE);
        expect(pearl.col).toBeGreaterThanOrEqual(0);
        expect(pearl.col).toBeLessThan(SIZE);
        expect(['black', 'white']).toContain(pearl.color);
      }
    });

    it('solution is a valid loop', () => {
      const { solution } = generatePuzzle();
      const loopCells: [number, number][] = [];
      for (let r = 0; r < SIZE; r++)
        for (let c = 0; c < SIZE; c++)
          if (solution[r][c]) loopCells.push([r, c]);

      if (loopCells.length > 0) {
        const DIRS: [number, number][] = [
          [0, 1],
          [1, 0],
          [0, -1],
          [-1, 0],
        ];
        for (const [r, c] of loopCells) {
          const neighbors = DIRS.filter(([dr, dc]) => {
            const nr = r + dr;
            const nc = c + dc;
            return (
              nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE && solution[nr][nc]
            );
          });
          expect(neighbors.length).toBe(2);
        }
      }
    });
  });

  describe('checkWin', () => {
    it('returns false for empty grid', () => {
      const grid: Grid = Array.from({ length: SIZE }, () =>
        Array(SIZE).fill(false)
      );
      expect(checkWin(grid, [])).toBe(false);
    });

    it('returns true for correct solution against pearls', () => {
      const { pearls, solution } = generatePuzzle();
      if (pearls.length > 0) {
        expect(checkWin(solution, pearls)).toBe(true);
      }
    });

    it('accepts valid white and black pearls on a rectangular loop', () => {
      expect(
        checkWin(rectangleLoop(), [
          { row: 1, col: 3, color: 'white' },
          { row: 1, col: 1, color: 'black' },
        ])
      ).toBe(true);
    });

    it('rejects pearls that are not on the loop', () => {
      expect(
        checkWin(rectangleLoop(), [{ row: 0, col: 0, color: 'white' }])
      ).toBe(false);
    });

    it('rejects loops with cells that do not have two neighbours', () => {
      const broken = rectangleLoop();
      broken[1][3] = false;
      expect(checkWin(broken, [])).toBe(false);
    });

    it('rejects disconnected loops even when every cell has two neighbours', () => {
      const disconnected = rectangleLoop();
      disconnected[2][2] = true;
      disconnected[2][3] = true;
      disconnected[3][2] = true;
      disconnected[3][3] = true;
      expect(checkWin(disconnected, [])).toBe(false);
    });

    it('rejects a white pearl where the loop turns', () => {
      expect(
        checkWin(rectangleLoop(), [{ row: 1, col: 1, color: 'white' }])
      ).toBe(false);
    });

    it('rejects a black pearl where the loop is straight', () => {
      expect(
        checkWin(rectangleLoop(), [{ row: 1, col: 3, color: 'black' }])
      ).toBe(false);
    });

    it('rejects a black pearl when the loop does not continue straight afterwards', () => {
      expect(
        checkWin(smallSquareLoop(), [{ row: 1, col: 1, color: 'black' }])
      ).toBe(false);
    });
  });
});
