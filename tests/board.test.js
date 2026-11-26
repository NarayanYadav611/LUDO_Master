import { describe, it, expect } from 'vitest';
import {
  validateBoard,
  CLASSIC_TRACK_COORDS,
  CLASSIC_SAFE_INDICES,
  CLASSIC_START_INDICES,
  CLASSIC_PATHS,
  buildClassicBoardGrid,
} from '../src/game/boardLayouts';
import { BOARD_MODES, PLAYER_COLORS, CELL_TYPES } from '../src/game/constants';

describe('Board Layout & Geometry', () => {
  it('validates Classic 15x15 board specifications', () => {
    const result = validateBoard(BOARD_MODES.CLASSIC);
    expect(result.valid).toBe(true);
    expect(result.trackLength).toBe(52);
    expect(result.homeLaneLength).toBe(5);
    expect(result.safeSquaresCount).toBe(8);
  });

  it('builds a valid 15x15 grid with correct quadrants and tracks', () => {
    const grid = buildClassicBoardGrid();
    expect(grid.length).toBe(15);
    expect(grid[0].length).toBe(15);

    // Verify Red Home Base top-left
    expect(grid[0][0].type).toBe(CELL_TYPES.BASE);
    expect(grid[0][0].baseColor).toBe(PLAYER_COLORS.RED);

    // Verify Green Home Base top-right
    expect(grid[0][14].type).toBe(CELL_TYPES.BASE);
    expect(grid[0][14].baseColor).toBe(PLAYER_COLORS.GREEN);

    // Verify Blue Home Base bottom-left
    expect(grid[14][0].type).toBe(CELL_TYPES.BASE);
    expect(grid[14][0].baseColor).toBe(PLAYER_COLORS.BLUE);

    // Verify Yellow Home Base bottom-right
    expect(grid[14][14].type).toBe(CELL_TYPES.BASE);
    expect(grid[14][14].baseColor).toBe(PLAYER_COLORS.YELLOW);

    // Verify Center finish cells
    expect(grid[7][7].type).toBe(CELL_TYPES.CENTER);
  });

  it('contains continuous clockwise track loop of 52 cells', () => {
    expect(CLASSIC_TRACK_COORDS.length).toBe(52);
    // Red start is (6, 1)
    expect(CLASSIC_TRACK_COORDS[0]).toEqual({ row: 6, col: 1 });
    // Check Green start at index 13
    expect(CLASSIC_TRACK_COORDS[13]).toEqual({ row: 1, col: 8 });
    // Check Yellow start at index 26
    expect(CLASSIC_TRACK_COORDS[26]).toEqual({ row: 8, col: 13 });
    // Check Blue start at index 39
    expect(CLASSIC_TRACK_COORDS[39]).toEqual({ row: 13, col: 6 });
  });

  it('verifies all 4 player paths transition properly to center', () => {
    [PLAYER_COLORS.RED, PLAYER_COLORS.GREEN, PLAYER_COLORS.YELLOW, PLAYER_COLORS.BLUE].forEach((color) => {
      const path = CLASSIC_PATHS[color];
      expect(path.length).toBe(57);
      expect(path[0].type).toBe(CELL_TYPES.START);
      expect(path[50].type).toBe(CELL_TYPES.TRACK);
      expect(path[51].type).toBe(CELL_TYPES.HOME_LANE);
      expect(path[55].type).toBe(CELL_TYPES.HOME_LANE);
      expect(path[56].type).toBe(CELL_TYPES.CENTER);
    });
  });
});
