import React, { useState } from 'react';
import { useGame } from './hooks/useGame';
import { Header } from './components/Header';
import { GameBoard } from './components/GameBoard';
import { PlayerCard } from './components/PlayerCard';
import { Dice } from './components/Dice';
import { GameControls } from './components/GameControls';
import { GameStatus } from './components/GameStatus';
import { RecentMoves } from './components/RecentMoves';
import { PlayerSetup } from './components/PlayerSetup';
import { RulesModal } from './components/RulesModal';
import { SettingsModal } from './components/SettingsModal';
import { WinnerModal } from './components/WinnerModal';
import { ConfirmModal } from './components/ConfirmModal';
import { GAME_STATUS } from './game/constants';

import './styles/global.css';
import './styles/board.css';
import './styles/components.css';
import './styles/responsive.css';

export function App() {
  const {
    state,
    sound,
    rollDice,
    handlePieceClick,
    undoMove,
    adjustScore,
    resetPlayerScore,
    resetAllScores,
    startNewGame,
    updateSettings,
  } = useGame();

  // Modals state
  const [isSetupOpen, setIsSetupOpen] = useState(false);
  const [isRulesOpen, setIsRulesOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [confirmConfig, setConfirmConfig] = useState({
    isOpen: false,
    title: '',
    message: '',
    confirmText: 'Confirm',
    onConfirm: () => { },
    isDanger: false,
  });

  const currentPlayer = state.players[state.currentPlayerIndex] || state.players[0];

  const handleOpenResetAllScores = () => {
    setConfirmConfig({
      isOpen: true,
      title: 'Reset All Scores?',
      message: 'This will reset manual scores for all players to zero. Board positions will not be affected.',
      confirmText: 'Reset Scores',
      isDanger: true,
      onConfirm: () => {
        resetAllScores();
        setConfirmConfig((prev) => ({ ...prev, isOpen: false }));
      },
    });
  };

  const handlePlayAgain = () => {
    // Restarts game with same players
    startNewGame(state.players.length, state.players, state.settings);
  };

  const handleOpenNewGameModal = () => {
    setIsSetupOpen(true);
  };

  return (
    <div className="app-layout">
      {/* Top Navigation & Status Bar */}
      <Header
        boardMode={state.boardMode}
        playerCount={state.players.length}
        soundEnabled={sound.soundEnabled}
        onToggleSound={sound.toggleSound}
        onOpenRules={() => setIsRulesOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenNewGame={handleOpenNewGameModal}
      />

      <main className="main-game-container">
        {/* Dynamic Turn Banner */}
        <GameStatus
          turnMessage={state.turnMessage}
          currentPlayer={currentPlayer}
          legalMovesCount={state.legalMoves.length}
        />

        {/* 3-Column Balanced Layout */}
        <div className="gameplay-grid">
          {/* Left Column: Player Cards */}
          <section className="layout-col-players" aria-label="Player Scoreboard">
            <div className="players-cards-container">
              {state.players.map((player) => (
                <PlayerCard
                  key={player.id}
                  player={player}
                  isCurrentTurn={player.id === currentPlayer.id}
                  score={state.scores[player.id] || 0}
                  pieces={state.pieces}
                  onAdjustScore={adjustScore}
                  onResetScore={resetPlayerScore}
                />
              ))}
            </div>
          </section>

          {/* Center Column: Interactive Ludo Board */}
          <section className="layout-col-board" aria-label="Ludo Board">
            <GameBoard
              boardMode={state.boardMode}
              pieces={state.pieces}
              players={state.players}
              currentPlayer={currentPlayer}
              legalMoves={state.legalMoves}
              onPieceClick={handlePieceClick}
            />
          </section>

          {/* Right Column: Dice Panel & Game Controls */}
          <section className="layout-col-sidebar" aria-label="Dice & Game Controls">
            <Dice
              diceValue={state.diceValue}
              isRolling={state.isRolling}
              diceRolled={state.diceRolled}
              currentPlayer={currentPlayer}
              gameStatus={state.gameStatus}
              onRoll={rollDice}
              legalMovesCount={state.legalMoves.length}
            />

            <GameControls
              undoCount={state.undoStack.length}
              onUndo={undoMove}
              onResetAllScores={handleOpenResetAllScores}
            />

            {/* Game History Activity Feed */}
            <RecentMoves history={state.gameHistory} />
          </section>
        </div>
      </main>

      {/* Modals */}
      <PlayerSetup
        isOpen={isSetupOpen}
        onClose={() => setIsSetupOpen(false)}
        onStartGame={startNewGame}
        initialPlayerCount={state.players.length}
        currentPlayers={state.players}
      />

      <RulesModal
        isOpen={isRulesOpen}
        onClose={() => setIsRulesOpen(false)}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={state.settings}
        onUpdateSettings={updateSettings}
      />

      <WinnerModal
        winner={state.winner}
        isOpen={state.gameStatus === GAME_STATUS.GAME_OVER && !!state.winner}
        onPlayAgain={handlePlayAgain}
        onNewGame={() => {
          setIsSetupOpen(true);
        }}
      />

      <ConfirmModal
        isOpen={confirmConfig.isOpen}
        title={confirmConfig.title}
        message={confirmConfig.message}
        confirmText={confirmConfig.confirmText}
        isDanger={confirmConfig.isDanger}
        onConfirm={confirmConfig.onConfirm}
        onCancel={() => setConfirmConfig((prev) => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
}

export default App;
