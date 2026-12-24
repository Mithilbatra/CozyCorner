# Graph Report - CozyCorner  (2026-12-24)

## Corpus Check
- 140 files · ~67,209 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 830 nodes · 2707 edges · 42 communities (40 shown, 2 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 63 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a70a5d14`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- room.ts
- PlayScreen.tsx
- ChessGame.tsx
- EightsGame.tsx
- BoxGame.tsx
- compilerOptions
- connect-4/logic.ts
- BattleshipGame.tsx
- play
- trophies.ts
- The Little Game Room
- CheckersGame.tsx
- GameTable
- DotsGame.tsx
- registry.ts
- LudoGame.tsx
- HangmanGame.tsx
- MastermindGame.tsx
- rock-paper-scissors/logic.ts
- play
- sound.ts
- SosGame.tsx
- Avatar.tsx
- DuelGame.tsx
- lucide-react
- CategoriesGame.tsx
- nine-mens-morris/logic.ts
- MancalaGame.tsx
- memory-match/logic.ts
- Scoreboard.tsx
- [game]/page.tsx
- vitest
- Seat
- Options
- dependencies
- gomoku/logic.ts
- pig-dice/logic.ts
- ChessGame
- scripts
- ChessPiece.tsx

## God Nodes (most connected - your core abstractions)
1. `other()` - 83 edges
2. `play()` - 78 edges
3. `Seat` - 74 edges
4. `GameTable()` - 62 edges
5. `TurnState` - 56 edges
6. `useGame()` - 56 edges
7. `usePlayers()` - 44 edges
8. `react` - 42 edges
9. `framer-motion` - 34 edges
10. `vitest` - 32 edges

## Surprising Connections (you probably didn't know these)
- `CheckersGame()` --indirect_call--> `createCheckers()`  [INFERRED]
  src/games/checkers/CheckersGame.tsx → src/games/checkers/logic.ts
- `CheckersGame()` --indirect_call--> `playCheckers()`  [INFERRED]
  src/games/checkers/CheckersGame.tsx → src/games/checkers/logic.ts
- `ReversiGame()` --indirect_call--> `createReversi()`  [INFERRED]
  src/games/reversi/ReversiGame.tsx → src/games/reversi/logic.ts
- `ReversiGame()` --indirect_call--> `placeDisc()`  [INFERRED]
  src/games/reversi/ReversiGame.tsx → src/games/reversi/logic.ts
- `LudoGame()` --indirect_call--> `createLudo()`  [INFERRED]
  src/games/ludo/LudoGame.tsx → src/games/ludo/logic.ts

## Import Cycles
- None detected.

## Communities (42 total, 2 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.12
Nodes (22): eslintConfig, devDependencies, eslint@^10, eslint-config-next@16.5.3, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @types/node@^22, @types/react@^19 (+14 more)

### Community 1 - "room.ts"
Cohesion: 0.18
Nodes (20): finish(), PlayersDialog(), SettingsDialog(), Toggle(), Modal(), Props, addMember(), addResult() (+12 more)

### Community 2 - "PlayScreen.tsx"
Cohesion: 0.16
Nodes (21): Avatar(), CoinToss(), toss(), PassDevice(), Choice(), GameOver(), Pill(), RowsPicker() (+13 more)

### Community 3 - "ChessGame.tsx"
Cohesion: 0.20
Nodes (14): NAMES, PROMOTIONS, SQUARES, VALUE, ChessMove, ChessState, createChess(), judge() (+6 more)

### Community 4 - "EightsGame.tsx"
Cohesion: 0.11
Nodes (37): EightsGame(), put(), canDraw(), canPass(), createEights(), EightsMove, EightsState, fits() (+29 more)

### Community 5 - "BoxGame.tsx"
Cohesion: 0.31
Nodes (11): BoxMove, BoxState, canMake(), createBox(), finishTurn(), mayUseOneDie(), playBox(), sum() (+3 more)

### Community 6 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 7 - "connect-4/logic.ts"
Cohesion: 0.27
Nodes (10): ConnectFourGame(), drop(), COLS, ConnectFourState, createConnectFour(), dropDisc(), landing(), ROWS (+2 more)

### Community 8 - "BattleshipGame.tsx"
Cohesion: 0.21
Nodes (25): Battle(), BattleshipGame(), cellName(), CELLS, Harbour(), rotate(), tap(), isUpright() (+17 more)

### Community 9 - "play"
Cohesion: 0.10
Nodes (22): Block(), COVERS, Face(), Card(), GuessWhoGame(), endTurn(), hide(), tap() (+14 more)

### Community 10 - "trophies.ts"
Cohesion: 0.14
Nodes (16): Over, BOARDS, Hue, AVATARS, parseRoom(), Result, Room, headToHead() (+8 more)

### Community 11 - "The Little Game Room"
Cohesion: 0.20
Nodes (9): Adding a game, Credits, Games, Highlights, How it works, Known limits, Run it locally, Screenshots (+1 more)

### Community 13 - "CheckersGame.tsx"
Cohesion: 0.25
Nodes (11): CheckersMove, CheckersState, createCheckers(), legalMoves(), movesFor(), Piece, pieceMoves(), playCheckers() (+3 more)

### Community 14 - "GameTable"
Cohesion: 0.35
Nodes (10): Cells, count(), createReversi(), DIRECTIONS, flipsFor(), judge(), placeDisc(), ReversiState (+2 more)

### Community 15 - "DotsGame.tsx"
Cohesion: 0.33
Nodes (12): Boxes(), DotsGame(), cell(), draw(), createDots(), DotsState, drawLine(), horizontal() (+4 more)

### Community 16 - "registry.ts"
Cohesion: 0.15
Nodes (20): nextConfig, next, AllGames(), metadata, HowToPlay(), metadata, GameArt(), Rules() (+12 more)

### Community 17 - "LudoGame.tsx"
Cohesion: 0.19
Nodes (17): createLudo(), HOME, LudoMove, LudoState, movable(), playLudo(), hit(), SAFE (+9 more)

### Community 18 - "HangmanGame.tsx"
Cohesion: 0.14
Nodes (20): body, display, metadata, viewport, Balloons(), HangmanGame(), guess(), HUES (+12 more)

### Community 19 - "MastermindGame.tsx"
Cohesion: 0.19
Nodes (17): COLOURS, complete(), createMastermind(), feedback(), Guess, MastermindState, PEGS, playPegs() (+9 more)

### Community 20 - "rock-paper-scissors/logic.ts"
Cohesion: 0.18
Nodes (16): FINGERS, HandSign(), WOOL, beats(), createRps(), Hand, HANDS, Round (+8 more)

### Community 21 - "play"
Cohesion: 0.08
Nodes (57): framer-motion, react, COLOURS, EMBLEMS, Token(), Die(), FACES, PIPS (+49 more)

### Community 22 - "sound.ts"
Cohesion: 0.14
Nodes (27): across(), BackgammonGame(), tap(), down(), leftOf(), spot(), BackgammonMove, BackgammonState (+19 more)

### Community 23 - "SosGame.tsx"
Cohesion: 0.40
Nodes (7): createSos(), Letter, points(), SosState, spelledAt(), write(), writeLetter()

### Community 24 - "Avatar.tsx"
Cohesion: 0.17
Nodes (8): FACES, Buddy(), SWEATERS, HeroScene(), Mug(), NameCard(), player(), AvatarId

### Community 25 - "DuelGame.tsx"
Cohesion: 0.15
Nodes (25): LetterKeys(), LOOKS, Mark, ROWS, ANSWERS, DICTIONARY, DuelGame(), enter() (+17 more)

### Community 26 - "lucide-react"
Cohesion: 0.30
Nodes (7): lucide-react, NotFound(), RoomLayout(), Pip(), Header(), LINKS, SoundButton()

### Community 27 - "CategoriesGame.tsx"
Cohesion: 0.21
Nodes (24): CategoriesGame(), Letter(), Sheet(), ALWAYS, bare(), CategoriesMove, CategoriesState, createCategories() (+16 more)

### Community 28 - "nine-mens-morris/logic.ts"
Cohesion: 0.11
Nodes (34): createMorris(), MILLS, millsAt(), MorrisMove, MorrisState, movesFrom(), NEXT_TO, ownerOf() (+26 more)

### Community 29 - "MancalaGame.tsx"
Cohesion: 0.30
Nodes (14): banked(), createMancala(), isBare(), isOwnPit(), PITS, sow(), storeOf(), Banked() (+6 more)

### Community 30 - "memory-match/logic.ts"
Cohesion: 0.33
Nodes (9): createMemory(), flipCard(), MemoryMove, MemoryState, pairsWon(), deck(), MemoryGame(), flip() (+1 more)

### Community 31 - "Scoreboard.tsx"
Cohesion: 0.22
Nodes (15): Home(), EMBLEMS, TrophyCup(), Hero(), History(), Scoreboard(), streakName(), Trophies() (+7 more)

### Community 32 - "[game]/page.tsx"
Cohesion: 0.25
Nodes (9): dynamicParams, generateMetadata(), PlayPage(), Props, PlayScreen(), begin(), rematch(), TableContext (+1 more)

### Community 33 - "vitest"
Cohesion: 0.29
Nodes (6): vitest, createTicTacToe(), LINES, mark(), run(), Store

### Community 34 - "Seat"
Cohesion: 0.27
Nodes (7): Props, GuessWhoState, MancalaState, NimState, TicTacToeState, Seat, TurnState

### Community 35 - "Options"
Cohesion: 0.29
Nodes (8): Table, createNim(), NimMove, sticksLeft(), takeSticks(), nim(), GameOption, Options

### Community 36 - "dependencies"
Cohesion: 0.22
Nodes (9): dependencies, chess.js@^1.4.0, framer-motion@^15.0.3, lucide-react@^1.96.0, next@16.5.3, react@19.3.1, react-dom@19.3.1, chess.js (+1 more)

### Community 37 - "gomoku/logic.ts"
Cohesion: 0.42
Nodes (6): createGomoku(), findLine(), GomokuState, placeStone(), SIZE, race()

### Community 38 - "pig-dice/logic.ts"
Cohesion: 0.39
Nodes (7): createPig(), PigMove, PigState, playPig(), one, play(), two

### Community 39 - "ChessGame"
Cohesion: 0.36
Nodes (7): Captured(), ChessGame(), commit(), pieceOn(), tap(), Moves(), ChessPiece()

### Community 40 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, start, test, typecheck

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `other()` connect `CategoriesGame.tsx` to `room.ts`, `PlayScreen.tsx`, `ChessGame.tsx`, `EightsGame.tsx`, `BoxGame.tsx`, `connect-4/logic.ts`, `BattleshipGame.tsx`, `play`, `CheckersGame.tsx`, `GameTable`, `DotsGame.tsx`, `LudoGame.tsx`, `HangmanGame.tsx`, `MastermindGame.tsx`, `rock-paper-scissors/logic.ts`, `play`, `sound.ts`, `SosGame.tsx`, `DuelGame.tsx`, `nine-mens-morris/logic.ts`, `MancalaGame.tsx`, `memory-match/logic.ts`, `[game]/page.tsx`, `vitest`, `Options`, `gomoku/logic.ts`, `pig-dice/logic.ts`?**
  _High betweenness centrality (0.122) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.11594202898550725 - nodes in this community are weakly interconnected._
- **Why does `Seat` connect `Seat` to `room.ts`, `PlayScreen.tsx`, `ChessGame.tsx`, `EightsGame.tsx`, `BoxGame.tsx`, `connect-4/logic.ts`, `BattleshipGame.tsx`, `play`, `CheckersGame.tsx`, `GameTable`, `DotsGame.tsx`, `LudoGame.tsx`, `HangmanGame.tsx`, `MastermindGame.tsx`, `rock-paper-scissors/logic.ts`, `play`, `sound.ts`, `SosGame.tsx`, `Avatar.tsx`, `DuelGame.tsx`, `CategoriesGame.tsx`, `nine-mens-morris/logic.ts`, `MancalaGame.tsx`, `memory-match/logic.ts`, `vitest`, `Options`, `gomoku/logic.ts`, `pig-dice/logic.ts`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **Should `EightsGame.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1147086031452359 - nodes in this community are weakly interconnected._
- **Why does `play()` connect `play` to `room.ts`, `PlayScreen.tsx`, `ChessGame.tsx`, `EightsGame.tsx`, `connect-4/logic.ts`, `BattleshipGame.tsx`, `play`, `DotsGame.tsx`, `HangmanGame.tsx`, `MastermindGame.tsx`, `sound.ts`, `DuelGame.tsx`, `CategoriesGame.tsx`, `nine-mens-morris/logic.ts`, `MancalaGame.tsx`, `memory-match/logic.ts`, `[game]/page.tsx`, `ChessGame`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Should `play` be split into smaller, more focused modules?**
  _Cohesion score 0.10227272727272728 - nodes in this community are weakly interconnected._