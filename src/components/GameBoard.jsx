import React from 'react';
import { ClassicBoard } from './ClassicBoard';

export function GameBoard({
  pieces,
  players,
  currentPlayer,
  legalMoves,
  onPieceClick,
}) {
  return (
    <div className="game-board-container">
      <ClassicBoard
        pieces={pieces}
        players={players}
        currentPlayer={currentPlayer}
        legalMoves={legalMoves}
        onPieceClick={onPieceClick}
      />
    </div>
  );
}
