import React, { useState } from 'react';
import { X, Play, Users, Shuffle } from 'lucide-react';
import {
  DEFAULT_PLAYERS,
  AVATAR_OPTIONS,
  COLOR_CONFIG,
  BOARD_MODES,
} from '../game/constants';

export function PlayerSetup({
  isOpen,
  onClose,
  onStartGame,
  initialPlayerCount = 4,
  currentPlayers = DEFAULT_PLAYERS,
}) {
  const [playerCount, setPlayerCount] = useState(initialPlayerCount);
  const [players, setPlayers] = useState(() => {
    return DEFAULT_PLAYERS.map((def, idx) => {
      const existing = currentPlayers[idx];
      return {
        id: def.id,
        name: existing ? existing.name : def.name,
        color: def.color,
        avatar: existing ? existing.avatar : def.avatar,
      };
    });
  });

  if (!isOpen) return null;

  const handleNameChange = (idx, name) => {
    const updated = [...players];
    updated[idx] = { ...updated[idx], name };
    setPlayers(updated);
  };

  const handleAvatarChange = (idx, avatar) => {
    const updated = [...players];
    updated[idx] = { ...updated[idx], avatar };
    setPlayers(updated);
  };

  const handleRandomizeAvatars = () => {
    const shuffled = [...AVATAR_OPTIONS].sort(() => Math.random() - 0.5);
    setPlayers(
      players.map((p, idx) => ({
        ...p,
        avatar: shuffled[idx % shuffled.length],
      }))
    );
  };

  const handleStart = () => {
    const activePlayers = players.slice(0, playerCount).map((p, idx) => ({
      ...p,
      name: p.name.trim() || `Player ${idx + 1}`,
    }));
    onStartGame(playerCount, activePlayers);
    onClose();
  };

  const boardMode = BOARD_MODES.CLASSIC;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-dialog modal-setup" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-row">
            <Users size={20} className="modal-title-icon text-indigo-600" />
            <h2 className="modal-title">New Game Setup</h2>
          </div>
          <button onClick={onClose} className="btn-modal-close" aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {/* Player Count Selector */}
          <div className="setup-section">
            <label className="section-label">Choose Number of Players:</label>
            <div className="player-count-buttons">
              {[2, 3, 4].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPlayerCount(num)}
                  className={`btn-count-select ${playerCount === num ? 'is-selected' : ''}`}
                >
                  <span className="count-num">{num}</span>
                  <span className="count-label">Players</span>
                </button>
              ))}
            </div>

            <div className="board-mode-preview-badge">
              <span>Active Variant: </span>
              <strong>Classic 15×15 Board (2-4 Players)</strong>
            </div>
          </div>

          {/* Player Configurations */}
          <div className="setup-section">
            <div className="section-header-flex">
              <label className="section-label">Configure Players:</label>
              <button
                type="button"
                onClick={handleRandomizeAvatars}
                className="btn-link-action"
              >
                <Shuffle size={13} />
                <span>Randomize Avatars</span>
              </button>
            </div>

            <div className="player-setup-list">
              {players.slice(0, playerCount).map((p, idx) => {
                const colorConf = COLOR_CONFIG[p.color];
                return (
                  <div
                    key={p.id}
                    className="player-setup-row"
                    style={{ borderColor: colorConf.border }}
                  >
                    <div className="setup-avatar-picker">
                      <select
                        value={p.avatar}
                        onChange={(e) => handleAvatarChange(idx, e.target.value)}
                        className="avatar-select-dropdown"
                        title="Pick Avatar"
                      >
                        {AVATAR_OPTIONS.map((av) => (
                          <option key={av} value={av}>
                            {av}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="setup-color-chip" style={{ backgroundColor: colorConf.hex }}>
                      <span style={{ color: colorConf.badgeText }}>{colorConf.name}</span>
                    </div>

                    <div className="setup-name-input-wrapper">
                      <input
                        type="text"
                        value={p.name}
                        maxLength={18}
                        onChange={(e) => handleNameChange(idx, e.target.value)}
                        placeholder={`Player ${idx + 1}`}
                        className="setup-name-input"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" onClick={onClose} className="btn-secondary">
            Cancel
          </button>
          <button type="button" onClick={handleStart} className="btn-primary">
            <Play size={16} />
            <span>Start Game</span>
          </button>
        </div>
      </div>
    </div>
  );
}
