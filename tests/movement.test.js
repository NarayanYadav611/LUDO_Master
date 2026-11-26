import { describe, it, expect } from 'vitest';
import { canPieceMove, calculateMoveDestination, getLegalMoves } from '../src/game/movement';
import { CLASSIC_PATHS } from '../src/game/boardLayouts';
import { PIECE_STATES, PLAYER_COLORS, CELL_TYPES } from '../src/game/constants';

describe('Movement Logic', () => {
  const redPath = CLASSIC_PATHS[PLAYER_COLORS.RED];

  it('cannot leave base without rolling a 6', () => {
    const basePiece = {
      id: 'red_piece_0',
      playerColor: PLAYER_COLORS.RED,
      pieceIndex: 0,
      state: PIECE_STATES.BASE,
      stepIndex: -1,
    };

    [1, 2, 3, 4, 5].forEach((roll) => {
      expect(canPieceMove(basePiece, roll, redPath)).toBe(false);
    });
    expect(canPieceMove(basePiece, 6, redPath)).toBe(true);
  });

  it('correctly calculates destination when leaving base on roll 6', () => {
    const basePiece = {
      id: 'red_piece_0',
      playerColor: PLAYER_COLORS.RED,
      pieceIndex: 0,
      state: PIECE_STATES.BASE,
      stepIndex: -1,
    };

    const dest = calculateMoveDestination(basePiece, 6, redPath);
    expect(dest.stepIndex).toBe(0);
    expect(dest.state).toBe(PIECE_STATES.TRACK);
    expect(dest.cell.type).toBe(CELL_TYPES.START);
    expect(dest.isFinished).toBe(false);
  });

  it('moves correct number of spaces on the track', () => {
    const trackPiece = {
      id: 'red_piece_1',
      playerColor: PLAYER_COLORS.RED,
      pieceIndex: 1,
      state: PIECE_STATES.TRACK,
      stepIndex: 10,
    };

    const dest = calculateMoveDestination(trackPiece, 4, redPath);
    expect(dest.stepIndex).toBe(14);
    expect(dest.state).toBe(PIECE_STATES.TRACK);
  });

  it('enters home lane after completing track steps', () => {
    const nearHomePiece = {
      id: 'red_piece_2',
      playerColor: PLAYER_COLORS.RED,
      pieceIndex: 2,
      state: PIECE_STATES.TRACK,
      stepIndex: 50,
    };

    const dest = calculateMoveDestination(nearHomePiece, 2, redPath);
    // stepIndex 50 + 2 = 52 (which is in home lane, indices 51-55)
    expect(dest.stepIndex).toBe(52);
    expect(dest.state).toBe(PIECE_STATES.HOME_LANE);
  });

  it('prevents overshooting the center finish (exact finish rule)', () => {
    const homeLanePiece = {
      id: 'red_piece_3',
      playerColor: PLAYER_COLORS.RED,
      pieceIndex: 3,
      state: PIECE_STATES.HOME_LANE,
      stepIndex: 54, // finish is 56, needs exactly 2
    };

    // Roll 1: valid
    expect(canPieceMove(homeLanePiece, 1, redPath, { exactFinish: true })).toBe(true);
    // Roll 2: valid (exact finish)
    expect(canPieceMove(homeLanePiece, 2, redPath, { exactFinish: true })).toBe(true);
    // Roll 3: overshoot, prohibited!
    expect(canPieceMove(homeLanePiece, 3, redPath, { exactFinish: true })).toBe(false);
    // Roll 6: overshoot, prohibited!
    expect(canPieceMove(homeLanePiece, 6, redPath, { exactFinish: true })).toBe(false);
  });

  it('finishes a piece on exact finish roll', () => {
    const homeLanePiece = {
      id: 'red_piece_3',
      playerColor: PLAYER_COLORS.RED,
      pieceIndex: 3,
      state: PIECE_STATES.HOME_LANE,
      stepIndex: 54,
    };

    const dest = calculateMoveDestination(homeLanePiece, 2, redPath, { exactFinish: true });
    expect(dest.stepIndex).toBe(56);
    expect(dest.state).toBe(PIECE_STATES.FINISHED);
    expect(dest.isFinished).toBe(true);
  });

  it('finished pieces can never move again', () => {
    const finishedPiece = {
      id: 'red_piece_0',
      playerColor: PLAYER_COLORS.RED,
      pieceIndex: 0,
      state: PIECE_STATES.FINISHED,
      stepIndex: 56,
    };

    for (let r = 1; r <= 6; r++) {
      expect(canPieceMove(finishedPiece, r, redPath)).toBe(false);
    }
  });

  it('returns legal moves for all pieces eligible', () => {
    const pieces = {
      p0: { id: 'p0', playerColor: PLAYER_COLORS.RED, pieceIndex: 0, state: PIECE_STATES.BASE, stepIndex: -1 },
      p1: { id: 'p1', playerColor: PLAYER_COLORS.RED, pieceIndex: 1, state: PIECE_STATES.TRACK, stepIndex: 5 },
      p2: { id: 'p2', playerColor: PLAYER_COLORS.BLUE, pieceIndex: 0, state: PIECE_STATES.BASE, stepIndex: -1 },
    };

    // On roll 6: both base piece p0 and track piece p1 can move
    const movesOn6 = getLegalMoves(PLAYER_COLORS.RED, pieces, 6, redPath);
    expect(movesOn6.length).toBe(2);

    // On roll 3: only track piece p1 can move
    const movesOn3 = getLegalMoves(PLAYER_COLORS.RED, pieces, 3, redPath);
    expect(movesOn3.length).toBe(1);
    expect(movesOn3[0].pieceId).toBe('p1');
  });
});
