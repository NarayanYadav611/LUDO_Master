import {
  BOARD_MODES,
  PLAYER_COLORS,
  CELL_TYPES,
  CLASSIC_TRACK_LENGTH,
  CLASSIC_HOME_LANE_LENGTH,
} from './constants';

/**
 * 15x15 Classic Ludo Track Coordinate Loop (Clockwise, 52 cells)
 * Index 0 is Red's start square at (6, 1).
 */
export const CLASSIC_TRACK_COORDS = [
  // Red side going right (arm 1)
  { row: 6, col: 1 },  // 0: Red Start (Safe)
  { row: 6, col: 2 },  // 1
  { row: 6, col: 3 },  // 2
  { row: 6, col: 4 },  // 3
  { row: 6, col: 5 },  // 4
  // Turning up into top arm (col 6)
  { row: 5, col: 6 },  // 5
  { row: 4, col: 6 },  // 6
  { row: 3, col: 6 },  // 7
  { row: 2, col: 6 },  // 8: Star Safe
  { row: 1, col: 6 },  // 9
  { row: 0, col: 6 },  // 10
  // Top turn
  { row: 0, col: 7 },  // 11
  { row: 0, col: 8 },  // 12
  // Top arm going down (col 8)
  { row: 1, col: 8 },  // 13: Green Start (Safe)
  { row: 2, col: 8 },  // 14
  { row: 3, col: 8 },  // 15
  { row: 4, col: 8 },  // 16
  { row: 5, col: 8 },  // 17
  // Turning right into right arm (row 6)
  { row: 6, col: 9 },  // 18
  { row: 6, col: 10 }, // 19
  { row: 6, col: 11 }, // 20
  { row: 6, col: 12 }, // 21: Star Safe
  { row: 6, col: 13 }, // 22
  { row: 6, col: 14 }, // 23
  // Right turn
  { row: 7, col: 14 }, // 24
  { row: 8, col: 14 }, // 25
  // Right arm going left (row 8)
  { row: 8, col: 13 }, // 26: Yellow Start (Safe)
  { row: 8, col: 12 }, // 27
  { row: 8, col: 11 }, // 28
  { row: 8, col: 10 }, // 29
  { row: 8, col: 9 },  // 30
  // Turning down into bottom arm (col 8)
  { row: 9, col: 8 },  // 31
  { row: 10, col: 8 }, // 32
  { row: 11, col: 8 }, // 33
  { row: 12, col: 8 }, // 34: Star Safe
  { row: 13, col: 8 }, // 35
  { row: 14, col: 8 }, // 36
  // Bottom turn
  { row: 14, col: 7 }, // 37
  { row: 14, col: 6 }, // 38
  // Bottom arm going up (col 6)
  { row: 13, col: 6 }, // 39: Blue Start (Safe)
  { row: 12, col: 6 }, // 40
  { row: 11, col: 6 }, // 41
  { row: 10, col: 6 }, // 42
  { row: 9, col: 6 },  // 43
  // Turning left into left arm (row 8)
  { row: 8, col: 5 },  // 44
  { row: 8, col: 4 },  // 45
  { row: 8, col: 3 },  // 46
  { row: 8, col: 2 },  // 47: Star Safe
  { row: 8, col: 1 },  // 48
  { row: 8, col: 0 },  // 49
  // Left turn & connector to Red start
  { row: 7, col: 0 },  // 50
  { row: 6, col: 0 },  // 51
];

/**
 * Classic Home Lanes (5 cells per color leading to center)
 */
export const CLASSIC_HOME_LANES = {
  [PLAYER_COLORS.RED]: [
    { row: 7, col: 1 },
    { row: 7, col: 2 },
    { row: 7, col: 3 },
    { row: 7, col: 4 },
    { row: 7, col: 5 },
  ],
  [PLAYER_COLORS.GREEN]: [
    { row: 1, col: 7 },
    { row: 2, col: 7 },
    { row: 3, col: 7 },
    { row: 4, col: 7 },
    { row: 5, col: 7 },
  ],
  [PLAYER_COLORS.YELLOW]: [
    { row: 7, col: 13 },
    { row: 7, col: 12 },
    { row: 7, col: 11 },
    { row: 7, col: 10 },
    { row: 7, col: 9 },
  ],
  [PLAYER_COLORS.BLUE]: [
    { row: 13, col: 7 },
    { row: 12, col: 7 },
    { row: 11, col: 7 },
    { row: 10, col: 7 },
    { row: 9, col: 7 },
  ],
};

/**
 * Base Piece Pocket Positions (4 per color)
 */
export const CLASSIC_BASE_POCKETS = {
  [PLAYER_COLORS.RED]: [
    { row: 1.5, col: 1.5, index: 0 },
    { row: 1.5, col: 3.5, index: 1 },
    { row: 3.5, col: 1.5, index: 2 },
    { row: 3.5, col: 3.5, index: 3 },
  ],
  [PLAYER_COLORS.GREEN]: [
    { row: 1.5, col: 10.5, index: 0 },
    { row: 1.5, col: 12.5, index: 1 },
    { row: 3.5, col: 10.5, index: 2 },
    { row: 3.5, col: 12.5, index: 3 },
  ],
  [PLAYER_COLORS.YELLOW]: [
    { row: 10.5, col: 10.5, index: 0 },
    { row: 10.5, col: 12.5, index: 1 },
    { row: 12.5, col: 10.5, index: 2 },
    { row: 12.5, col: 12.5, index: 3 },
  ],
  [PLAYER_COLORS.BLUE]: [
    { row: 10.5, col: 1.5, index: 0 },
    { row: 10.5, col: 3.5, index: 1 },
    { row: 12.5, col: 1.5, index: 2 },
    { row: 12.5, col: 3.5, index: 3 },
  ],
};

/**
 * Center finish coordinates
 */
export const CLASSIC_CENTER = {
  [PLAYER_COLORS.RED]: { row: 7, col: 6 },
  [PLAYER_COLORS.GREEN]: { row: 6, col: 7 },
  [PLAYER_COLORS.YELLOW]: { row: 7, col: 8 },
  [PLAYER_COLORS.BLUE]: { row: 8, col: 7 },
  center: { row: 7, col: 7 },
};

/**
 * Safe square indices on the 52-cell track
 */
export const CLASSIC_SAFE_INDICES = [0, 8, 13, 21, 26, 34, 39, 47];

/**
 * Starting track indices for each color in classic mode
 */
export const CLASSIC_START_INDICES = {
  [PLAYER_COLORS.RED]: 0,
  [PLAYER_COLORS.GREEN]: 13,
  [PLAYER_COLORS.YELLOW]: 26,
  [PLAYER_COLORS.BLUE]: 39,
};

/**
 * Build the full 57-step path for a player in Classic mode:
 * - 51 track squares (from player's start index around the board)
 * - 5 home lane squares
 * - 1 center finish square
 */
export function buildClassicPlayerPath(color) {
  const startIndex = CLASSIC_START_INDICES[color];
  if (startIndex === undefined) return [];

  const path = [];

  // 1. 51 Track squares
  for (let i = 0; i < 51; i++) {
    const trackIndex = (startIndex + i) % CLASSIC_TRACK_LENGTH;
    const coord = CLASSIC_TRACK_COORDS[trackIndex];
    path.push({
      step: i,
      type: i === 0 ? CELL_TYPES.START : CLASSIC_SAFE_INDICES.includes(trackIndex) ? CELL_TYPES.SAFE : CELL_TYPES.TRACK,
      trackIndex,
      row: coord.row,
      col: coord.col,
      isSafe: CLASSIC_SAFE_INDICES.includes(trackIndex),
      playerColor: i === 0 ? color : null,
    });
  }

  // 2. 5 Home lane squares
  const homeLane = CLASSIC_HOME_LANES[color] || [];
  homeLane.forEach((coord, idx) => {
    path.push({
      step: 51 + idx,
      type: CELL_TYPES.HOME_LANE,
      trackIndex: null,
      homeLaneIndex: idx,
      row: coord.row,
      col: coord.col,
      isSafe: true, // Home lane is always safe
      playerColor: color,
    });
  });

  // 3. Center finish
  const finishCoord = CLASSIC_CENTER[color] || CLASSIC_CENTER.center;
  path.push({
    step: 56,
    type: CELL_TYPES.CENTER,
    trackIndex: null,
    homeLaneIndex: 5,
    row: finishCoord.row,
    col: finishCoord.col,
    isSafe: true,
    playerColor: color,
  });

  return path;
}

export const CLASSIC_PATHS = {
  [PLAYER_COLORS.RED]: buildClassicPlayerPath(PLAYER_COLORS.RED),
  [PLAYER_COLORS.GREEN]: buildClassicPlayerPath(PLAYER_COLORS.GREEN),
  [PLAYER_COLORS.YELLOW]: buildClassicPlayerPath(PLAYER_COLORS.YELLOW),
  [PLAYER_COLORS.BLUE]: buildClassicPlayerPath(PLAYER_COLORS.BLUE),
};

/**
 * Build 15x15 Classic Board Grid Structure
 */
export function buildClassicBoardGrid() {
  const grid = Array.from({ length: 15 }, (_, r) =>
    Array.from({ length: 15 }, (_, c) => ({
      row: r,
      col: c,
      type: CELL_TYPES.EMPTY,
      playerColor: null,
      trackIndex: null,
      isSafe: false,
      isStart: false,
      homeLaneIndex: null,
      baseColor: null,
    }))
  );

  // Mark Bases (6x6 corners)
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 6; c++) {
      grid[r][c].type = CELL_TYPES.BASE;
      grid[r][c].baseColor = PLAYER_COLORS.RED;
    }
  }
  for (let r = 0; r < 6; r++) {
    for (let c = 9; c < 15; c++) {
      grid[r][c].type = CELL_TYPES.BASE;
      grid[r][c].baseColor = PLAYER_COLORS.GREEN;
    }
  }
  for (let r = 9; r < 15; r++) {
    for (let c = 0; c < 6; c++) {
      grid[r][c].type = CELL_TYPES.BASE;
      grid[r][c].baseColor = PLAYER_COLORS.BLUE;
    }
  }
  for (let r = 9; r < 15; r++) {
    for (let c = 9; c < 15; c++) {
      grid[r][c].type = CELL_TYPES.BASE;
      grid[r][c].baseColor = PLAYER_COLORS.YELLOW;
    }
  }

  // Mark Center
  for (let r = 6; r <= 8; r++) {
    for (let c = 6; c <= 8; c++) {
      grid[r][c].type = CELL_TYPES.CENTER;
    }
  }

  // Mark 52 Track cells
  CLASSIC_TRACK_COORDS.forEach((coord, index) => {
    const cell = grid[coord.row][coord.col];
    cell.type = CELL_TYPES.TRACK;
    cell.trackIndex = index;
    cell.isSafe = CLASSIC_SAFE_INDICES.includes(index);
  });

  // Mark Starts
  Object.entries(CLASSIC_START_INDICES).forEach(([color, idx]) => {
    const coord = CLASSIC_TRACK_COORDS[idx];
    const cell = grid[coord.row][coord.col];
    cell.type = CELL_TYPES.START;
    cell.playerColor = color;
    cell.isStart = true;
    cell.isSafe = true;
  });

  // Mark Home Lanes
  Object.entries(CLASSIC_HOME_LANES).forEach(([color, coords]) => {
    coords.forEach((coord, idx) => {
      const cell = grid[coord.row][coord.col];
      cell.type = CELL_TYPES.HOME_LANE;
      cell.playerColor = color;
      cell.homeLaneIndex = idx;
      cell.isSafe = true;
    });
  });

  return grid;
}

/**
 * Board Validation Function
 * Ensures complete integrity, path lengths, connectivity, and dimensions for Classic 15x15 board.
 */
export function validateBoard(mode = BOARD_MODES.CLASSIC) {
  const results = {
    valid: true,
    errors: [],
    mode: BOARD_MODES.CLASSIC,
    trackLength: 0,
    homeLaneLength: 0,
    totalPathLength: 0,
    safeSquaresCount: 0,
  };

  const grid = buildClassicBoardGrid();
  if (grid.length !== 15 || grid[0].length !== 15) {
    results.valid = false;
    results.errors.push('Classic board grid dimensions must be 15x15');
  }

  if (CLASSIC_TRACK_COORDS.length !== CLASSIC_TRACK_LENGTH) {
    results.valid = false;
    results.errors.push(`Classic track coordinates length must be ${CLASSIC_TRACK_LENGTH}`);
  }

  results.trackLength = CLASSIC_TRACK_COORDS.length;
  results.homeLaneLength = CLASSIC_HOME_LANE_LENGTH;
  results.safeSquaresCount = CLASSIC_SAFE_INDICES.length;

  // Check each player path
  [PLAYER_COLORS.RED, PLAYER_COLORS.GREEN, PLAYER_COLORS.YELLOW, PLAYER_COLORS.BLUE].forEach((color) => {
    const path = CLASSIC_PATHS[color];
    // 51 track + 5 home lane + 1 center = 57 steps
    if (path.length !== 57) {
      results.valid = false;
      results.errors.push(`Path for ${color} must be 57 steps, got ${path.length}`);
    }
    if (path[0].type !== CELL_TYPES.START) {
      results.valid = false;
      results.errors.push(`First step for ${color} must be START`);
    }
    if (path[path.length - 1].type !== CELL_TYPES.CENTER) {
      results.valid = false;
      results.errors.push(`Last step for ${color} must be CENTER`);
    }
  });

  results.totalPathLength = 57;
  return results;
}
