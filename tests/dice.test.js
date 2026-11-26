import { describe, it, expect } from 'vitest';
import {
  ACTION_TYPES,
  getInitialGameState,
  gameReducer,
  rollDiceRandom,
} from '../src/game/gameEngine';
import { GAME_STATUS } from '../src/game/constants';

describe('Dice Roll Engine & Security Verification', () => {
  it('boundary check: minimum boundary generates 1', () => {
    const minRoll = rollDiceRandom(() => 0);
    expect(minRoll).toBe(1);
  });

  it('boundary check: maximum boundary generates 6', () => {
    const maxRoll = rollDiceRandom(() => 0.9999999);
    expect(maxRoll).toBe(6);
  });

  it('boundary check: clamped strictly between 1 and 6 even on extreme source outputs', () => {
    expect(rollDiceRandom(() => -0.1)).toBe(1);
    expect(rollDiceRandom(() => 1.5)).toBe(6);
    expect(rollDiceRandom(() => 0.5)).toBe(4);
  });

  it('deterministic generation: produces all faces 1 through 6 using predictable random source', () => {
    const faces = [1, 2, 3, 4, 5, 6];
    faces.forEach((face) => {
      // (face - 0.5) / 6 maps directly to face
      const roll = rollDiceRandom(() => (face - 0.5) / 6);
      expect(roll).toBe(face);
    });
  });

  it('no player influence: ROLL_DICE_COMPLETE strictly ignores caller-passed diceValue', () => {
    const state = getInitialGameState(4);
    // Attempt to cheat/force dice value = 6 by passing it in payload
    // but pass a randomSource that outputs 2
    const nextState = gameReducer(state, {
      type: ACTION_TYPES.ROLL_DICE_COMPLETE,
      payload: {
        diceValue: 6, // Should be completely ignored!
        randomSource: () => (2 - 0.5) / 6,
      },
    });

    expect(nextState.diceValue).toBe(2);
    expect(nextState.diceValue).not.toBe(6);
  });

  it('no player influence: calling ROLL_DICE_COMPLETE without payload generates valid roll 1-6', () => {
    const state = getInitialGameState(4);
    const nextState = gameReducer(state, {
      type: ACTION_TYPES.ROLL_DICE_COMPLETE,
    });

    expect(nextState.diceValue).toBeGreaterThanOrEqual(1);
    expect(nextState.diceValue).toBeLessThanOrEqual(6);
    expect(Number.isInteger(nextState.diceValue)).toBe(true);
  });

  it('seeded sequence of rolls matches expected values precisely', () => {
    const sequence = [0.05, 0.95, 0.4, 0.7, 0.2, 0.55]; // -> [1, 6, 3, 5, 2, 4]
    const expected = [1, 6, 3, 5, 2, 4];
    const source = () => sequence.shift();

    expected.forEach((expectedVal) => {
      const roll = rollDiceRandom(source);
      expect(roll).toBe(expectedVal);
    });
  });

  it('state contains no testDiceValue or override flags', () => {
    const state = getInitialGameState(4);
    expect(state.testDiceValue).toBeUndefined();
    expect(state).not.toHaveProperty('testDiceValue');
  });

  it('600-roll sanity distribution test over standard Math.random', () => {
    const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
    const total = 600;
    for (let i = 0; i < total; i++) {
      const val = rollDiceRandom();
      counts[val] = (counts[val] || 0) + 1;
    }
    const sum = Object.values(counts).reduce((a, b) => a + b, 0);
    expect(sum).toBe(600);
    for (let f = 1; f <= 6; f++) {
      expect(counts[f]).toBeGreaterThan(50);
      expect(counts[f]).toBeLessThan(150);
    }
    console.log('600-Roll Distribution Counts:', JSON.stringify(counts));
  });
});
