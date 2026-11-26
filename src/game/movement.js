import { PIECE_STATES, CELL_TYPES } from './constants';

/**
 * Determine if a specific piece can move with the given dice roll.
 */
export function canPieceMove(piece, diceValue, playerPath, settings = {}) {
  if (!piece || !diceValue || diceValue < 1 || diceValue > 6) {
    return false;
  }

  // Finished pieces can never move again
  if (piece.state === PIECE_STATES.FINISHED) {
    return false;
  }

  // Piece in base: can only leave if dice roll is 6 (or if rule permits otherwise)
  if (piece.state === PIECE_STATES.BASE) {
    const requiredRoll = settings.rollSixToExitBase !== false ? 6 : 1;
    return diceValue === requiredRoll;
  }

  // Piece on track or in home lane
  const maxStepIndex = playerPath.length - 1; // Center is last index
  const currentStep = piece.stepIndex;
  const targetStep = currentStep + diceValue;

  // Exact finish rule: overshooting is prohibited
  if (settings.exactFinish !== false) {
    if (targetStep > maxStepIndex) {
      return false;
    }
  } else {
    // If exact finish is disabled, any roll reaching or passing finish completes
    // (though standard Ludo requires exact finish)
    if (currentStep === maxStepIndex) {
      return false;
    }
  }

  return true;
}

/**
 * Calculate the target step and new state for a moving piece.
 */
export function calculateMoveDestination(piece, diceValue, playerPath, settings = {}) {
  const maxStepIndex = playerPath.length - 1;

  if (piece.state === PIECE_STATES.BASE) {
    // Exiting base -> Lands on start square (stepIndex 0)
    const startCell = playerPath[0];
    return {
      stepIndex: 0,
      state: PIECE_STATES.TRACK,
      cell: startCell,
      isFinished: false,
    };
  }

  const targetStep = piece.stepIndex + diceValue;

  if (targetStep === maxStepIndex) {
    const centerCell = playerPath[maxStepIndex];
    return {
      stepIndex: maxStepIndex,
      state: PIECE_STATES.FINISHED,
      cell: centerCell,
      isFinished: true,
    };
  }

  const targetCell = playerPath[targetStep];
  const newState = targetCell.type === CELL_TYPES.HOME_LANE ? PIECE_STATES.HOME_LANE : PIECE_STATES.TRACK;

  return {
    stepIndex: targetStep,
    state: newState,
    cell: targetCell,
    isFinished: false,
  };
}

/**
 * Retrieve all legal moves for a player given their pieces and current dice roll.
 */
export function getLegalMoves(playerColor, allPieces, diceValue, playerPath, settings = {}) {
  if (!diceValue || !playerPath || playerPath.length === 0) {
    return [];
  }

  const playerPieces = Object.values(allPieces).filter((p) => p.playerColor === playerColor);
  const legalMoves = [];

  playerPieces.forEach((piece) => {
    if (canPieceMove(piece, diceValue, playerPath, settings)) {
      const destination = calculateMoveDestination(piece, diceValue, playerPath, settings);
      legalMoves.push({
        pieceId: piece.id,
        pieceIndex: piece.pieceIndex,
        playerColor: piece.playerColor,
        fromStep: piece.stepIndex,
        toStep: destination.stepIndex,
        fromState: piece.state,
        toState: destination.state,
        targetCell: destination.cell,
        isFinished: destination.isFinished,
      });
    }
  });

  return legalMoves;
}
