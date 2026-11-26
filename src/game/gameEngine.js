import { ACTION_TYPES, getInitialGameState, gameReducer, rollDiceRandom } from './gameReducer';
import { validateBoard } from './boardLayouts';
import { BOARD_MODES } from './constants';

export {
  ACTION_TYPES,
  getInitialGameState,
  gameReducer,
  rollDiceRandom,
  validateBoard,
};

export function createGameAction(type, payload = {}) {
  return { type, payload };
}

export function validateAllBoards() {
  const classic = validateBoard(BOARD_MODES.CLASSIC);
  return {
    classic,
    allValid: classic.valid,
  };
}
