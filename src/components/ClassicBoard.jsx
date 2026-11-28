import React, { useMemo } from 'react';
import { Trophy, Star } from 'lucide-react';
import {
  buildClassicBoardGrid,
  CLASSIC_BASE_POCKETS,
} from '../game/boardLayouts';
import {
  CELL_TYPES,
  COLOR_CONFIG,
  PLAYER_COLORS,
  PIECE_STATES,
} from '../game/constants';
import { BoardCell } from './BoardCell';
import { Piece } from './Piece';
import { getPieceVisualPositions, getPlayerPath } from '../game/gameUtils';

export function ClassicBoard({
  pieces,
  players,
  currentPlayer,
  legalMoves,
  onPieceClick,
  animatingPiece = null,
}) {
  const grid = useMemo(() => buildClassicBoardGrid(), []);

  // Compute pieces with animating piece at its current intermediate position
  const displayPieces = useMemo(() => {
    if (!animatingPiece) return pieces;
    const original = pieces[animatingPiece.pieceId];
    if (!original) return pieces;

    const playerPath = getPlayerPath(original.playerColor);
    const targetStep = animatingPiece.stepIndex;
    const pathCell = playerPath[targetStep];

    if (!pathCell) return pieces;

    let nextState = PIECE_STATES.TRACK;
    if (pathCell.type === CELL_TYPES.HOME_LANE) {
      nextState = PIECE_STATES.HOME_LANE;
    } else if (pathCell.type === CELL_TYPES.CENTER) {
      nextState = PIECE_STATES.FINISHED;
    }

    return {
      ...pieces,
      [animatingPiece.pieceId]: {
        ...original,
        stepIndex: targetStep,
        currentTrackIndex: pathCell.trackIndex,
        state: nextState,
      },
    };
  }, [pieces, animatingPiece]);

  const visualOffsets = useMemo(() => getPieceVisualPositions(displayPieces, 'CLASSIC'), [displayPieces]);

  // Group pieces by coordinate for track & home lane
  const cellPiecesMap = useMemo(() => {
    const map = new Map();
    Object.values(displayPieces).forEach((piece) => {
      if (piece.state === PIECE_STATES.TRACK || piece.state === PIECE_STATES.HOME_LANE) {
        // Find cell coordinates
        grid.forEach((rowCells) => {
          rowCells.forEach((c) => {
            if (
              (c.trackIndex !== null && c.trackIndex === piece.currentTrackIndex) ||
              (c.type === CELL_TYPES.HOME_LANE &&
                c.playerColor === piece.playerColor &&
                c.homeLaneIndex !== null &&
                piece.stepIndex >= 51 &&
                c.homeLaneIndex === piece.stepIndex - 51)
            ) {
              const key = `${c.row}_${c.col}`;
              if (!map.has(key)) map.set(key, []);
              map.get(key).push(piece);
            }
          });
        });
      }
    });
    return map;
  }, [displayPieces, grid]);

  // Helper to render a corner Home Base (6x6 area)
  const renderHomeBase = (color, gridRowStart, gridColStart, defaultAvatar) => {
    const player = players.find((p) => p.color === color);
    const colorConf = COLOR_CONFIG[color];
    const isCurrent = currentPlayer && currentPlayer.color === color;
    const basePockets = CLASSIC_BASE_POCKETS[color] || [];

    // Get base pieces for this color
    const basePieces = Object.values(displayPieces).filter(
      (p) => p.playerColor === color && p.state === PIECE_STATES.BASE
    );

    return (
      <div
        className={`home-base home-base-${color} ${player ? 'active-player-base' : 'inactive-base'} ${
          isCurrent ? 'current-turn-base' : ''
        }`}
        style={{
          gridRow: `${gridRowStart} / span 6`,
          gridColumn: `${gridColStart} / span 6`,
          '--base-theme': colorConf.hex,
          '--base-bg-light': colorConf.bgLight,
          '--base-border': colorConf.border,
        }}
      >
        <div className="base-inner-card">
          <div className="base-header">
            <span className="base-avatar">{player ? player.avatar : defaultAvatar}</span>
            <span className="base-player-name">{player ? player.name : colorConf.name}</span>
            {isCurrent && <span className="base-turn-badge">Turn</span>}
          </div>

          <div className="base-pockets-grid">
            {[0, 1, 2, 3].map((slotIdx) => {
              const pieceInSlot = basePieces.find((p) => p.pieceIndex === slotIdx);
              const isLegal = pieceInSlot && legalMoves.some((m) => m.pieceId === pieceInSlot.id);

              return (
                <div key={slotIdx} className="base-pocket">
                  <div className="pocket-ring" />
                  {pieceInSlot && (
                    <Piece
                      piece={pieceInSlot}
                      isLegal={isLegal}
                      onClick={onPieceClick}
                      offset={{ offsetX: 0, offsetY: 0, scale: 1 }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  // Pieces in center finish
  const finishedPieces = Object.values(displayPieces).filter((p) => p.state === PIECE_STATES.FINISHED);

  return (
    <div className="classic-board-wrapper">
      <div className="ludo-grid-15x15">
        {/* Four Home Bases (6x6 each) */}
        {renderHomeBase(PLAYER_COLORS.RED, 1, 1, '🦁')}
        {renderHomeBase(PLAYER_COLORS.GREEN, 1, 10, '🐲')}
        {renderHomeBase(PLAYER_COLORS.BLUE, 10, 1, '🐬')}
        {renderHomeBase(PLAYER_COLORS.YELLOW, 10, 10, '🐯')}

        {/* Center 3x3 Finish Area */}
        <div
          className="board-center-finish"
          style={{
            gridRow: '7 / span 3',
            gridColumn: '7 / span 3',
          }}
        >
          {/* Triangular colored finish sections */}
          <div className="triangle-section triangle-red" />
          <div className="triangle-section triangle-green" />
          <div className="triangle-section triangle-yellow" />
          <div className="triangle-section triangle-blue" />

          {/* Central trophy badge & finished piece dock */}
          <div className="center-finish-core">
            <Trophy size={20} className="center-trophy-icon" />
            {finishedPieces.length > 0 && (
              <div className="finished-pieces-dock">
                {finishedPieces.map((p) => (
                  <div
                    key={p.id}
                    className="finished-mini-pin"
                    style={{ backgroundColor: COLOR_CONFIG[p.playerColor]?.hex }}
                    title={`${COLOR_CONFIG[p.playerColor]?.name} Piece #${p.pieceIndex + 1} Finished!`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Render Track & Home Lane Cells (excluding bases & center) */}
        {grid.map((rowCells, r) =>
          rowCells.map((cell, c) => {
            // Skip 6x6 base corners and 3x3 center (already rendered above)
            const inRedBase = r < 6 && c < 6;
            const inGreenBase = r < 6 && c >= 9;
            const inBlueBase = r >= 9 && c < 6;
            const inYellowBase = r >= 9 && c >= 9;
            const inCenter = r >= 6 && r <= 8 && c >= 6 && c <= 8;

            if (inRedBase || inGreenBase || inBlueBase || inYellowBase || inCenter) {
              return null;
            }

            const key = `${r}_${c}`;
            const piecesOnCell = cellPiecesMap.get(key) || [];

            return (
              <BoardCell
                key={key}
                cell={cell}
                pieces={piecesOnCell}
                legalMoves={legalMoves}
                onPieceClick={onPieceClick}
                visualOffsets={visualOffsets}
                animatingPiece={animatingPiece}
              />
            );
          })
        )}
      </div>
    </div>
  );
}
