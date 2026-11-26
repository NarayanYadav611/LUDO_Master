import React from 'react';
import { X, BookOpen, ShieldCheck, Dice5, Trophy, ArrowRight, Zap } from 'lucide-react';

export function RulesModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-dialog modal-rules" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-row">
            <BookOpen size={20} className="modal-title-icon text-blue-600" />
            <h2 className="modal-title">Official Ludo Rules</h2>
          </div>
          <button onClick={onClose} className="btn-modal-close" aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body rules-scroll-body">
          <div className="rule-card">
            <div className="rule-icon-wrapper">
              <Dice5 size={18} className="text-indigo-600" />
            </div>
            <div className="rule-content">
              <h3 className="rule-heading">Leaving the Base (Roll 6)</h3>
              <p className="rule-desc">
                Each player starts with 4 pieces safely docked in their home base. To move a piece out of base onto the starting track square, you must roll a <strong>6</strong> on the dice.
              </p>
            </div>
          </div>

          <div className="rule-card">
            <div className="rule-icon-wrapper">
              <ArrowRight size={18} className="text-green-600" />
            </div>
            <div className="rule-content">
              <h3 className="rule-heading">Movement & Navigation</h3>
              <p className="rule-desc">
                Pieces travel clockwise around the main perimeter track according to the number rolled on the dice. Multiple pieces can move independently or stack together on the same cell.
              </p>
            </div>
          </div>

          <div className="rule-card">
            <div className="rule-icon-wrapper">
              <ShieldCheck size={18} className="text-amber-500" />
            </div>
            <div className="rule-content">
              <h3 className="rule-heading">Safe Squares & Immunity</h3>
              <p className="rule-desc">
                Squares marked with a <strong>star (★)</strong> and each player's colored <strong>starting square</strong> are safe zones. Opponent pieces cannot capture pieces residing on any safe square.
              </p>
            </div>
          </div>

          <div className="rule-card">
            <div className="rule-icon-wrapper">
              <Zap size={18} className="text-red-500" />
            </div>
            <div className="rule-content">
              <h3 className="rule-heading">Capturing Opponents</h3>
              <p className="rule-desc">
                Landing on an opponent's piece on a regular (non-safe) track square captures it! The captured piece immediately returns to its home base, and you are awarded an extra bonus roll.
              </p>
            </div>
          </div>

          <div className="rule-card">
            <div className="rule-icon-wrapper">
              <Trophy size={18} className="text-yellow-500" />
            </div>
            <div className="rule-content">
              <h3 className="rule-heading">Home Lane & Exact Finish</h3>
              <p className="rule-desc">
                After completing a full circuit of the board, pieces turn into their colored home lane toward the center. To enter the center finish, an <strong>exact dice roll</strong> is required. Overshooting is not allowed!
              </p>
            </div>
          </div>

          <div className="rule-card">
            <div className="rule-icon-wrapper">
              <Trophy size={18} className="text-purple-600" />
            </div>
            <div className="rule-content">
              <h3 className="rule-heading">Winning the Game</h3>
              <p className="rule-desc">
                The first player to successfully navigate all 4 of their pieces into the center finish goal is crowned the Winner!
              </p>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" onClick={onClose} className="btn-primary">
            Got it, Let&apos;s Play!
          </button>
        </div>
      </div>
    </div>
  );
}
