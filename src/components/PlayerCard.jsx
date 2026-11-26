import React from 'react';
import { Plus, Minus, RotateCcw, CheckCircle, Home, Compass } from 'lucide-react';
import { COLOR_CONFIG } from '../game/constants';
import { getPlayerPieceStats } from '../game/gameUtils';

export function PlayerCard({
  player,
  isCurrentTurn,
  score = 0,
  pieces,
  onAdjustScore,
  onResetScore,
}) {
  const colorConf = COLOR_CONFIG[player.color] || COLOR_CONFIG.red;
  const stats = getPlayerPieceStats(player.color, pieces);

  return (
    <div
      className={`player-card ${isCurrentTurn ? 'is-active-turn' : ''}`}
      style={{
        '--player-color': colorConf.hex,
        '--player-border': colorConf.border,
        '--player-bg-light': colorConf.bgLight,
        '--player-text': colorConf.text,
      }}
    >
      {/* Top Banner with Avatar & Name */}
      <div className="player-card-header">
        <div className="player-avatar-badge" style={{ borderColor: colorConf.hex }}>
          <span className="player-avatar-emoji">{player.avatar}</span>
          {isCurrentTurn && <div className="turn-pulse-indicator" />}
        </div>
        <div className="player-info">
          <div className="player-name-row">
            <h3 className="player-title">{player.name}</h3>
            {isCurrentTurn && <span className="turn-active-pill">Active</span>}
          </div>
          <span className="player-color-tag" style={{ color: colorConf.border }}>
            {colorConf.name}
          </span>
        </div>
      </div>

      {/* Piece Progress Bar */}
      <div className="piece-progress-section">
        <div className="progress-label-row">
          <span className="progress-title">Completed</span>
          <span className="progress-fraction">{stats.finished} / 4</span>
        </div>
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{
              width: `${(stats.finished / 4) * 100}%`,
              backgroundColor: colorConf.hex,
            }}
          />
        </div>
      </div>

      {/* Piece counts breakdown: Base, Board, Home */}
      <div className="piece-counts-grid">
        <div className="count-pill" title="Pieces in Base">
          <Home size={13} className="count-icon text-slate-500" />
          <span className="count-val">{stats.inBase}</span>
          <span className="count-sub">Base</span>
        </div>
        <div className="count-pill" title="Pieces on Board Track">
          <Compass size={13} className="count-icon text-slate-500" />
          <span className="count-val">{stats.onBoard}</span>
          <span className="count-sub">Board</span>
        </div>
        <div className="count-pill" title="Pieces Finished in Center">
          <CheckCircle size={13} className="count-icon text-green-600" />
          <span className="count-val">{stats.finished}</span>
          <span className="count-sub">Home</span>
        </div>
      </div>

      {/* Manual Score Section */}
      <div className="player-score-section">
        <div className="score-display">
          <span className="score-label">Score</span>
          <span className={`score-value ${score < 0 ? 'score-negative' : ''}`}>{score}</span>
        </div>
        <div className="score-controls-group">
          <button
            onClick={() => onAdjustScore(player.id, 1)}
            className="btn-score btn-score-add"
            title="Add +1 to score"
            aria-label="Add 1 score"
          >
            <Plus size={14} />
          </button>
          <button
            onClick={() => onAdjustScore(player.id, -1)}
            className="btn-score btn-score-sub"
            title="Subtract 1 from score"
            aria-label="Subtract 1 score"
          >
            <Minus size={14} />
          </button>
          <button
            onClick={() => onResetScore(player.id)}
            disabled={score === 0}
            className="btn-score btn-score-reset"
            title="Reset this player's score to 0"
            aria-label="Reset score"
          >
            <RotateCcw size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}
