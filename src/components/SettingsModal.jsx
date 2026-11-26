import React from 'react';
import { X, Sliders, Check } from 'lucide-react';

export function SettingsModal({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
}) {
  if (!isOpen) return null;

  const handleToggle = (key) => {
    onUpdateSettings({ [key]: !settings[key] });
  };

  const options = [
    {
      key: 'extraTurnOnSix',
      title: 'Extra Turn on Rolling 6',
      desc: 'Rolling a 6 grants a bonus dice roll.',
    },
    {
      key: 'extraTurnOnCapture',
      title: 'Extra Turn on Capture',
      desc: 'Capturing an opponent piece grants an immediate bonus roll.',
    },
    {
      key: 'extraTurnOnFinish',
      title: 'Extra Turn on Reaching Home',
      desc: 'Finishing a piece grants a bonus dice roll.',
    },
    {
      key: 'safeSquaresEnabled',
      title: 'Safe Squares Immunity',
      desc: 'Pieces on star squares and start squares cannot be captured.',
    },
    {
      key: 'exactFinish',
      title: 'Exact Roll Required to Finish',
      desc: 'Pieces must roll the exact remaining steps to reach center goal.',
    },
  ];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-dialog modal-settings" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-row">
            <Sliders size={20} className="modal-title-icon text-indigo-600" />
            <h2 className="modal-title">Game Rules & Settings</h2>
          </div>
          <button onClick={onClose} className="btn-modal-close" aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="settings-list">
            {options.map((opt) => {
              const isActive = settings[opt.key] !== false;
              return (
                <div key={opt.key} className="setting-item-row" onClick={() => handleToggle(opt.key)}>
                  <div className="setting-info">
                    <h4 className="setting-title">{opt.title}</h4>
                    <p className="setting-desc">{opt.desc}</p>
                  </div>
                  <button
                    type="button"
                    className={`setting-toggle-switch ${isActive ? 'is-active' : ''}`}
                    aria-label={`Toggle ${opt.title}`}
                  >
                    <div className="toggle-thumb">{isActive && <Check size={12} className="check-icon" />}</div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" onClick={onClose} className="btn-primary">
            Save & Close
          </button>
        </div>
      </div>
    </div>
  );
}
