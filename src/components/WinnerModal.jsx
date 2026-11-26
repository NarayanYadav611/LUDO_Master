import React from 'react';
import { Trophy, Award, RotateCcw, PlusCircle } from 'lucide-react';
import { COLOR_CONFIG } from '../game/constants';

export function WinnerModal({
  winner,
  isOpen,
  onPlayAgain,
  onNewGame,
}) {
  if (!isOpen || !winner) return null;

  const colorConf = COLOR_CONFIG[winner.color] || COLOR_CONFIG.red;

  return (
    <div className="modal-backdrop modal-winner-backdrop">
      <div className="modal-dialog modal-winner">
        <div className="winner-confetti-badge">
          <div className="winner-trophy-ring" style={{ borderColor: colorConf.hex, backgroundColor: colorConf.bgLight }}>
            <Trophy size={48} className="trophy-huge" style={{ color: colorConf.hex }} />
          </div>
        </div>

        <div className="winner-header">
          <span className="winner-tag">CHAMPION VICTORY</span>
          <h2 className="winner-name">{winner.name} Wins!</h2>
          <p className="winner-subtitle">
            Successfully navigated all 4 {colorConf.name} pieces home to the center finish!
          </p>
        </div>

        <div className="winner-stats-card">
          <div className="winner-stat-pill">
            <Award size={18} className="text-amber-500" />
            <span className="stat-label">Pieces Finished:</span>
            <span className="stat-val">4 / 4</span>
          </div>
          <div className="winner-stat-pill">
            <span className="stat-label">Player Color:</span>
            <span className="stat-color-dot" style={{ backgroundColor: colorConf.hex }} />
            <span className="stat-val">{colorConf.name}</span>
          </div>
        </div>

        <div className="winner-modal-actions">
          <button onClick={onPlayAgain} className="btn-winner-primary">
            <RotateCcw size={18} />
            <span>Play Again</span>
          </button>
          <button onClick={onNewGame} className="btn-winner-secondary">
            <PlusCircle size={18} />
            <span>New Game Setup</span>
          </button>
        </div>
      </div>
    </div>
  );
}
