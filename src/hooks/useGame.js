import { useReducer, useCallback, useEffect, useState, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  gameReducer,
  getInitialGameState,
  ACTION_TYPES,
} from '../game/gameEngine';
import { GAME_STATUS, PIECE_STATES } from '../game/constants';
import { getPlayerPath } from '../game/gameUtils';
import { calculateMoveDestination } from '../game/movement';
import { checkForCapture } from '../game/captures';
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

  const [animatingPiece, setAnimatingPiece] = useState(null);
  const animationTimersRef = useRef([]);

  // Clean up animation timers on unmount
  useEffect(() => {
    return () => {
      animationTimersRef.current.forEach(clearTimeout);
    };
  }, []);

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
    if (state.gameStatus !== GAME_STATUS.WAITING_ROLL || state.isRolling || state.winner || animatingPiece !== null) {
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
  }, [state.gameStatus, state.isRolling, state.winner, animatingPiece, sound]);

  // Piece click handler with smooth multi-cell hopping animation
  const handlePieceClick = useCallback((pieceId) => {
    if (animatingPiece !== null) {
      return; // Prevent animation conflicts or rapid clicks
    }
    const isLegal = state.legalMoves.some((m) => m.pieceId === pieceId);
    if (!isLegal || state.gameStatus !== GAME_STATUS.WAITING_MOVE) {
      return;
    }

    const piece = state.pieces[pieceId];
    const playerPath = getPlayerPath(piece.playerColor, state.boardMode);
    const destination = calculateMoveDestination(piece, state.diceValue, playerPath, state.settings);

    // Compute sequence of step indices to animate across
    let stepsToAnimate = [];
    if (piece.state === PIECE_STATES.BASE) {
      // Single jump from base pocket out onto starting square (stepIndex 0)
      stepsToAnimate = [0];
    } else {
      // Sequential step advancement along track or home lane
      const fromStep = piece.stepIndex;
      const toStep = destination.stepIndex;
      for (let s = fromStep + 1; s <= toStep; s++) {
        stepsToAnimate.push(s);
      }
    }

    if (stepsToAnimate.length === 0) {
      sound.playPieceMove();
      dispatch({
        type: ACTION_TYPES.SELECT_PIECE_MOVE,
        payload: { pieceId },
      });
      return;
    }

    // Clear any pending timers
    animationTimersRef.current.forEach(clearTimeout);
    animationTimersRef.current = [];

    const STEP_DURATION = 150; // ms per cell hop

    stepsToAnimate.forEach((stepIdx, idx) => {
      const timer = setTimeout(() => {
        sound.playPieceMove();

        setAnimatingPiece({
          pieceId,
          stepIndex: stepIdx,
          hopCount: idx + 1,
        });

        // When reaching the final step destination
        if (idx === stepsToAnimate.length - 1) {
          const finalTimer = setTimeout(() => {
            setAnimatingPiece(null);

            // Audio cues for captures or reaching center finish
            const captureResult = checkForCapture(piece, destination.cell, state.pieces, state.settings);
            if (captureResult.capturedPiece) {
              sound.playCapture();
            } else if (destination.isFinished) {
              sound.playFinish();
            }

            dispatch({
              type: ACTION_TYPES.SELECT_PIECE_MOVE,
              payload: { pieceId },
            });
          }, STEP_DURATION);
          animationTimersRef.current.push(finalTimer);
        }
      }, idx * STEP_DURATION);

      animationTimersRef.current.push(timer);
    });
  }, [animatingPiece, state.legalMoves, state.gameStatus, state.pieces, state.diceValue, state.boardMode, state.settings, sound]);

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
    animationTimersRef.current.forEach(clearTimeout);
    animationTimersRef.current = [];
    setAnimatingPiece(null);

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
    animatingPiece,
    isAnimating: Boolean(animatingPiece),
  };
}
