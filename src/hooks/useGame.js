import { useReducer, useCallback, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  gameReducer,
  getInitialGameState,
  ACTION_TYPES,
} from '../game/gameEngine';
import { GAME_STATUS } from '../game/constants';
import { useSound } from './useSound';
import { useLocalStorage } from './useLocalStorage';

export function useGame() {
  const [savedSettings, setSavedSettings] = useLocalStorage('ludo_rules_settings', {});
  const sound = useSound();

  const [state, dispatch] = useReducer(
    gameReducer,
    undefined,
    () => getInitialGameState(4, null, savedSettings)
  );

  // Trigger victory celebration when winner is crowned
  useEffect(() => {
    if (state.winner && state.gameStatus === GAME_STATUS.GAME_OVER) {
      sound.playVictory();
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
        });
        setTimeout(() => {
          confetti({
            particleCount: 80,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
          });
          confetti({
            particleCount: 80,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
          });
        }, 300);
      } catch (e) {
        // Fallback gracefully if canvas context isn't available
      }
    }
  }, [state.winner, state.gameStatus]);

  // Roll dice action with animation and audio
  const rollDice = useCallback(() => {
    if (state.gameStatus !== GAME_STATUS.WAITING_ROLL || state.isRolling || state.winner) {
      return;
    }

    dispatch({ type: ACTION_TYPES.ROLL_DICE_START });
    sound.playDiceRoll();

    // 550ms rolling animation before setting final value
    setTimeout(() => {
      dispatch({
        type: ACTION_TYPES.ROLL_DICE_COMPLETE,
      });
    }, 550);
  }, [state.gameStatus, state.isRolling, state.winner, sound]);

  // Piece click handler
  const handlePieceClick = useCallback((pieceId) => {
    const isLegal = state.legalMoves.some((m) => m.pieceId === pieceId);
    if (!isLegal || state.gameStatus !== GAME_STATUS.WAITING_MOVE) {
      return;
    }

    const move = state.legalMoves.find((m) => m.pieceId === pieceId);

    // Audio cue
    sound.playPieceMove();

    dispatch({
      type: ACTION_TYPES.SELECT_PIECE_MOVE,
      payload: { pieceId },
    });
  }, [state.legalMoves, state.gameStatus, sound]);

  const undoMove = useCallback(() => {
    if (state.undoStack.length === 0) return;
    dispatch({ type: ACTION_TYPES.UNDO_MOVE });
  }, [state.undoStack.length]);

  const adjustScore = useCallback((playerId, delta) => {
    dispatch({
      type: ACTION_TYPES.ADJUST_SCORE,
      payload: { playerId, delta },
    });
  }, []);

  const resetPlayerScore = useCallback((playerId) => {
    dispatch({
      type: ACTION_TYPES.RESET_PLAYER_SCORE,
      payload: { playerId },
    });
  }, []);

  const resetAllScores = useCallback(() => {
    dispatch({ type: ACTION_TYPES.RESET_ALL_SCORES });
  }, []);

  const startNewGame = useCallback((playerCount, players, settings) => {
    if (settings) {
      setSavedSettings(settings);
    }
    dispatch({
      type: ACTION_TYPES.INIT_GAME,
      payload: { playerCount, players, settings },
    });
  }, [setSavedSettings]);

  const updateSettings = useCallback((newSettings) => {
    setSavedSettings(newSettings);
    dispatch({
      type: ACTION_TYPES.UPDATE_SETTINGS,
      payload: newSettings,
    });
  }, [setSavedSettings]);

  return {
    state,
    sound,
    rollDice,
    handlePieceClick,
    undoMove,
    adjustScore,
    resetPlayerScore,
    resetAllScores,
    startNewGame,
    updateSettings,
  };
}
