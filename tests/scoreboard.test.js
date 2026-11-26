import { describe, it, expect } from 'vitest';
import { gameReducer, ACTION_TYPES, getInitialGameState } from '../src/game/gameReducer';
import { PIECE_STATES, DEFAULT_PLAYERS, BOARD_MODES, PLAYER_COLORS, SCORING } from '../src/game/constants';

describe('Scoreboard, Automatic Scoring & Undo Operations', () => {
  it('initializes scores at 0 and increments manual score', () => {
    let state = getInitialGameState(4);
    const p1Id = state.players[0].id;
    expect(state.scores[p1Id]).toBe(0);

    state = gameReducer(state, {
      type: ACTION_TYPES.ADJUST_SCORE,
      payload: { playerId: p1Id, delta: 1 },
    });
    expect(state.scores[p1Id]).toBe(1);

    state = gameReducer(state, {
      type: ACTION_TYPES.ADJUST_SCORE,
      payload: { playerId: p1Id, delta: 1 },
    });
    expect(state.scores[p1Id]).toBe(2);
  });

  it('allows score to go negative via manual adjustment or automatic deductions', () => {
    let state = getInitialGameState(4);
    const p1Id = state.players[0].id;

    // Decrement from 0 goes negative
    state = gameReducer(state, {
      type: ACTION_TYPES.ADJUST_SCORE,
      payload: { playerId: p1Id, delta: -1 },
    });
    expect(state.scores[p1Id]).toBe(-1);

    state = gameReducer(state, {
      type: ACTION_TYPES.ADJUST_SCORE,
      payload: { playerId: p1Id, delta: -5 },
    });
    expect(state.scores[p1Id]).toBe(-6);
  });

  it('awards +10 once only when a piece reaches home, and +20 for two pieces', () => {
    let state = getInitialGameState(4);
    const p1 = state.players[0];

    // Position red piece 0 at step 55 (1 step before center finish at 56)
    state.pieces['red_piece_0'] = {
      ...state.pieces['red_piece_0'],
      state: PIECE_STATES.HOME_LANE,
      stepIndex: 55,
      currentTrackIndex: null,
    };

    // Roll 1
    state = gameReducer(state, {
      type: ACTION_TYPES.ROLL_DICE_COMPLETE,
      payload: { randomSource: () => (1 - 0.5) / 6 },
    });

    // Move red piece 0 into center finish
    state = gameReducer(state, {
      type: ACTION_TYPES.SELECT_PIECE_MOVE,
      payload: { pieceId: 'red_piece_0' },
    });

    expect(state.pieces['red_piece_0'].state).toBe(PIECE_STATES.FINISHED);
    expect(state.scores[p1.id]).toBe(10);
    expect(state.gameHistory.some((h) => h.text.includes('+10'))).toBe(true);

    // Position red piece 1 at step 55 and roll 1 again
    state.pieces['red_piece_1'] = {
      ...state.pieces['red_piece_1'],
      state: PIECE_STATES.HOME_LANE,
      stepIndex: 55,
      currentTrackIndex: null,
    };

    state = gameReducer(state, {
      type: ACTION_TYPES.ROLL_DICE_COMPLETE,
      payload: { randomSource: () => (1 - 0.5) / 6 },
    });

    state = gameReducer(state, {
      type: ACTION_TYPES.SELECT_PIECE_MOVE,
      payload: { pieceId: 'red_piece_1' },
    });

    expect(state.pieces['red_piece_1'].state).toBe(PIECE_STATES.FINISHED);
    expect(state.scores[p1.id]).toBe(20);
  });

  it('deducts -5 on capture to the victim owner and awards 0 to the capturer', () => {
    let state = getInitialGameState(4);
    const redPlayer = state.players[0];
    const bluePlayer = state.players[1];

    // Place blue piece at track index 5
    state.pieces['blue_piece_0'] = {
      ...state.pieces['blue_piece_0'],
      state: PIECE_STATES.TRACK,
      stepIndex: 18,
      currentTrackIndex: 5,
    };

    // Place red piece at step 4 (track index 4)
    state.pieces['red_piece_0'] = {
      ...state.pieces['red_piece_0'],
      state: PIECE_STATES.TRACK,
      stepIndex: 4,
      currentTrackIndex: 4,
    };

    // Red rolls 1
    state = gameReducer(state, {
      type: ACTION_TYPES.ROLL_DICE_COMPLETE,
      payload: { randomSource: () => (1 - 0.5) / 6 },
    });

    // Red moves onto cell 5, capturing blue
    state = gameReducer(state, {
      type: ACTION_TYPES.SELECT_PIECE_MOVE,
      payload: { pieceId: 'red_piece_0' },
    });

    // Victim reset to base
    expect(state.pieces['blue_piece_0'].state).toBe(PIECE_STATES.BASE);
    // Victim receives -5
    expect(state.scores[bluePlayer.id]).toBe(-5);
    // Capturer gets 0 points for capture
    expect(state.scores[redPlayer.id]).toBe(0);
    // Ledger records capture and score deduction
    expect(state.gameHistory.some((h) => h.text.includes('-5'))).toBe(true);
  });

  it('does not capture or change scores on a safe square', () => {
    let state = getInitialGameState(4);
    const redPlayer = state.players[0];
    const bluePlayer = state.players[1];

    // Track index 8 is safe (star cell).
    state.pieces['blue_piece_0'] = {
      ...state.pieces['blue_piece_0'],
      state: PIECE_STATES.TRACK,
      stepIndex: 21,
      currentTrackIndex: 8,
    };

    // Red at step 7 (track index 7)
    state.pieces['red_piece_0'] = {
      ...state.pieces['red_piece_0'],
      state: PIECE_STATES.TRACK,
      stepIndex: 7,
      currentTrackIndex: 7,
    };

    // Red rolls 1 and lands on track index 8
    state = gameReducer(state, {
      type: ACTION_TYPES.ROLL_DICE_COMPLETE,
      payload: { randomSource: () => (1 - 0.5) / 6 },
    });

    state = gameReducer(state, {
      type: ACTION_TYPES.SELECT_PIECE_MOVE,
      payload: { pieceId: 'red_piece_0' },
    });

    // No capture occurred
    expect(state.pieces['blue_piece_0'].state).toBe(PIECE_STATES.TRACK);
    expect(state.scores[bluePlayer.id]).toBe(0);
    expect(state.scores[redPlayer.id]).toBe(0);
  });

  it('handles several scoring events in consecutive turns', () => {
    let state = getInitialGameState(4);
    const [p1, p2] = state.players;

    // Turn 1: Red captures Blue (-5 to Blue)
    state.pieces['blue_piece_0'] = {
      ...state.pieces['blue_piece_0'],
      state: PIECE_STATES.TRACK,
      stepIndex: 18,
      currentTrackIndex: 5,
    };
    state.pieces['red_piece_0'] = {
      ...state.pieces['red_piece_0'],
      state: PIECE_STATES.TRACK,
      stepIndex: 4,
      currentTrackIndex: 4,
    };

    state = gameReducer(state, { type: ACTION_TYPES.ROLL_DICE_COMPLETE, payload: { randomSource: () => (1 - 0.5) / 6 } });
    state = gameReducer(state, { type: ACTION_TYPES.SELECT_PIECE_MOVE, payload: { pieceId: 'red_piece_0' } });

    expect(state.scores[p2.id]).toBe(-5);
    expect(state.scores[p1.id]).toBe(0);

    // Extra turn earned by Red: Red moves piece 1 into Home finish (+10 to Red)
    state.pieces['red_piece_1'] = {
      ...state.pieces['red_piece_1'],
      state: PIECE_STATES.HOME_LANE,
      stepIndex: 55,
      currentTrackIndex: null,
    };

    state = gameReducer(state, { type: ACTION_TYPES.ROLL_DICE_COMPLETE, payload: { randomSource: () => (1 - 0.5) / 6 } });
    state = gameReducer(state, { type: ACTION_TYPES.SELECT_PIECE_MOVE, payload: { pieceId: 'red_piece_1' } });

    expect(state.scores[p1.id]).toBe(10);
    expect(state.scores[p2.id]).toBe(-5);
  });

  it('undo after a scoring move restores the exact scores', () => {
    let state = getInitialGameState(4);
    const p1 = state.players[0];

    state.pieces['red_piece_0'] = {
      ...state.pieces['red_piece_0'],
      state: PIECE_STATES.HOME_LANE,
      stepIndex: 55,
      currentTrackIndex: null,
    };

    state = gameReducer(state, { type: ACTION_TYPES.ROLL_DICE_COMPLETE, payload: { randomSource: () => (1 - 0.5) / 6 } });
    state = gameReducer(state, { type: ACTION_TYPES.SELECT_PIECE_MOVE, payload: { pieceId: 'red_piece_0' } });
    expect(state.scores[p1.id]).toBe(10);

    // Undo move
    state = gameReducer(state, { type: ACTION_TYPES.UNDO_MOVE });
    expect(state.scores[p1.id]).toBe(0);
    expect(state.pieces['red_piece_0'].state).toBe(PIECE_STATES.HOME_LANE);
  });

  it('undo after a manual adjustment restores the previous score', () => {
    let state = getInitialGameState(4);
    const p1 = state.players[0];

    state = gameReducer(state, {
      type: ACTION_TYPES.ADJUST_SCORE,
      payload: { playerId: p1.id, delta: 5 },
    });
    expect(state.scores[p1.id]).toBe(5);

    // Undo manual adjustment
    state = gameReducer(state, { type: ACTION_TYPES.UNDO_MOVE });
    expect(state.scores[p1.id]).toBe(0);
  });

  it('resets a single player score and all scores, and new game starts at 0', () => {
    let state = getInitialGameState(4);
    const [p1, p2] = state.players;

    state = gameReducer(state, { type: ACTION_TYPES.ADJUST_SCORE, payload: { playerId: p1.id, delta: 5 } });
    state = gameReducer(state, { type: ACTION_TYPES.ADJUST_SCORE, payload: { playerId: p2.id, delta: 3 } });

    state = gameReducer(state, { type: ACTION_TYPES.RESET_PLAYER_SCORE, payload: { playerId: p1.id } });
    expect(state.scores[p1.id]).toBe(0);
    expect(state.scores[p2.id]).toBe(3);

    state = gameReducer(state, { type: ACTION_TYPES.RESET_ALL_SCORES });
    state.players.forEach((p) => expect(state.scores[p.id]).toBe(0));

    // New game starts at 0
    state = gameReducer(state, { type: ACTION_TYPES.INIT_GAME, payload: { playerCount: 3 } });
    expect(state.players.length).toBe(3);
    state.players.forEach((p) => expect(state.scores[p.id]).toBe(0));
  });

  it('tracks only active players scores in 2-, 3-, and 4-player games', () => {
    const state2 = getInitialGameState(2);
    expect(state2.players.length).toBe(2);
    expect(Object.keys(state2.scores)).toEqual(['p1', 'p2']);

    const state3 = getInitialGameState(3);
    expect(state3.players.length).toBe(3);
    expect(Object.keys(state3.scores)).toEqual(['p1', 'p2', 'p3']);

    const state4 = getInitialGameState(4);
    expect(state4.players.length).toBe(4);
    expect(Object.keys(state4.scores)).toEqual(['p1', 'p2', 'p3', 'p4']);
  });

  it('confirms source code contains no leftover 5- or 6-player configurations', () => {
    expect(DEFAULT_PLAYERS.length).toBe(4);
    expect(BOARD_MODES.EXTENDED).toBeUndefined();
    expect(PLAYER_COLORS.PURPLE).toBeUndefined();
    expect(PLAYER_COLORS.ORANGE).toBeUndefined();
    expect(SCORING.PIECE_HOME).toBe(10);
    expect(SCORING.PIECE_CAPTURED).toBe(-5);
  });
});
