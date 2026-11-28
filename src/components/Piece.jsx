import React from 'react';
import { COLOR_CONFIG } from '../game/constants';

/**
 * Modern glossy Ludo pawn piece with 3D gradient, crown detail,
 * and pulsating glow animation when highlighted as a legal move.
 */
export function Piece({
  piece,
  isLegal = false,
  isJumping = false,
  onClick,
  offset = { offsetX: 0, offsetY: 0, scale: 1 },
}) {
  const colorConf = COLOR_CONFIG[piece.playerColor] || COLOR_CONFIG.red;

  const handleClick = (e) => {
    e.stopPropagation();
    if (isLegal && onClick) {
      onClick(piece.id);
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`ludo-piece ${isLegal ? 'is-legal-move' : ''} ${isJumping ? 'is-jumping' : ''}`}
      style={{
        '--piece-color': colorConf.hex,
        '--piece-border': colorConf.border,
        '--piece-ring': colorConf.ring,
        transform: `translate(${offset.offsetX}px, ${offset.offsetY}px) scale(${offset.scale})`,
      }}
      title={`${colorConf.name} Piece #${piece.pieceIndex + 1}${isLegal ? ' (Click to move)' : ''}`}
    >
      <div className="piece-shadow" />
      <div className="piece-body">
        <div className="piece-head">
          <div className="piece-shine" />
          <span className="piece-dot" />
        </div>
        <div className="piece-skirt" />
      </div>
      {isLegal && !isJumping && <div className="piece-pulse-ring" />}
    </div>
  );
}
