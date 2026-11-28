#  Ludo Master — Complete 2 to 4 Player Casual Board Game

A complete, production-quality, responsive single-page web implementation of the classic casual board game **Ludo**, architected with **React 18**, **Vite**, and **Web Audio API**.

Supports **2, 3, and 4 local players** on the same device with the traditional **Classic 15×15** Ludo board:
- Traditional 15×15 coordinate grid with 4 home bases, 52 continuous track cells, 4 safe starting squares, 4 safe star spots, 4 colored home lanes, and center finish.

---

##  Screenshots & Gameplay Preview

### 1. Interactive 15×15 Board & Live Gameplay
Active turn indicator, pulsing legal move indicators, 3D dice panel, real-time scorecards, and live event ledger.

![Ludo Master Gameplay Overview](docs/screenshots/gameplay-overview.jpg)

### 2. Piece Capture & Automatic Scoring Engine
Real-time capture mechanics: opponent pieces sent back to base, extra turns granted, and automated score deductions (`-5 pts`) logged in the activity feed.

![Ludo Master Capture and Scoring](docs/screenshots/capture-and-scoring.jpg)

### 3. New Game Setup Modal
Configurable 2, 3, or 4 player modes with customizable player names and avatars.

<p align="center">
  <img src="docs/screenshots/game-setup-modal.jpg" alt="New Game Setup Modal" width="550" />
</p>

---

##  Key Features

- **Multi-Player Support (2 to 4 Players)**:
  - Supports 2, 3, or 4 local players.
  - Interactive **New Game Setup Modal** to configure player counts (2, 3, or 4), custom names, and avatars.
  - Classic 15×15 board engine with Red, Blue, Green, and Yellow houses.
- **Complete Ludo Rules & Game Mechanics**:
  - **Coin Jumping Animation**: Smooth, polished step-by-step upward arc animation as coins hop across cells, landing with natural squash-and-stretch.
  - **Base Release**: Pieces require a roll of **6** to enter the track from their home pocket.
  - **Legal Move Highlighter**: Eligible pieces glow and pulse when a valid move is available.
  - **Captures**: Landing on an opponent piece on a non-safe track square captures it, sending it back to base and awarding an extra turn.
  - **Safe Squares**: Starting squares and star-marked squares (★) provide complete immunity against captures.
  - **Home Lanes & Exact Finish**: Dedicated colored lanes leading inward; center finish requires an exact dice roll without overshooting.
  - **Extra Turns**: Earned on rolling a 6, capturing an opponent piece, or finishing a piece in the center.
  - **Consecutive Sixes Rule**: Rolling 3 consecutive 6s forfeits the turn to prevent infinite rolls.
- **Automatic Scoring Engine & Clean Scoreboard**:
  - **+10 Points**: Awarded to a player each time one of their pieces reaches home (transition to finished, once per piece).
  - **-5 Points**: Deducted from a player each time one of their pieces is captured by an opponent piece.
  - Minimal, clean scorecard displaying real-time player scores.
  - Global `Reset All Scores` with confirmation dialog.
- **Interactive 3D-Styled Dice Panel**:
  - Realistic randomized dice roll (1–6) with shake and roll animation.
  - Global `Reset All Scores` with a confirmation modal (does not disturb the board).
- **Snapshot-Based State Undo**:
  - Full multi-step **Undo Move** restores the previous valid board state, piece coordinates, dice value, turn order, and scores.
- **Synthesized Web Audio Engine**:
  - Built-in audio effects using the Web Audio API without external audio files:
    - Dice rattle & roll
    - Soft piece step chime
    - Impact capture sound
    - Cheerful home lane finish chime
    - Triumphant victory fanfare
  - Persistent audio mute/unmute toggle saved to `localStorage`.
- **Game History & Activity Feed**:
  - Real-time scrollable log with color indicators, timestamps, and event badges (rolls, moves, captures, finishes, winners).
- **Responsive & Modern Design**:
  - Desktop 3-column layout (Scoreboard | Board | Dice & History).
  - Tablet & Mobile layouts with touch targets >= 44px and no horizontal scrolling.
  - Polished color palette: Red (`#EF4444`), Blue (`#3B82F6`), Green (`#22C55E`), Yellow (`#FACC15`), Purple (`#A855F7`), Orange (`#F97316`).

---

##  Technology Stack

- **Frontend Framework**: [React 18](https://react.dev/)
- **Build Tool**: [Vite 6](https://vitejs.dev/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Audio**: Web Audio API (Synthesizers, Gain Nodes, Biquad Envelopes)
- **Celebration Effects**: Canvas Confetti
- **Testing Framework**: [Vitest](https://vitest.dev/) + React Testing Library + JSDOM
- **Styling**: Vanilla Modern CSS (CSS Grid, Flexbox, CSS Variables, SVG)

---

##  Project Structure

```text
Mini project - Ludo/
├── public/
│   └── dice.svg                 # SVG favicon
├── src/
│   ├── components/
│   │   ├── Header.jsx           # Top navbar with title, mode badges, sound toggle & modals
│   │   ├── GameBoard.jsx        # Classic 15x15 board container
│   │   ├── ClassicBoard.jsx     # 15x15 mathematical Ludo grid
│   │   ├── BoardCell.jsx        # Individual cell with track, safe star, and piece stacking
│   │   ├── Piece.jsx            # 3D gloss pawn with jumping animation, crown & legal move pulse
│   │   ├── PlayerCard.jsx       # Scorecard with piece progress and clean score display
│   │   ├── PlayerSetup.jsx      # New game setup modal (2-4 players, custom names & avatars)
│   │   ├── Dice.jsx             # Animated 3D dice cube
│   │   ├── GameControls.jsx     # Reset scores control
│   │   ├── GameStatus.jsx       # Turn indicator banner and status messages
│   │   ├── RecentMoves.jsx      # Activity feed of game events
│   │   ├── RulesModal.jsx       # Rules explanation modal
│   │   ├── SettingsModal.jsx    # Configurable game rules toggles
│   │   ├── WinnerModal.jsx      # Champion victory celebration modal
│   │   └── ConfirmModal.jsx     # Destructive action confirmation dialog
│   │
│   ├── game/
│   │   ├── constants.js         # Color configurations, states, rules defaults, player presets
│   │   ├── boardLayouts.js      # 15x15 grid mapping, 6-sector geometry, coordinate loops, validation
│   │   ├── movement.js          # Base release, step calculation, overshoot prevention, legal moves
│   │   ├── captures.js          # Capture detection and safe zone immunity
│   │   ├── turnManager.js       # Turn rotation, extra turns, and 3-sixes penalty
│   │   ├── gameReducer.js       # Pure state reducer managing all actions and undo snapshots
│   │   ├── gameUtils.js         # Piece initialization, visual stacking offsets, win checks
│   │   └── gameEngine.js        # Engine facade, action creators, and board validators
│   │
│   ├── hooks/
│   │   ├── useGame.js           # Primary game controller hook connecting state and audio
│   │   ├── useSound.js          # Web Audio API sound synthesizer
│   │   └── useLocalStorage.js   # Safe browser persistence hook
│   │
│   ├── styles/
│   │   ├── global.css           # CSS variables, typography, reset, modal styling
│   │   ├── board.css            # 15x15 grid, cells, pawns, pulse glow, SVG styles
│   │   ├── components.css       # Header, player cards, dice cube 3D animation, history
│   │   └── responsive.css       # Breakpoints for desktop, tablet, and mobile
│   │
│   ├── App.jsx                  # Root application component
│   └── main.jsx                 # React DOM root entry
│
├── tests/
│   ├── setup.js                 # Vitest setup with AudioContext & localStorage mocks
│   ├── board.test.js            # Geometry, path lengths, dimensions, and connectivity
│   ├── movement.test.js         # Base release on 6, step advancement, exact finish
│   ├── captures.test.js         # Track captures, safe square immunity, friendly co-existence
│   ├── turns.test.js            # Turn rotation, extra turns, 3 consecutive sixes forfeiture
│   ├── winning.test.js          # 4-piece finish detection and game-over state
│   ├── scoreboard.test.js       # Manual score +1/-1/reset and state restoration on undo
│   └── components.test.jsx      # React Testing Library component integration suite
│
├── index.html                   # HTML5 template
├── package.json                 # Dependencies and scripts
├── vite.config.js               # Vite & Vitest configuration
└── README.md                    # Project documentation
```

---

##  How to Install and Run

### Prerequisites
- Node.js (v18 or higher recommended; tested on v26)
- npm (v9 or higher; tested on v11)

### 1. Navigate to the project directory
```bash
cd "Mini project - Ludo"
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```
Open your browser and navigate to:
```text
http://localhost:5173/
```

### 4. Build for production
```bash
npm run build
```
The compiled, minified bundle will be generated in the `dist/` directory.

### 5. Preview production build
```bash
npm run preview
```

---

##  Automated Testing

A comprehensive suite of **39 automated tests** covering game geometry, rules, movement, turn management, captures, victory states, scoreboard, and UI components is included.

Run all tests:
```bash
npm test
```

### Test Coverage Highlights:
- **Board Layouts**: Verifies 15×15 grid dimensions, 52-cell continuous loop, 72-cell 6-sector loop, start coordinates, and 5-cell home lanes.
- **Movement Engine**: Enforces release on 6, step advancement, exact home finish, overshoot prohibition, and legal move calculations.
- **Captures**: Validates enemy piece capture, safe square immunity (starts & stars), and non-capture of friendly pieces.
- **Turn Manager**: Validates standard rotation, bonus rolls on 6, bonus rolls on capture/finish, auto-pass on no moves, and 3-sixes penalty.
- **Win Condition**: Detects when 4 pieces reach the finish and triggers `GAME_OVER`.
- **Scoreboard & Undo**: Verifies `+1`, `-1` (non-negative floor), reset, and complete state restoration on undo.
- **UI Components**: Validates Header, Dice, PlayerCard, Setup Modal, Rules Modal, Settings, ClassicBoard, and full App mount.

---

##  Official Game Rules

1. **Entering the Board**: Each player starts with 4 pieces in base. Rolling a **6** allows a piece to leave base and occupy the starting square.
2. **Clockwise Movement**: Pieces move clockwise along the perimeter track based on the dice value.
3. **Safe Squares**: Starting squares and star squares (★) are safe. Pieces on safe squares cannot be captured.
4. **Captures**: Landing on an opponent piece on an unprotected track square captures it, sending it back to base and granting an extra turn.
5. **Home Lane**: After completing the track loop, pieces turn into their player-colored home lane.
6. **Exact Finish**: Entering the center finish requires an exact dice roll. Overshooting is prohibited.
7. **Winning**: The first player to finish all 4 pieces wins the game.


