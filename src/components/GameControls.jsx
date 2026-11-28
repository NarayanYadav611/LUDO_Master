import React from 'react';
import { RotateCcw } from 'lucide-react';

export function GameControls({
  onResetAllScores,
}) {
  return (
    <div className="game-controls-card">
      <div className="controls-actions">
        <button
          onClick={onResetAllScores}
          className="btn-control btn-reset-scores"
          title="Reset scores for all players to 0"
        >
          <RotateCcw size={15} />
          <span>Reset Scores</span>
        </button>
      </div>
    </div>
  );
}
