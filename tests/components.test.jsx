// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Header } from '../src/components/Header';
import { Dice } from '../src/components/Dice';
import { PlayerCard } from '../src/components/PlayerCard';
import { GameControls } from '../src/components/GameControls';
import { PlayerSetup } from '../src/components/PlayerSetup';
import { RulesModal } from '../src/components/RulesModal';
import { SettingsModal } from '../src/components/SettingsModal';
import { ClassicBoard } from '../src/components/ClassicBoard';
import { App } from '../src/App';
import { BOARD_MODES, GAME_STATUS, DEFAULT_PLAYERS } from '../src/game/constants';
import { initializePieces } from '../src/game/gameUtils';

describe('UI Component Tests', () => {
  it('renders Header with title, mode badge, and action buttons', () => {
    const onOpenRules = vi.fn();
    const onOpenNewGame = vi.fn();

    render(
      <Header
        boardMode={BOARD_MODES.CLASSIC}
        playerCount={4}
        soundEnabled={true}
        onToggleSound={() => { }}
        onOpenRules={onOpenRules}
        onOpenSettings={() => { }}
        onOpenNewGame={onOpenNewGame}
      />
    );

    expect(screen.getByText('Ludo Master')).toBeDefined();
    expect(screen.getByText('Classic 15×15')).toBeDefined();
    expect(screen.getByText('4 Players')).toBeDefined();

    fireEvent.click(screen.getByText('Rules'));
    expect(onOpenRules).toHaveBeenCalled();

    fireEvent.click(screen.getByText('New Game'));
    expect(onOpenNewGame).toHaveBeenCalled();
  });

  it('renders Dice panel and handles roll click', () => {
    const onRoll = vi.fn();
    render(
      <Dice
        diceValue={4}
        isRolling={false}
        diceRolled={false}
        currentPlayer={DEFAULT_PLAYERS[0]}
        gameStatus={GAME_STATUS.WAITING_ROLL}
        onRoll={onRoll}
        legalMovesCount={0}
      />
    );

    expect(screen.getByText("Player 1's Roll")).toBeDefined();
    const rollBtn = screen.getByText('Roll Dice');
    expect(rollBtn).toBeDefined();
    fireEvent.click(rollBtn);
    expect(onRoll).toHaveBeenCalled();
  });

  it('renders PlayerCard with clean score display and no +/- adjustment buttons', () => {
    const pieces = initializePieces(DEFAULT_PLAYERS.slice(0, 4), BOARD_MODES.CLASSIC);

    render(
      <PlayerCard
        player={DEFAULT_PLAYERS[0]}
        isCurrentTurn={true}
        score={3}
        pieces={pieces}
      />
    );

    expect(screen.getByText('Player 1')).toBeDefined();
    expect(screen.getByText('3')).toBeDefined(); // Current score remains visible
    expect(screen.getByText('Active')).toBeDefined();

    // Verify + and - score adjustment buttons are completely removed
    expect(screen.queryByTitle('Add +1 to score')).toBeNull();
    expect(screen.queryByTitle('Subtract 1 from score')).toBeNull();
    expect(screen.queryByLabelText('Add 1 score')).toBeNull();
    expect(screen.queryByLabelText('Subtract 1 score')).toBeNull();
  });

  it('renders GameControls with Reset Scores and completely without Undo button', () => {
    const onResetAllScores = vi.fn();
    render(<GameControls onResetAllScores={onResetAllScores} />);

    expect(screen.getByText('Reset Scores')).toBeDefined();
    // Verify Undo button is completely absent
    expect(screen.queryByText('Undo Move')).toBeNull();
    expect(screen.queryByText(/Undo/i)).toBeNull();

    fireEvent.click(screen.getByText('Reset Scores'));
    expect(onResetAllScores).toHaveBeenCalled();
  });

  it('renders PlayerSetup modal and offers exactly 2, 3 and 4 players', () => {
    const onStartGame = vi.fn();
    render(
      <PlayerSetup
        isOpen={true}
        onClose={() => { }}
        onStartGame={onStartGame}
        initialPlayerCount={4}
        currentPlayers={DEFAULT_PLAYERS}
      />
    );

    expect(screen.getByText('New Game Setup')).toBeDefined();

    // Verify 2, 3, 4 player buttons exist
    const btn2 = screen.getByText('2').closest('button');
    const btn3 = screen.getByText('3').closest('button');
    const btn4 = screen.getByText('4').closest('button');
    expect(btn2).toBeTruthy();
    expect(btn3).toBeTruthy();
    expect(btn4).toBeTruthy();

    // Verify 5 and 6 player options do not exist
    expect(screen.queryByText('5')).toBeNull();
    expect(screen.queryByText('6')).toBeNull();

    // Select 2 players
    fireEvent.click(btn2);
    expect(screen.getByText(/Classic 15×15 Board \(2-4 Players\)/i)).toBeDefined();

    // Click Start Game
    const startBtn = screen.getByText('Start Game');
    fireEvent.click(startBtn);
    expect(onStartGame).toHaveBeenCalled();
  });

  it('renders RulesModal with complete rules content', () => {
    render(<RulesModal isOpen={true} onClose={() => { }} />);
    expect(screen.getByText('Official Ludo Rules')).toBeDefined();
    expect(screen.getByText('Leaving the Base (Roll 6)')).toBeDefined();
    expect(screen.getByText('Safe Squares & Immunity')).toBeDefined();
    expect(screen.getByText('Capturing Opponents')).toBeDefined();
    expect(screen.getByText('Home Lane & Exact Finish')).toBeDefined();
  });

  it('renders SettingsModal and handles rule toggle', () => {
    const onUpdateSettings = vi.fn();
    render(
      <SettingsModal
        isOpen={true}
        onClose={() => { }}
        settings={{ extraTurnOnSix: true }}
        onUpdateSettings={onUpdateSettings}
      />
    );

    expect(screen.getByText('Game Rules & Settings')).toBeDefined();
    expect(screen.getByText('Extra Turn on Rolling 6')).toBeDefined();
    fireEvent.click(screen.getByText('Extra Turn on Rolling 6'));
    expect(onUpdateSettings).toHaveBeenCalledWith({ extraTurnOnSix: false });
  });

  it('renders ClassicBoard component with 4 bases', () => {
    const pieces = initializePieces(DEFAULT_PLAYERS.slice(0, 4), BOARD_MODES.CLASSIC);
    render(
      <ClassicBoard
        pieces={pieces}
        players={DEFAULT_PLAYERS.slice(0, 4)}
        currentPlayer={DEFAULT_PLAYERS[0]}
        legalMoves={[]}
        onPieceClick={() => { }}
      />
    );

    expect(document.querySelector('.ludo-grid-15x15')).toBeTruthy();
    expect(document.querySelector('.board-center-finish')).toBeTruthy();
  });

  it('renders full App without crashing and initializes with 4 players', () => {
    render(<App />);
    expect(screen.getByText('Ludo Master')).toBeDefined();
    expect(screen.getByText(/turn to roll/i)).toBeDefined();
    expect(screen.getByText('Roll Dice')).toBeDefined();
    expect(screen.getByText('Game History')).toBeDefined();
  });
});
