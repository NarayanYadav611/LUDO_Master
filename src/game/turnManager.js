/**
 * Turn Manager for Ludo
 * Handles turn transitions, consecutive sixes, extra turns, and win detection.
 */

export function getNextPlayerIndex(currentIndex, players, finishedPlayerIds = new Set()) {
  if (!players || players.length === 0) return 0;

  let nextIndex = (currentIndex + 1) % players.length;
  let attempts = 0;

  // Skip players who have already finished all their pieces if continuing
  while (finishedPlayerIds.has(players[nextIndex].id) && attempts < players.length) {
    nextIndex = (nextIndex + 1) % players.length;
    attempts++;
  }

  return nextIndex;
}

/**
 * Determines whether the current player gets an extra turn or passes turn.
 */
export function determineTurnOutcome({
  diceValue,
  hadLegalMoves,
  captureOccurred = false,
  pieceFinished = false,
  consecutiveSixes = 0,
  settings = {},
}) {
  // If no legal moves existed, turn is immediately lost to next player
  if (!hadLegalMoves) {
    return {
      extraTurn: false,
      reason: 'No legal moves available.',
      forfeitTurn: false,
      consecutiveSixes: 0,
    };
  }

  // 3 Consecutive Sixes rule
  const maxSixes = settings.maxConsecutiveSixes || 3;
  if (diceValue === 6 && consecutiveSixes >= maxSixes) {
    return {
      extraTurn: false,
      reason: `Rolled ${maxSixes} consecutive sixes! Turn forfeited.`,
      forfeitTurn: true,
      consecutiveSixes: 0,
    };
  }

  // Extra turn reasons
  if (captureOccurred && settings.extraTurnOnCapture !== false) {
    return {
      extraTurn: true,
      reason: 'Captured an opponent piece! Bonus turn awarded.',
      forfeitTurn: false,
      consecutiveSixes: diceValue === 6 ? consecutiveSixes : 0,
    };
  }

  if (pieceFinished && settings.extraTurnOnFinish !== false) {
    return {
      extraTurn: true,
      reason: 'Piece reached home finish! Bonus turn awarded.',
      forfeitTurn: false,
      consecutiveSixes: diceValue === 6 ? consecutiveSixes : 0,
    };
  }

  if (diceValue === 6 && settings.extraTurnOnSix !== false) {
    return {
      extraTurn: true,
      reason: 'Rolled a 6! Extra roll awarded.',
      forfeitTurn: false,
      consecutiveSixes,
    };
  }

  return {
    extraTurn: false,
    reason: 'Normal turn completed.',
    forfeitTurn: false,
    consecutiveSixes: 0,
  };
}
