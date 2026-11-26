import React from 'react';
import { Sparkles, AlertCircle } from 'lucide-react';
import { COLOR_CONFIG } from '../game/constants';

export function GameStatus({
  turnMessage,
  currentPlayer,
  legalMovesCount = 0,
}) {
  const colorConf = COLOR_CONFIG[currentPlayer?.color] || COLOR_CONFIG.red;

  return (
    <div className="game-status-banner">
      <div className="status-avatar" style={{ backgroundColor: colorConf.bgLight, borderColor: colorConf.border }}>
        <span>{currentPlayer?.avatar || '🎲'}</span>
      </div>
      <div className="status-text-content">
        <div className="status-message-row">
          <p className="status-message">{turnMessage}</p>
        </div>
      </div>
    </div>
  );
}
