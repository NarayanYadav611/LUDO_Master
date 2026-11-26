import { PIECE_STATES } from './constants';

/**
 * Checks if landing on a target square captures any opponent piece.
 *
 * Rules:
 * - Pieces on SAFE squares cannot be captured.
 * - Pieces in HOME_LANE or BASE cannot be captured by track movements.
 * - Friendly pieces cannot be captured (they share/stack on the square).
 * - Opponent piece on a normal non-safe TRACK square is captured and sent back to BASE.
 */
export function checkForCapture(movingPiece, targetCell, allPieces, settings = {}) {
  if (!targetCell || !movingPiece) {
    return { capturedPiece: null, isSafe: false };
  }

  // Safe squares are immune to capture
  if (settings.safeSquaresEnabled !== false && targetCell.isSafe) {
    return { capturedPiece: null, isSafe: true };
  }

  // Captures disabled by settings
  if (settings.captureEnabled === false) {
    return { capturedPiece: null, isSafe: false };
  }

  // Only track squares can trigger captures
  if (targetCell.trackIndex === null || targetCell.trackIndex === undefined) {
    return { capturedPiece: null, isSafe: false };
  }

  // Find any opponent piece currently on the exact same trackIndex
  const opponentPiecesOnSquare = Object.values(allPieces).filter(
    (p) =>
      p.playerColor !== movingPiece.playerColor &&
      p.state === PIECE_STATES.TRACK &&
      p.currentTrackIndex === targetCell.trackIndex
  );

  if (opponentPiecesOnSquare.length > 0) {
    // If opponent has pieces, capture the first one
    return {
      capturedPiece: opponentPiecesOnSquare[0],
      isSafe: false,
    };
  }

  return { capturedPiece: null, isSafe: false };
}
