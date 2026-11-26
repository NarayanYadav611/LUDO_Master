import React from 'react';
import { Undo2, RotateCcw } from 'lucide-react';

export function GameControls({
  undoCount = 0,
  onUndo,
  onResetAllScores,
}) {
  return (
    <div className="game-controls-card">
      <div className="controls-actions">
        <button
          onClick={onUndo}
          disabled={undoCount === 0}
          className="btn-control btn-undo"
          title={undoCount > 0 ? `Undo Last Move (${undoCount} available)` : 'No moves to undo'}
        >
          <Undo2 size={16} />
          <span>Undo Move</span>
          {undoCount > 0 && <span className="undo-badge">{undoCount}</span>}
        </button>

        <button
          onClick={onResetAllScores}
          className="btn-control btn-reset-scores"
          title="Reset manual scores for all players"
        >
          <RotateCcw size={15} />
          <span>Reset Scores</span>
        </button>
      </div>
    </div>
  );
}
