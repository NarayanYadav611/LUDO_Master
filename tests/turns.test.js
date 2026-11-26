import { describe, it, expect } from 'vitest';
import { getNextPlayerIndex, determineTurnOutcome } from '../src/game/turnManager';
import { gameReducer, ACTION_TYPES, getInitialGameState } from '../src/game/gameReducer';
import { PIECE_STATES } from '../src/game/constants';

describe('Turn Management & Outcomes', () => {
  const players = [
    { id: 'p1', name: 'Player 1', color: 'red' },
    { id: 'p2', name: 'Player 2', color: 'blue' },
    { id: 'p3', name: 'Player 3', color: 'green' },
    { id: 'p4', name: 'Player 4', color: 'yellow' },
  ];

  it('rotates turns sequentially among active players', () => {
    let current = 0;
    current = getNextPlayerIndex(current, players);
    expect(current).toBe(1);
    current = getNextPlayerIndex(current, players);
    expect(current).toBe(2);
    current = getNextPlayerIndex(current, players);
    expect(current).toBe(3);
    current = getNextPlayerIndex(current, players);
    expect(current).toBe(0);
  });

  it('awards extra turn when rolling a 6', () => {
    const outcome = determineTurnOutcome({
      diceValue: 6,
      hadLegalMoves: true,
      captureOccurred: false,
      pieceFinished: false,
      consecutiveSixes: 1,
      settings: { extraTurnOnSix: true },
    });
    expect(outcome.extraTurn).toBe(true);
  });

  it('awards extra turn on capture even if dice is not 6', () => {
    const outcome = determineTurnOutcome({
      diceValue: 3,
      hadLegalMoves: true,
      captureOccurred: true,
      pieceFinished: false,
      consecutiveSixes: 0,
      settings: { extraTurnOnCapture: true },
    });
    expect(outcome.extraTurn).toBe(true);
  });

  it('forfeits turn on 3 consecutive sixes', () => {
    const outcome = determineTurnOutcome({
      diceValue: 6,
      hadLegalMoves: true,
      consecutiveSixes: 3,
      settings: { maxConsecutiveSixes: 3 },
    });
    expect(outcome.extraTurn).toBe(false);
    expect(outcome.forfeitTurn).toBe(true);
  });

  it('automatically advances turn when player rolls with no legal moves', () => {
    let state = getInitialGameState(4);
    // All pieces in base, roll a 2 -> no moves possible
    state = gameReducer(state, { type: ACTION_TYPES.ROLL_DICE_START });
    state = gameReducer(state, {
      type: ACTION_TYPES.ROLL_DICE_COMPLETE,
      payload: { randomSource: () => (2 - 0.5) / 6 },
    });

    // Should have rotated to player 1 (blue)
    expect(state.currentPlayerIndex).toBe(1);
    expect(state.legalMoves.length).toBe(0);
  });
});
