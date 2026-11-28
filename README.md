# Ludo Master — Complete 2 to 4 Player Casual Board Game

A complete, production-quality, responsive single-page web implementation of the classic casual board game **Ludo**, architected with **React 18**, **Vite**, and **Web Audio API**.

Supports **2, 3, and 4 local players** on the same device with the traditional **Classic 15×15** Ludo board:
- Traditional 15×15 coordinate grid with 4 home bases, 52 continuous track cells, 4 safe starting squares, 4 safe star spots, 4 colored home lanes, and center finish.

---

## Screenshots

### 1. Main Game Interface
Complete overview of the desktop interface featuring the 15×15 board, active turn banner, four player scorecards with clean numeric scoring, 3D animated dice panel, and real-time activity ledger without any removed controls.

![Main Game Interface](docs/screenshots/main-game.png)

### 2. Classic 15×15 Game Board
High-resolution view of the mathematical 15×15 grid layout with colored home bases (Red, Blue, Green, Yellow), 52 perimeter track cells, safe star squares, colored home columns, and center finish.

![Classic 15x15 Game Board](docs/screenshots/game-board.png)

### 3. Player Scoreboard (Updated)
Clean, minimal player scorecards displaying player identity, avatar, piece distribution across Base, Board, and Home, and real-time automated score tracking. Reflects all UI modifications: no Undo button, no Reset Scores button, no plus/minus adjustment controls, and no sound controls.

![Updated Player Scoreboard](docs/screenshots/player-scoreboard-updated.png)

### 4. Dice and Game Controls
Dedicated dice rolling section showing current turn status, 3D animated dice cube, and the primary roll action button with touch-friendly dimensions.

![Dice and Game Controls](docs/screenshots/dice-controls.png)

### 5. Coin Movement Animation
Pawns visibly hopping along their path with a parabolic elevation arc and natural landing squash-and-stretch during cell-to-cell movement across the board.

![Coin Movement Animation](docs/screenshots/coin-animation.png)

### 6. Player Setup Screen
Configuration modal enabling selection between 2, 3, and 4 players with custom player names and avatar selection before match start.

![New Game Setup Modal](docs/screenshots/player-setup.png)

### 7. Responsive Mobile View
Optimized vertical layout designed for mobile devices and tablets, maintaining touch targets of at least 44px without horizontal overflow.

![Responsive Mobile Layout](docs/screenshots/mobile-view.png)

---

## Score Changes During Gameplay

Demonstration of genuine in-game score updates governed by the automated scoring engine (+10 points for reaching home, -5 points when captured).

### Score Increase: Reaching the Center Finish (+10 Points)
Awarded once per piece when it successfully navigates the colored home lane and transitions into the center finish.

#### Scoreboard Before Score Increase
Player 1 piece is poised on the final home lane step (step 55) with a rolled 1, ready to enter the center finish. Score is currently 0.

![Score Before Increase](docs/screenshots/score-before-increase.png)

#### Scoreboard After Score Increase
The piece enters the center finish. Player 1 score immediately updates to 10 points (+10), verified by the activity ledger event "Player 1's piece reached home: +10".

![Score After Increase](docs/screenshots/score-after-increase.png)

### Score Decrease: Piece Capture on Unprotected Square (-5 Points)
Deducted from the owner of a piece whenever it is landed upon by an opponent piece on a non-safe track cell and sent back to base.

#### Scoreboard Before Score Decrease
Player 1 rolls a 2 targeting an opponent piece (Player 2) located on an unprotected track square. Both player scores are at 0.

![Score Before Decrease](docs/screenshots/score-before-decrease.png)

#### Scoreboard After Score Decrease
Player 1 captures the opponent piece, sending it back to base. Player 2 score is immediately deducted by 5 points (-5, highlighted in red), verified by the activity ledger event "Player 2 piece captured: -5".

![Score After Decrease](docs/screenshots/score-after-decrease.png)

---

## Winning State and Final Score

### Champion Victory Announcement
Displayed when a player successfully brings all 4 pieces to the center finish. The victory dialog presents the champion's name, trophy badge, completion statistics (4 / 4 pieces finished), and the final match score visible on the scoreboard.

![Winning Screen and Final Score](docs/screenshots/winning-screen-final-score.png)

---

## Key Features

- **Multi-Player Support (2 to 4 Players)**:
  - Supports 2, 3, or 4 local players.
  - Interactive **New Game Setup Modal** to configure player counts (2, 3, or 4), custom names, and avatars.
  - Classic 15×15 board engine with Red, Blue, Green, and Yellow houses.
- **Complete Ludo Rules and Game Mechanics**:
  - **Coin Jumping Animation**: Smooth, polished step-by-step upward arc animation as coins hop across cells, landing with natural squash-and-stretch.
  - **Base Release**: Pieces require a roll of **6** to enter the track from their home pocket.
  - **Legal Move Highlighter**: Eligible pieces glow and pulse when a valid move is available.
  - **Captures**: Landing on an opponent piece on a non-safe track square captures it, sending it back to base and awarding an extra turn.
  - **Safe Squares**: Starting squares and star-marked squares provide complete immunity against captures.
  - **Home Lanes and Exact Finish**: Dedicated colored lanes leading inward; center finish requires an exact dice roll without overshooting.
  - **Extra Turns**: Earned on rolling a 6, capturing an opponent piece, or finishing a piece in the center.
  - **Consecutive Sixes Rule**: Rolling 3 consecutive 6s forfeits the turn to prevent infinite rolls.
- **Automatic Scoring Engine and Clean Scoreboard**:
  - **+10 Points**: Awarded to a player each time one of their pieces reaches home (transition to finished, once per piece).
  - **-5 Points**: Deducted from a player each time one of their pieces is captured by an opponent piece.
  - Minimal, clean scorecard displaying real-time player scores.
- **Interactive 3D-Styled Dice Panel**:
  - Realistic randomized dice roll (1–6) with shake and roll animation.
- **Snapshot-Based State Engine**:
  - Pure state reducer maintaining immutable game state snapshots across turns, dice rolls, captures, finishes, and scores.
- **Synthesized Web Audio Engine**:
  - Built-in audio effects using the Web Audio API without external audio files:
    - Dice rattle and roll
    - Soft piece step chime
    - Impact capture sound
    - Cheerful home lane finish chime
    - Triumphant victory fanfare
  - Persistent audio mute/unmute toggle saved to `localStorage`.
- **Game History and Activity Feed**:
  - Real-time scrollable log with color indicators, timestamps, and event badges (rolls, moves, captures, finishes, winners).
- **Responsive and Modern Design**:
  - Desktop 3-column layout (Scoreboard | Board | Dice & History).
  - Tablet and Mobile layouts with touch targets >= 44px and no horizontal scrolling.
  - Polished color palette: Red (`#EF4444`), Blue (`#3B82F6`), Green (`#22C55E`), Yellow (`#FACC15`), Purple (`#A855F7`), Orange (`#F97316`).

---

## Technology Stack

- **Frontend Framework**: [React 18](https://react.dev/)
- **Build Tool**: [Vite 6](https://vitejs.dev/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Audio**: Web Audio API (Synthesizers, Gain Nodes, Biquad Envelopes)
- **Celebration Effects**: Canvas Confetti
- **Testing Framework**: [Vitest](https://vitest.dev/) + React Testing Library + JSDOM
- **Styling**: Vanilla Modern CSS (CSS Grid, Flexbox, CSS Variables, SVG)

---

## Project Structure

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
│   │   ├── GameStatus.jsx       # Turn indicator banner and status messages
│   │   ├── RecentMoves.jsx      # Activity feed of game events
│   │   ├── RulesModal.jsx       # Rules explanation modal
│   │   ├── SettingsModal.jsx    # Configurable game rules toggles
│   │   ├── WinnerModal.jsx      # Champion victory celebration modal
│   │   └── ConfirmModal.jsx     # Destructive action confirmation dialog
│   │
│   ├── game/
│   │   ├── constants.js         # Color configurations, states, rules defaults, player presets
│   │   ├── boardLayouts.js      # 15x15 grid mapping, coordinate loops, validation
│   │   ├── movement.js          # Base release, step calculation, overshoot prevention, legal moves
│   │   ├── captures.js          # Capture detection and safe zone immunity
│   │   ├── turnManager.js       # Turn rotation, extra turns, and 3-sixes penalty
│   │   ├── gameReducer.js       # Pure state reducer managing all actions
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
│   │   ├── board.css            # 15x15 grid, cells, pawns, pulse glow, jumping animation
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

## How to Install and Run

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

## Automated Testing

A comprehensive suite of **52 automated tests** covering game geometry, rules, movement, turn management, captures, victory states, scoreboard, and UI components is included.

Run all tests:
```bash
npm test
```

### Test Coverage Highlights:
- **Board Layouts**: Verifies 15×15 grid dimensions, 52-cell continuous loop, start coordinates, and 5-cell home lanes.
- **Movement Engine**: Enforces release on 6, step advancement, exact home finish, overshoot prohibition, and legal move calculations.
- **Captures**: Validates enemy piece capture, safe square immunity (starts and stars), and non-capture of friendly pieces.
- **Turn Manager**: Validates standard rotation, bonus rolls on 6, bonus rolls on capture/finish, auto-pass on no moves, and 3-sixes penalty.
- **Win Condition**: Detects when 4 pieces reach the finish and triggers `GAME_OVER`.
- **Scoreboard**: Verifies automatic scoring (+10 home finish, -5 capture deduction), reset scores, and score state persistence.
- **UI Components**: Validates Header, Dice, PlayerCard, Setup Modal, Rules Modal, Settings, ClassicBoard, and full App mount.

---

## Official Game Rules

1. **Entering the Board**: Each player starts with 4 pieces in base. Rolling a **6** allows a piece to leave base and occupy the starting square.
2. **Clockwise Movement**: Pieces move clockwise along the perimeter track based on the dice value.
3. **Safe Squares**: Starting squares and star-marked squares are safe. Pieces on safe squares cannot be captured.
4. **Captures**: Landing on an opponent piece on an unprotected track square captures it, sending it back to base and granting an extra turn.
5. **Home Lane**: After completing the track loop, pieces turn into their player-colored home lane.
6. **Exact Finish**: Entering the center finish requires an exact dice roll. Overshooting is prohibited.
7. **Winning**: The first player to finish all 4 pieces wins the game.
