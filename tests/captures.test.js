import { describe, it, expect } from 'vitest';
import { checkForCapture } from '../src/game/captures';
import { PIECE_STATES, PLAYER_COLORS } from '../src/game/constants';

describe('Captures & Safe Squares', () => {
  const movingPieceRed = {
    id: 'red_p0',
    playerColor: PLAYER_COLORS.RED,
    pieceIndex: 0,
  };

  it('captures an opponent piece on a normal track cell', () => {
    const targetCell = {
      trackIndex: 10,
      isSafe: false,
    };

    const opponentPiece = {
      id: 'blue_p0',
      playerColor: PLAYER_COLORS.BLUE,
      pieceIndex: 0,
      state: PIECE_STATES.TRACK,
      currentTrackIndex: 10,
    };

    const allPieces = {
      red_p0: movingPieceRed,
      blue_p0: opponentPiece,
    };

    const result = checkForCapture(movingPieceRed, targetCell, allPieces, { safeSquaresEnabled: true });
    expect(result.capturedPiece).toBeDefined();
    expect(result.capturedPiece.id).toBe('blue_p0');
    expect(result.isSafe).toBe(false);
  });

  it('cannot capture on safe squares', () => {
    const targetCell = {
      trackIndex: 8, // Star safe square
      isSafe: true,
    };

    const opponentPiece = {
      id: 'blue_p1',
      playerColor: PLAYER_COLORS.BLUE,
      pieceIndex: 1,
      state: PIECE_STATES.TRACK,
      currentTrackIndex: 8,
    };

    const allPieces = {
      red_p0: movingPieceRed,
      blue_p1: opponentPiece,
    };

    const result = checkForCapture(movingPieceRed, targetCell, allPieces, { safeSquaresEnabled: true });
    expect(result.capturedPiece).toBeNull();
    expect(result.isSafe).toBe(true);
  });

  it('does not capture friendly pieces', () => {
    const targetCell = {
      trackIndex: 5,
      isSafe: false,
    };

    const friendlyPiece = {
      id: 'red_p1',
      playerColor: PLAYER_COLORS.RED,
      pieceIndex: 1,
      state: PIECE_STATES.TRACK,
      currentTrackIndex: 5,
    };

    const allPieces = {
      red_p0: movingPieceRed,
      red_p1: friendlyPiece,
    };

    const result = checkForCapture(movingPieceRed, targetCell, allPieces);
    expect(result.capturedPiece).toBeNull();
  });
});
