import {
  PIECE_STATES,
  PIECES_PER_PLAYER,
  BOARD_MODES,
} from './constants';
import {
  CLASSIC_PATHS,
  CLASSIC_BASE_POCKETS,
} from './boardLayouts';

/**
 * Initializes 4 pieces for each active player.
 */
export function initializePieces(players, boardMode = BOARD_MODES.CLASSIC) {
  const pieces = {};

  players.forEach((player) => {
    for (let i = 0; i < PIECES_PER_PLAYER; i++) {
      const pieceId = `${player.color}_piece_${i}`;
      const pockets = CLASSIC_BASE_POCKETS[player.color];
      const basePosition = pockets ? pockets[i] : { row: 0, col: 0 };

      pieces[pieceId] = {
        id: pieceId,
        playerId: player.id,
        playerColor: player.color,
        pieceIndex: i,
        state: PIECE_STATES.BASE,
        stepIndex: -1, // -1 means in base
        currentTrackIndex: null,
        basePosition,
      };
    }
  });

  return pieces;
}

/**
 * Get player path for the classic board
 */
export function getPlayerPath(playerColor) {
  return CLASSIC_PATHS[playerColor] || [];
}

/**
 * Checks if a player has finished all pieces
 */
export function hasPlayerWon(playerColor, allPieces) {
  const playerPieces = Object.values(allPieces).filter((p) => p.playerColor === playerColor);
  if (playerPieces.length === 0) return false;
  return playerPieces.every((p) => p.state === PIECE_STATES.FINISHED);
}

/**
 * Compute counts for player card stats
 */
export function getPlayerPieceStats(playerColor, allPieces) {
  const playerPieces = Object.values(allPieces).filter((p) => p.playerColor === playerColor);
  let inBase = 0;
  let onBoard = 0;
  let finished = 0;

  playerPieces.forEach((p) => {
    if (p.state === PIECE_STATES.BASE) inBase++;
    else if (p.state === PIECE_STATES.FINISHED) finished++;
    else onBoard++;
  });

  return { inBase, onBoard, finished, total: playerPieces.length };
}

/**
 * Groups pieces on the board to calculate stacking/offsets
 */
export function getPieceVisualPositions(pieces, boardMode) {
  // Key: cell identifier -> array of pieces
  const occupancyMap = new Map();

  Object.values(pieces).forEach((piece) => {
    let key = null;
    if (piece.state === PIECE_STATES.BASE) {
      key = `base_${piece.playerColor}_${piece.pieceIndex}`;
    } else if (piece.state === PIECE_STATES.FINISHED) {
      key = `finished_${piece.playerColor}`;
    } else {
      const path = getPlayerPath(piece.playerColor, boardMode);
      const cell = path[piece.stepIndex];
      if (cell) {
        if (cell.trackIndex !== null && cell.trackIndex !== undefined) {
          key = `track_${cell.trackIndex}`;
        } else {
          key = `homelane_${piece.playerColor}_${cell.homeLaneIndex}`;
        }
      }
    }

    if (key) {
      if (!occupancyMap.has(key)) {
        occupancyMap.set(key, []);
      }
      occupancyMap.get(key).push(piece);
    }
  });

  // Calculate offsets for stacked pieces
  const visualOffsets = {};
  occupancyMap.forEach((occupants) => {
    const total = occupants.length;
    occupants.forEach((piece, index) => {
      let offsetX = 0;
      let offsetY = 0;
      let scale = 1;

      if (total > 1 && piece.state !== PIECE_STATES.BASE) {
        // Offset around circle or grid
        scale = total > 2 ? 0.75 : 0.85;
        const angle = (index / total) * 2 * Math.PI - Math.PI / 2;
        const radius = total === 2 ? 8 : 12;
        offsetX = Math.round(Math.cos(angle) * radius);
        offsetY = Math.round(Math.sin(angle) * radius);
      }

      visualOffsets[piece.id] = {
        offsetX,
        offsetY,
        scale,
        stackCount: total,
        stackIndex: index,
      };
    });
  });

  return visualOffsets;
}
