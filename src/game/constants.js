/**
 * Ludo Game Constants
 * Supports 2 to 4 players, classic board configuration, colors, and game rules.
 */

export const BOARD_MODES = {
  CLASSIC: 'CLASSIC',   // 2 to 4 players on 15x15 board
};

export const PLAYER_COLORS = {
  RED: 'red',
  BLUE: 'blue',
  GREEN: 'green',
  YELLOW: 'yellow',
};

export const COLOR_CONFIG = {
  [PLAYER_COLORS.RED]: {
    name: 'Red',
    hex: '#EF4444',
    bgLight: '#FEE2E2',
    border: '#DC2626',
    text: '#991B1B',
    badgeText: '#FFFFFF',
    ring: 'rgba(239, 68, 68, 0.4)',
  },
  [PLAYER_COLORS.BLUE]: {
    name: 'Blue',
    hex: '#3B82F6',
    bgLight: '#DBEAFE',
    border: '#2563EB',
    text: '#1E40AF',
    badgeText: '#FFFFFF',
    ring: 'rgba(59, 130, 246, 0.4)',
  },
  [PLAYER_COLORS.GREEN]: {
    name: 'Green',
    hex: '#22C55E',
    bgLight: '#DCFCE7',
    border: '#16A34A',
    text: '#166534',
    badgeText: '#FFFFFF',
    ring: 'rgba(34, 197, 94, 0.4)',
  },
  [PLAYER_COLORS.YELLOW]: {
    name: 'Yellow',
    hex: '#FACC15',
    bgLight: '#FEF9C3',
    border: '#CA8A04',
    text: '#854D0E',
    badgeText: '#1E293B', // High contrast dark slate text for yellow
    ring: 'rgba(250, 204, 21, 0.4)',
  },
};

export const PIECE_STATES = {
  BASE: 'BASE',
  TRACK: 'TRACK',
  HOME_LANE: 'HOME_LANE',
  FINISHED: 'FINISHED',
};

export const CELL_TYPES = {
  EMPTY: 'EMPTY',
  BASE: 'BASE',
  TRACK: 'TRACK',
  START: 'START',
  SAFE: 'SAFE',
  HOME_LANE: 'HOME_LANE',
  CENTER: 'CENTER',
};

export const GAME_STATUS = {
  SETUP: 'SETUP',
  WAITING_ROLL: 'WAITING_ROLL',
  WAITING_MOVE: 'WAITING_MOVE',
  ANIMATING: 'ANIMATING',
  GAME_OVER: 'GAME_OVER',
};

export const DEFAULT_PLAYERS = [
  { id: 'p1', name: 'Player 1', color: PLAYER_COLORS.RED, avatar: '🦁' },
  { id: 'p2', name: 'Player 2', color: PLAYER_COLORS.BLUE, avatar: '🐬' },
  { id: 'p3', name: 'Player 3', color: PLAYER_COLORS.GREEN, avatar: '🐲' },
  { id: 'p4', name: 'Player 4', color: PLAYER_COLORS.YELLOW, avatar: '🐯' },
];

export const AVATAR_OPTIONS = ['🦁', '🐬', '🐲', '🐯', '🦅', '🐼', '🐺', '🦉', '🐙', '🐸'];

export const DEFAULT_RULES = {
  extraTurnOnSix: true,
  extraTurnOnCapture: true,
  extraTurnOnFinish: true,
  safeSquaresEnabled: true,
  exactFinish: true,
  maxConsecutiveSixes: 3, // Rolling 3 consecutive 6s forfeits turn
  rollSixToExitBase: true,
};

export const SCORING = {
  PIECE_HOME: 10,
  PIECE_CAPTURED: -5,
};

export const PIECES_PER_PLAYER = 4;
export const CLASSIC_TRACK_LENGTH = 52;
export const CLASSIC_HOME_LANE_LENGTH = 5;
