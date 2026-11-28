import React from 'react';
import { ClassicBoard } from './ClassicBoard';

export function GameBoard({
  pieces,
  players,
  currentPlayer,
  legalMoves,
  onPieceClick,
  animatingPiece = null,
}) {
  return (
    <div className="game-board-container">
      <ClassicBoard
        pieces={pieces}
        players={players}
        currentPlayer={currentPlayer}
        legalMoves={legalMoves}
        onPieceClick={onPieceClick}
        animatingPiece={animatingPiece}
      />
    </div>
  );
}
