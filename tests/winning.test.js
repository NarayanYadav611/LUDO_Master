import { describe, it, expect } from 'vitest';
import { hasPlayerWon } from '../src/game/gameUtils';
import { gameReducer, ACTION_TYPES, getInitialGameState } from '../src/game/gameReducer';
import { PIECE_STATES, GAME_STATUS, PLAYER_COLORS } from '../src/game/constants';

describe('Winning Conditions', () => {
  it('detects win when all 4 pieces are finished', () => {
    const pieces = {
      p0: { playerColor: PLAYER_COLORS.RED, state: PIECE_STATES.FINISHED },
      p1: { playerColor: PLAYER_COLORS.RED, state: PIECE_STATES.FINISHED },
      p2: { playerColor: PLAYER_COLORS.RED, state: PIECE_STATES.FINISHED },
      p3: { playerColor: PLAYER_COLORS.RED, state: PIECE_STATES.FINISHED },
    };

    expect(hasPlayerWon(PLAYER_COLORS.RED, pieces)).toBe(true);
  });

  it('does not detect win if any piece is not finished', () => {
    const pieces = {
      p0: { playerColor: PLAYER_COLORS.RED, state: PIECE_STATES.FINISHED },
      p1: { playerColor: PLAYER_COLORS.RED, state: PIECE_STATES.FINISHED },
      p2: { playerColor: PLAYER_COLORS.RED, state: PIECE_STATES.FINISHED },
      p3: { playerColor: PLAYER_COLORS.RED, state: PIECE_STATES.HOME_LANE },
    };

    expect(hasPlayerWon(PLAYER_COLORS.RED, pieces)).toBe(false);
  });

  it('transitions game to GAME_OVER when fourth piece finishes', () => {
    let state = getInitialGameState(4);

    // Set 3 pieces already finished, 4th piece at step 54 (needs 2 to finish at 56)
    state.pieces['red_piece_0'].state = PIECE_STATES.FINISHED;
    state.pieces['red_piece_0'].stepIndex = 56;
    state.pieces['red_piece_1'].state = PIECE_STATES.FINISHED;
    state.pieces['red_piece_1'].stepIndex = 56;
    state.pieces['red_piece_2'].state = PIECE_STATES.FINISHED;
    state.pieces['red_piece_2'].stepIndex = 56;
    state.pieces['red_piece_3'].state = PIECE_STATES.HOME_LANE;
    state.pieces['red_piece_3'].stepIndex = 54;

    // Roll 2 (using injectable randomSource for deterministic testing)
    state = gameReducer(state, {
      type: ACTION_TYPES.ROLL_DICE_COMPLETE,
      payload: { randomSource: () => (2 - 0.5) / 6 },
    });

    // Select piece 3
    state = gameReducer(state, {
      type: ACTION_TYPES.SELECT_PIECE_MOVE,
      payload: { pieceId: 'red_piece_3' },
    });

    expect(state.gameStatus).toBe(GAME_STATUS.GAME_OVER);
    expect(state.winner).toBeDefined();
    expect(state.winner.color).toBe(PLAYER_COLORS.RED);
  });
});
