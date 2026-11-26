import React from 'react';
import { Volume2, VolumeX, BookOpen, Settings, PlusCircle, Trophy } from 'lucide-react';
import { BOARD_MODES } from '../game/constants';

export function Header({
  boardMode,
  playerCount,
  soundEnabled,
  onToggleSound,
  onOpenRules,
  onOpenSettings,
  onOpenNewGame,
}) {
  return (
    <header className="game-header">
      <div className="header-brand">
        <div className="brand-logo-icon">
          <Trophy size={22} className="trophy-gold" />
        </div>
        <div className="brand-titles">
          <h1 className="brand-title">Ludo Master</h1>
          <span className="brand-subtitle">Casual Board Game</span>
        </div>
        <div className="header-badges">
          <span className="mode-badge">
            Classic 15×15
          </span>
          <span className="players-badge">{playerCount} Players</span>
        </div>
      </div>

      <div className="header-actions">
        <button
          onClick={onToggleSound}
          className={`btn-icon ${soundEnabled ? 'btn-sound-on' : 'btn-sound-off'}`}
          title={soundEnabled ? 'Mute Sounds' : 'Enable Sounds'}
          aria-label="Sound Toggle"
        >
          {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>

        <button
          onClick={onOpenRules}
          className="btn-header-secondary"
          title="Game Rules"
        >
          <BookOpen size={16} />
          <span className="btn-label">Rules</span>
        </button>

        <button
          onClick={onOpenSettings}
          className="btn-header-secondary"
          title="Game Settings"
        >
          <Settings size={16} />
          <span className="btn-label">Settings</span>
        </button>

        <button
          onClick={onOpenNewGame}
          className="btn-header-primary"
          title="Start New Game"
        >
          <PlusCircle size={16} />
          <span className="btn-label">New Game</span>
        </button>
      </div>
    </header>
  );
}
