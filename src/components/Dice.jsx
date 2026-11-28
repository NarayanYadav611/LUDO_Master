import React, { useState, useEffect } from 'react';
import { Dices, Sparkles } from 'lucide-react';
import { COLOR_CONFIG, GAME_STATUS } from '../game/constants';

export function Dice({
  diceValue,
  isRolling,
  diceRolled,
  currentPlayer,
  gameStatus,
  onRoll,
  legalMovesCount,
  isAnimating = false,
}) {
  const [displayValue, setDisplayValue] = useState(diceValue || 1);
  const colorConf = COLOR_CONFIG[currentPlayer?.color] || COLOR_CONFIG.red;

  // Rolling animation rapid cycling
  useEffect(() => {
    let interval = null;
    if (isRolling) {
      interval = setInterval(() => {
        setDisplayValue(Math.floor(Math.random() * 6) + 1);
      }, 70);
    } else if (diceValue) {
      setDisplayValue(diceValue);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRolling, diceValue]);

  const canRoll = gameStatus === GAME_STATUS.WAITING_ROLL && !isRolling && !isAnimating;

  // Dice Pip positions
  const renderPips = (val) => {
    const pips = [];
    const pipPattern = {
      1: ['center'],
      2: ['top-left', 'bottom-right'],
      3: ['top-left', 'center', 'bottom-right'],
      4: ['top-left', 'top-right', 'bottom-left', 'bottom-right'],
      5: ['top-left', 'top-right', 'center', 'bottom-left', 'bottom-right'],
      6: ['top-left', 'top-right', 'middle-left', 'middle-right', 'bottom-left', 'bottom-right'],
    };

    const activePips = pipPattern[val] || pipPattern[1];

    return (
      <div className={`dice-face face-${val}`}>
        {activePips.map((pos, idx) => (
          <span
            key={idx}
            className={`pip pip-${pos}`}
            style={{ backgroundColor: colorConf.hex }}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="dice-panel-card">
      <div className="dice-panel-header">
        <div className="dice-turn-pill" style={{ backgroundColor: colorConf.bgLight, color: colorConf.text }}>
          <span className="player-indicator-dot" style={{ backgroundColor: colorConf.hex }} />
          <span>{currentPlayer?.name}&apos;s Roll</span>
        </div>
      </div>

      <div className="dice-interactive-wrapper">
        <div
          onClick={canRoll ? onRoll : undefined}
          className={`dice-cube-container ${isRolling ? 'is-shaking' : ''} ${
            canRoll ? 'is-clickable' : ''
          }`}
          style={{
            '--dice-theme': colorConf.hex,
            '--dice-border': colorConf.border,
          }}
          title={canRoll ? 'Click to Roll Dice' : `Rolled ${displayValue}`}
        >
          <div className="dice-cube">{renderPips(displayValue)}</div>
        </div>

        <button
          onClick={onRoll}
          disabled={!canRoll}
          className={`btn-roll-dice ${canRoll ? 'btn-roll-active' : 'btn-roll-disabled'}`}
          style={{
            backgroundColor: canRoll ? colorConf.hex : undefined,
            color: colorConf.badgeText,
          }}
        >
          <Dices size={18} className={isRolling ? 'animate-spin' : ''} />
          <span>{isRolling ? 'Rolling...' : 'Roll Dice'}</span>
        </button>
      </div>

      {/* Turn instruction/prompt */}
      <div className="dice-feedback-prompt">
        {isRolling ? (
          <p className="prompt-text rolling">Rolling dice...</p>
        ) : isAnimating ? (
          <p className="prompt-text rolling">Moving piece...</p>
        ) : gameStatus === GAME_STATUS.WAITING_MOVE ? (
          <p className="prompt-text pick-move">
            <Sparkles size={14} className="prompt-sparkle" />
            Pick one of {legalMovesCount} highlighted pieces!
          </p>
        ) : (
          <p className="prompt-text waiting">
            Roll the dice to make your move
          </p>
        )}
      </div>
    </div>
  );
}
