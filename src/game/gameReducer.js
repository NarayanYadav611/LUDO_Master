import {
  BOARD_MODES,
  GAME_STATUS,
  PIECE_STATES,
  DEFAULT_RULES,
  DEFAULT_PLAYERS,
  SCORING,
} from './constants';
import {
  initializePieces,
  getPlayerPath,
  hasPlayerWon,
} from './gameUtils';
import { getLegalMoves, calculateMoveDestination } from './movement';
import { checkForCapture } from './captures';
import { determineTurnOutcome, getNextPlayerIndex } from './turnManager';

export const ACTION_TYPES = {
  INIT_GAME: 'INIT_GAME',
  ROLL_DICE_START: 'ROLL_DICE_START',
  ROLL_DICE_COMPLETE: 'ROLL_DICE_COMPLETE',
  SELECT_PIECE_MOVE: 'SELECT_PIECE_MOVE',
  UNDO_MOVE: 'UNDO_MOVE',
  ADJUST_SCORE: 'ADJUST_SCORE',
  RESET_PLAYER_SCORE: 'RESET_PLAYER_SCORE',
  RESET_ALL_SCORES: 'RESET_ALL_SCORES',
  UPDATE_SETTINGS: 'UPDATE_SETTINGS',
};

/**
 * Generate an unbiased random dice roll between 1 and 6.
 * Accepts an optional randomSource function for testing only (defaults to Math.random).
 * Any caller-supplied dice value is strictly ignored; players cannot influence the roll.
 */
export function rollDiceRandom(randomSource = Math.random) {
  const randFn = typeof randomSource === 'function' ? randomSource : Math.random;
  const val = Math.floor(randFn() * 6) + 1;
  return Math.max(1, Math.min(6, val));
}

export function getInitialGameState(playerCount = 4, customPlayers = null, customSettings = {}) {
  const count = Math.max(2, Math.min(4, playerCount));
  const boardMode = BOARD_MODES.CLASSIC;
  const players = (customPlayers || DEFAULT_PLAYERS).slice(0, count);

  const scores = {};
  players.forEach((p) => {
    scores[p.id] = 0;
  });

  const settings = { ...DEFAULT_RULES, ...customSettings };
  const pieces = initializePieces(players, boardMode);

  return {
    players,
    boardMode,
    currentPlayerIndex: 0,
    diceValue: null,
    diceRolled: false,
    isRolling: false,
    consecutiveSixes: 0,
    pieces,
    legalMoves: [],
    gameStatus: GAME_STATUS.WAITING_ROLL,
    winner: null,
    turnMessage: `${players[0].name}'s turn to roll!`,
    gameHistory: [
      {
        id: `event_${Date.now()}`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        text: `New Game started with ${count} players in ${boardMode.toLowerCase()} mode.`,
        type: 'info',
        playerColor: players[0].color,
      },
    ],
    undoStack: [],
    settings,
    scores,
  };
}

/**
 * Creates a clean snapshot of the state that can be restored on Undo.
 */
function createSnapshot(state) {
  return {
    players: JSON.parse(JSON.stringify(state.players)),
    boardMode: state.boardMode,
    currentPlayerIndex: state.currentPlayerIndex,
    diceValue: state.diceValue,
    diceRolled: state.diceRolled,
    isRolling: false,
    consecutiveSixes: state.consecutiveSixes,
    pieces: JSON.parse(JSON.stringify(state.pieces)),
    legalMoves: JSON.parse(JSON.stringify(state.legalMoves)),
    gameStatus: state.gameStatus,
    winner: state.winner,
    turnMessage: state.turnMessage,
    scores: { ...state.scores },
    gameHistoryLength: state.gameHistory.length,
  };
}

export function gameReducer(state, action) {
  switch (action.type) {
    case ACTION_TYPES.INIT_GAME: {
      const { playerCount = 4, players = null, settings = {} } = action.payload || {};
      return getInitialGameState(playerCount, players, { ...state.settings, ...settings });
    }

    case ACTION_TYPES.ROLL_DICE_START: {
      if (state.gameStatus !== GAME_STATUS.WAITING_ROLL || state.isRolling || state.winner) {
        return state;
      }
      return {
        ...state,
        isRolling: true,
        legalMoves: [],
      };
    }

    case ACTION_TYPES.ROLL_DICE_COMPLETE: {
      // Unbiased random roll 1-6 generated internally.
      // Ignores any caller-passed diceValue. Accepts optional randomSource for test suite injection only.
      const randomSource = (action && action.payload && typeof action.payload.randomSource === 'function')
        ? action.payload.randomSource
        : Math.random;
      const diceValue = rollDiceRandom(randomSource);
      const currentPlayer = state.players[state.currentPlayerIndex];
      const playerPath = getPlayerPath(currentPlayer.color, state.boardMode);

      // Check consecutive sixes
      const currentConsecutiveSixes = diceValue === 6 ? state.consecutiveSixes + 1 : 0;
      const maxSixes = state.settings.maxConsecutiveSixes || 3;

      const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

      // Penalty for 3 consecutive sixes
      if (diceValue === 6 && currentConsecutiveSixes >= maxSixes) {
        const nextIdx = getNextPlayerIndex(state.currentPlayerIndex, state.players);
        const nextPlayer = state.players[nextIdx];
        return {
          ...state,
          isRolling: false,
          diceValue,
          diceRolled: true,
          consecutiveSixes: 0,
          legalMoves: [],
          currentPlayerIndex: nextIdx,
          gameStatus: GAME_STATUS.WAITING_ROLL,
          turnMessage: `${currentPlayer.name} rolled three 6s in a row! Turn forfeited. ${nextPlayer.name}'s turn.`,
          gameHistory: [
            {
              id: `event_${Date.now()}_${Math.random()}`,
              time: timestamp,
              text: `${currentPlayer.name} rolled three 6s in a row! Turn forfeited.`,
              type: 'warning',
              playerColor: currentPlayer.color,
            },
            ...state.gameHistory,
          ].slice(0, 100),
        };
      }

      // Calculate legal moves
      const legalMoves = getLegalMoves(currentPlayer.color, state.pieces, diceValue, playerPath, state.settings);

      // No legal moves
      if (legalMoves.length === 0) {
        const nextIdx = getNextPlayerIndex(state.currentPlayerIndex, state.players);
        const nextPlayer = state.players[nextIdx];
        return {
          ...state,
          isRolling: false,
          diceValue,
          diceRolled: true,
          consecutiveSixes: currentConsecutiveSixes,
          legalMoves: [],
          currentPlayerIndex: nextIdx,
          gameStatus: GAME_STATUS.WAITING_ROLL,
          turnMessage: `${currentPlayer.name} rolled a ${diceValue} (no legal moves). ${nextPlayer.name}'s turn.`,
          gameHistory: [
            {
              id: `event_${Date.now()}_${Math.random()}`,
              time: timestamp,
              text: `${currentPlayer.name} rolled a ${diceValue} — no moves possible.`,
              type: 'move',
              playerColor: currentPlayer.color,
            },
            ...state.gameHistory,
          ].slice(0, 100),
        };
      }

      // Legal moves available -> wait for player to pick a piece
      return {
        ...state,
        isRolling: false,
        diceValue,
        diceRolled: true,
        consecutiveSixes: currentConsecutiveSixes,
        legalMoves,
        gameStatus: GAME_STATUS.WAITING_MOVE,
        turnMessage: `${currentPlayer.name} rolled a ${diceValue}! Select a highlighted piece to move.`,
      };
    }

    case ACTION_TYPES.SELECT_PIECE_MOVE: {
      const { pieceId } = action.payload;
      const move = state.legalMoves.find((m) => m.pieceId === pieceId);
      if (!move || state.gameStatus !== GAME_STATUS.WAITING_MOVE) {
        return state;
      }

      // Save snapshot for Undo BEFORE state mutation
      const snapshot = createSnapshot(state);
      const newUndoStack = [snapshot, ...state.undoStack].slice(0, 20); // Keep last 20 states

      const currentPlayer = state.players[state.currentPlayerIndex];
      const playerPath = getPlayerPath(currentPlayer.color, state.boardMode);
      const piece = state.pieces[pieceId];

      const destination = calculateMoveDestination(piece, state.diceValue, playerPath, state.settings);

      // Create new pieces dictionary
      const updatedPieces = { ...state.pieces };
      const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      const newHistoryEvents = [];

      // Update moving piece
      updatedPieces[pieceId] = {
        ...piece,
        stepIndex: destination.stepIndex,
        state: destination.state,
        currentTrackIndex: destination.cell.trackIndex,
      };

      let historyText = `${currentPlayer.name} moved piece #${piece.pieceIndex + 1} (${move.fromState === PIECE_STATES.BASE ? 'entered board' : `${state.diceValue} steps`}).`;

      // Prepare updated scores dictionary
      const updatedScores = { ...state.scores };

      // Check for capture
      const captureResult = checkForCapture(piece, destination.cell, state.pieces, state.settings);
      let captureOccurred = false;

      if (captureResult.capturedPiece) {
        captureOccurred = true;
        const capPiece = captureResult.capturedPiece;
        const capturedPlayer = state.players.find((p) => p.color === capPiece.playerColor);
        // Reset captured piece back to base
        updatedPieces[capPiece.id] = {
          ...capPiece,
          state: PIECE_STATES.BASE,
          stepIndex: -1,
          currentTrackIndex: null,
        };

        const capPlayerName = capturedPlayer ? capturedPlayer.name : capPiece.playerColor;
        const capText = `💥 ${currentPlayer.name} captured ${capPlayerName}'s piece #${capPiece.pieceIndex + 1}!`;
        newHistoryEvents.push({
          id: `event_${Date.now()}_cap`,
          time: timestamp,
          text: capText,
          type: 'capture',
          playerColor: currentPlayer.color,
        });

        // Automatic score: -5 to the owner of the captured piece (never the capturer)
        if (capturedPlayer) {
          const prevScore = updatedScores[capturedPlayer.id] !== undefined ? updatedScores[capturedPlayer.id] : 0;
          updatedScores[capturedPlayer.id] = prevScore + SCORING.PIECE_CAPTURED;
          newHistoryEvents.push({
            id: `event_${Date.now()}_cap_score`,
            time: timestamp,
            text: `${capPlayerName} piece captured: ${SCORING.PIECE_CAPTURED}`,
            type: 'score_deduct',
            playerColor: capturedPlayer.color,
          });
        }
      }

      // Check if finished
      const pieceFinished = destination.isFinished;
      if (pieceFinished) {
        newHistoryEvents.push({
          id: `event_${Date.now()}_fin`,
          time: timestamp,
          text: `🎉 ${currentPlayer.name}'s piece #${piece.pieceIndex + 1} reached Home!`,
          type: 'finish',
          playerColor: currentPlayer.color,
        });

        // Automatic score: +10 to player reaching home (awarded once per piece on transition to finished)
        const prevScore = updatedScores[currentPlayer.id] !== undefined ? updatedScores[currentPlayer.id] : 0;
        updatedScores[currentPlayer.id] = prevScore + SCORING.PIECE_HOME;
        newHistoryEvents.push({
          id: `event_${Date.now()}_fin_score`,
          time: timestamp,
          text: `${currentPlayer.name}'s piece reached home: +${SCORING.PIECE_HOME}`,
          type: 'score_add',
          playerColor: currentPlayer.color,
        });
      }

      newHistoryEvents.push({
        id: `event_${Date.now()}_move`,
        time: timestamp,
        text: historyText,
        type: 'move',
        playerColor: currentPlayer.color,
      });

      // Check winning condition
      const won = hasPlayerWon(currentPlayer.color, updatedPieces);
      if (won) {
        newHistoryEvents.unshift({
          id: `event_${Date.now()}_win`,
          time: timestamp,
          text: `🏆 ${currentPlayer.name} has finished all 4 pieces and won the game!`,
          type: 'winner',
          playerColor: currentPlayer.color,
        });

        return {
          ...state,
          pieces: updatedPieces,
          scores: updatedScores,
          legalMoves: [],
          diceRolled: false,
          gameStatus: GAME_STATUS.GAME_OVER,
          winner: currentPlayer,
          turnMessage: `🏆 Congratulations! ${currentPlayer.name} is the Champion!`,
          gameHistory: [...newHistoryEvents, ...state.gameHistory].slice(0, 100),
          undoStack: newUndoStack,
        };
      }

      // Determine turn outcome
      const outcome = determineTurnOutcome({
        diceValue: state.diceValue,
        hadLegalMoves: true,
        captureOccurred,
        pieceFinished,
        consecutiveSixes: state.consecutiveSixes,
        settings: state.settings,
      });

      let nextPlayerIndex = state.currentPlayerIndex;
      let nextTurnMessage = '';

      if (outcome.extraTurn) {
        nextTurnMessage = `${currentPlayer.name} earns an extra turn! (${outcome.reason})`;
      } else {
        nextPlayerIndex = getNextPlayerIndex(state.currentPlayerIndex, state.players);
        const nextPlayer = state.players[nextPlayerIndex];
        nextTurnMessage = `${nextPlayer.name}'s turn to roll!`;
      }

      return {
        ...state,
        pieces: updatedPieces,
        scores: updatedScores,
        legalMoves: [],
        diceRolled: false,
        diceValue: state.diceValue,
        consecutiveSixes: outcome.consecutiveSixes,
        currentPlayerIndex: nextPlayerIndex,
        gameStatus: GAME_STATUS.WAITING_ROLL,
        turnMessage: nextTurnMessage,
        gameHistory: [...newHistoryEvents, ...state.gameHistory].slice(0, 100),
        undoStack: newUndoStack,
      };
    }

    case ACTION_TYPES.UNDO_MOVE: {
      if (state.undoStack.length === 0) {
        return state;
      }

      const [previousState, ...remainingStack] = state.undoStack;
      const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

      return {
        ...state,
        ...previousState,
        undoStack: remainingStack,
        gameHistory: [
          {
            id: `event_${Date.now()}_undo`,
            time: timestamp,
            text: '↩ Move was undone.',
            type: 'info',
            playerColor: null,
          },
          ...state.gameHistory,
        ].slice(0, 100),
      };
    }

    case ACTION_TYPES.ADJUST_SCORE: {
      const { playerId, delta } = action.payload;
      const snapshot = createSnapshot(state);
      const newUndoStack = [snapshot, ...state.undoStack].slice(0, 20);

      const currentScore = state.scores[playerId] !== undefined ? state.scores[playerId] : 0;
      const newScore = currentScore + delta; // Can go below zero

      const player = state.players.find((p) => p.id === playerId);
      const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      const sign = delta > 0 ? `+${delta}` : `${delta}`;

      return {
        ...state,
        scores: {
          ...state.scores,
          [playerId]: newScore,
        },
        undoStack: newUndoStack,
        gameHistory: [
          {
            id: `event_${Date.now()}_manual_score`,
            time: timestamp,
            text: `${player ? player.name : 'Player'} score adjusted: ${sign}`,
            type: 'score_manual',
            playerColor: player ? player.color : null,
          },
          ...state.gameHistory,
        ].slice(0, 100),
      };
    }

    case ACTION_TYPES.RESET_PLAYER_SCORE: {
      const { playerId } = action.payload;
      const snapshot = createSnapshot(state);
      const newUndoStack = [snapshot, ...state.undoStack].slice(0, 20);

      const player = state.players.find((p) => p.id === playerId);
      const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

      return {
        ...state,
        scores: {
          ...state.scores,
          [playerId]: 0,
        },
        undoStack: newUndoStack,
        gameHistory: [
          {
            id: `event_${Date.now()}_reset_score`,
            time: timestamp,
            text: `${player ? player.name : 'Player'} score reset to 0`,
            type: 'score_manual',
            playerColor: player ? player.color : null,
          },
          ...state.gameHistory,
        ].slice(0, 100),
      };
    }

    case ACTION_TYPES.RESET_ALL_SCORES: {
      const snapshot = createSnapshot(state);
      const newUndoStack = [snapshot, ...state.undoStack].slice(0, 20);

      const resetScores = {};
      state.players.forEach((p) => {
        resetScores[p.id] = 0;
      });
      const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

      return {
        ...state,
        scores: resetScores,
        undoStack: newUndoStack,
        gameHistory: [
          {
            id: `event_${Date.now()}_reset_all_scores`,
            time: timestamp,
            text: 'All player scores reset to 0',
            type: 'score_manual',
            playerColor: null,
          },
          ...state.gameHistory,
        ].slice(0, 100),
      };
    }

    case ACTION_TYPES.UPDATE_SETTINGS: {
      return {
        ...state,
        settings: {
          ...state.settings,
          ...action.payload,
        },
      };
    }

    default:
      return state;
  }
}
