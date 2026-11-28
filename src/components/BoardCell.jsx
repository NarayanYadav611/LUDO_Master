import React from 'react';
import { Star, ArrowRight, ArrowDown, ArrowLeft, ArrowUp } from 'lucide-react';
import { CELL_TYPES, COLOR_CONFIG, PLAYER_COLORS } from '../game/constants';
import { Piece } from './Piece';

/**
 * Individual cell on the 15x15 classic Ludo board
 */
export function BoardCell({
  cell,
  pieces = [],
  legalMoves = [],
  onPieceClick,
  visualOffsets = {},
  animatingPiece = null,
}) {
  const { type, playerColor, isSafe, isStart, trackIndex, homeLaneIndex, row, col } = cell;

  const colorConf = playerColor ? COLOR_CONFIG[playerColor] : null;

  // Determine start arrow direction
  const getStartArrow = () => {
    if (!isStart) return null;
    if (playerColor === PLAYER_COLORS.RED) return <ArrowRight className="cell-icon text-red" size={14} />;
    if (playerColor === PLAYER_COLORS.GREEN) return <ArrowDown className="cell-icon text-green" size={14} />;
    if (playerColor === PLAYER_COLORS.YELLOW) return <ArrowLeft className="cell-icon text-yellow" size={14} />;
    if (playerColor === PLAYER_COLORS.BLUE) return <ArrowUp className="cell-icon text-blue" size={14} />;
    return null;
  };

  const getCellClasses = () => {
    const classes = ['board-cell', `cell-${type.toLowerCase()}`];
    if (isSafe && !isStart) classes.push('cell-safe-star');
    if (isStart) classes.push(`cell-start-${playerColor}`);
    if (type === CELL_TYPES.HOME_LANE) classes.push(`cell-lane-${playerColor}`);
    return classes.join(' ');
  };

  return (
    <div
      className={getCellClasses()}
      style={{
        gridRow: row + 1,
        gridColumn: col + 1,
        backgroundColor:
          type === CELL_TYPES.HOME_LANE || isStart
            ? colorConf?.bgLight
            : undefined,
      }}
      data-row={row}
      data-col={col}
      data-track={trackIndex}
    >
      {/* Safe star indicator */}
      {isSafe && !isStart && (
        <div className="star-indicator">
          <Star size={14} className="star-icon" fill="currentColor" />
        </div>
      )}

      {/* Start square arrow indicator */}
      {isStart && <div className="start-arrow-wrapper">{getStartArrow()}</div>}

      {/* Render pieces currently residing on this cell */}
      {pieces.length > 0 && (
        <div className="cell-pieces-container">
          {pieces.map((piece) => {
            const isLegal = legalMoves.some((m) => m.pieceId === piece.id);
            const offset = visualOffsets[piece.id] || { offsetX: 0, offsetY: 0, scale: 1 };
            const isJumping = Boolean(animatingPiece && animatingPiece.pieceId === piece.id);
            const pieceKey = isJumping ? `${piece.id}_hop_${animatingPiece.hopCount}` : piece.id;

            return (
              <Piece
                key={pieceKey}
                piece={piece}
                isLegal={isLegal}
                isJumping={isJumping}
                onClick={onPieceClick}
                offset={offset}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
