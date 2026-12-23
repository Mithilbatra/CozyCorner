# Graph Report - CozyCorner  (2026-12-23)

## Corpus Check
- 116 files · ~49,255 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 667 nodes · 2138 edges · 27 communities (26 shown, 1 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 44 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1422f324`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- room.ts
- PlayScreen.tsx
- ChessGame.tsx
- EightsGame.tsx
- play
- compilerOptions
- ConnectFourGame.tsx
- BattleshipGame.tsx
- MastermindGame.tsx
- trophies.ts
- The Little Game Room
- CheckersGame.tsx
- GameTable
- DotsGame.tsx
- registry.ts
- LudoGame.tsx
- HangmanGame.tsx
- app/layout.tsx
- Seat
- GameTable
- MancalaGame.tsx
- SosGame.tsx
- MemoryGame.tsx
- PentagoGame.tsx
- GameTable.tsx

## God Nodes (most connected - your core abstractions)
1. `Seat` - 63 edges
2. `play()` - 61 edges
3. `other()` - 60 edges
4. `GameTable()` - 50 edges
5. `TurnState` - 44 edges
6. `useGame()` - 44 edges
7. `react` - 36 edges
8. `usePlayers()` - 34 edges
9. `framer-motion` - 28 edges
10. `vitest` - 26 edges

## Surprising Connections (you probably didn't know these)
- `pick()` --calls--> `play()`  [EXTRACTED]
  src/games/mancala/MancalaGame.tsx → src/lib/sound.ts
- `flip()` --calls--> `play()`  [EXTRACTED]
  src/games/memory-match/MemoryGame.tsx → src/lib/sound.ts
- `PigGame()` --indirect_call--> `createPig()`  [INFERRED]
  src/games/pig-dice/PigGame.tsx → src/games/pig-dice/logic.ts
- `PigGame()` --indirect_call--> `playPig()`  [INFERRED]
  src/games/pig-dice/PigGame.tsx → src/games/pig-dice/logic.ts
- `drop()` --calls--> `play()`  [EXTRACTED]
  src/games/connect-4/ConnectFourGame.tsx → src/lib/sound.ts

## Import Cycles
- None detected.

## Communities (27 total, 1 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.06
Nodes (40): eslintConfig, dependencies, chess.js@^1.4.0, framer-motion@^15.0.3, lucide-react@^1.96.0, next@16.5.3, react@19.3.1, react-dom@19.3.1 (+32 more)

### Community 1 - "room.ts"
Cohesion: 0.17
Nodes (24): Avatar(), finish(), PlayersDialog(), History(), Scoreboard(), streakName(), addMember(), addResult() (+16 more)

### Community 2 - "PlayScreen.tsx"
Cohesion: 0.14
Nodes (21): dynamicParams, generateMetadata(), PlayPage(), Props, Choice(), GameOver(), Pill(), PlayScreen() (+13 more)

### Community 3 - "ChessGame.tsx"
Cohesion: 0.13
Nodes (22): Captured(), ChessGame(), commit(), pieceOn(), tap(), Moves(), NAMES, PROMOTIONS (+14 more)

### Community 4 - "EightsGame.tsx"
Cohesion: 0.21
Nodes (24): EightsGame(), put(), canDraw(), canPass(), createEights(), EightsMove, EightsState, fits() (+16 more)

### Community 5 - "play"
Cohesion: 0.07
Nodes (46): framer-motion, react, CoinToss(), toss(), Die(), FACES, PIPS, useDice() (+38 more)

### Community 6 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 7 - "ConnectFourGame.tsx"
Cohesion: 0.12
Nodes (21): Buddy(), Block(), COVERS, HeroScene(), Mug(), NameCard(), COLOURS, EMBLEMS (+13 more)

### Community 8 - "BattleshipGame.tsx"
Cohesion: 0.20
Nodes (27): PassDevice(), Battle(), BattleshipGame(), cellName(), CELLS, Harbour(), rotate(), tap() (+19 more)

### Community 9 - "MastermindGame.tsx"
Cohesion: 0.25
Nodes (14): COLOURS, complete(), createMastermind(), feedback(), Guess, PEGS, playPegs(), game() (+6 more)

### Community 10 - "trophies.ts"
Cohesion: 0.11
Nodes (22): EMBLEMS, TrophyCup(), Over, Trophies(), BOARDS, Hue, AVATARS, parseRoom() (+14 more)

### Community 11 - "The Little Game Room"
Cohesion: 0.40
Nodes (4): Adding a game, How it's organised, Play, The Little Game Room

### Community 13 - "CheckersGame.tsx"
Cohesion: 0.23
Nodes (13): CheckersGame(), CheckersMove, CheckersState, createCheckers(), isDark(), legalMoves(), movesFor(), Piece (+5 more)

### Community 14 - "GameTable"
Cohesion: 0.28
Nodes (14): SQUARE_BOARD, Cells, count(), createReversi(), DIRECTIONS, flipsFor(), judge(), placeDisc() (+6 more)

### Community 15 - "DotsGame.tsx"
Cohesion: 0.41
Nodes (11): Boxes(), DotsGame(), cell(), draw(), createDots(), drawLine(), horizontal(), sides() (+3 more)

### Community 16 - "registry.ts"
Cohesion: 0.14
Nodes (22): nextConfig, next, NotFound(), AllGames(), metadata, HowToPlay(), metadata, Home() (+14 more)

### Community 17 - "LudoGame.tsx"
Cohesion: 0.17
Nodes (21): createLudo(), HOME, LudoMove, LudoState, movable(), playLudo(), hit(), SAFE (+13 more)

### Community 18 - "HangmanGame.tsx"
Cohesion: 0.18
Nodes (19): LetterKeys(), LOOKS, Mark, ROWS, Balloons(), HangmanGame(), HUES, WordForm() (+11 more)

### Community 19 - "app/layout.tsx"
Cohesion: 0.29
Nodes (4): body, display, metadata, viewport

### Community 20 - "Seat"
Cohesion: 0.10
Nodes (38): SWEATERS, Props, Table, DotsState, MastermindState, NimState, createPig(), PigMove (+30 more)

### Community 21 - "GameTable"
Cohesion: 0.13
Nodes (20): GameTable(), useGame(), useTable(), GomokuGame(), STARS, Stone(), createGomoku(), findLine() (+12 more)

### Community 22 - "MancalaGame.tsx"
Cohesion: 0.24
Nodes (15): banked(), createMancala(), isBare(), isOwnPit(), MancalaState, PITS, sow(), storeOf() (+7 more)

### Community 23 - "SosGame.tsx"
Cohesion: 0.33
Nodes (9): createSos(), Letter, points(), SosState, spelledAt(), write(), writeLetter(), Points() (+1 more)

### Community 24 - "MemoryGame.tsx"
Cohesion: 0.16
Nodes (12): FACES, createMemory(), flipCard(), MemoryMove, MemoryState, pairsWon(), deck(), HUES (+4 more)

### Community 25 - "PentagoGame.tsx"
Cohesion: 0.19
Nodes (17): boardOf(), createPentago(), fives(), LINES, PentagoMove, PentagoState, playPentago(), positionOf() (+9 more)

### Community 26 - "GameTable.tsx"
Cohesion: 0.24
Nodes (10): lucide-react, RoomLayout(), Header(), LINKS, SettingsDialog(), Toggle(), Modal(), Props (+2 more)

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Seat` connect `Seat` to `room.ts`, `PlayScreen.tsx`, `ChessGame.tsx`, `EightsGame.tsx`, `play`, `ConnectFourGame.tsx`, `BattleshipGame.tsx`, `MastermindGame.tsx`, `CheckersGame.tsx`, `GameTable`, `DotsGame.tsx`, `LudoGame.tsx`, `HangmanGame.tsx`, `GameTable`, `MancalaGame.tsx`, `SosGame.tsx`, `MemoryGame.tsx`, `PentagoGame.tsx`, `GameTable.tsx`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05813953488372093 - nodes in this community are weakly interconnected._
- **Why does `other()` connect `BattleshipGame.tsx` to `room.ts`, `PlayScreen.tsx`, `ChessGame.tsx`, `EightsGame.tsx`, `play`, `ConnectFourGame.tsx`, `MastermindGame.tsx`, `CheckersGame.tsx`, `GameTable`, `DotsGame.tsx`, `LudoGame.tsx`, `HangmanGame.tsx`, `Seat`, `GameTable`, `MancalaGame.tsx`, `SosGame.tsx`, `MemoryGame.tsx`, `PentagoGame.tsx`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **Should `PlayScreen.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13666666666666666 - nodes in this community are weakly interconnected._
- **Why does `play()` connect `play` to `room.ts`, `PlayScreen.tsx`, `ChessGame.tsx`, `EightsGame.tsx`, `ConnectFourGame.tsx`, `BattleshipGame.tsx`, `MastermindGame.tsx`, `CheckersGame.tsx`, `GameTable`, `DotsGame.tsx`, `LudoGame.tsx`, `HangmanGame.tsx`, `Seat`, `GameTable`, `MancalaGame.tsx`, `SosGame.tsx`, `MemoryGame.tsx`, `PentagoGame.tsx`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Should `ChessGame.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13118279569892474 - nodes in this community are weakly interconnected._
- **Should `play` be split into smaller, more focused modules?**
  _Cohesion score 0.07401129943502825 - nodes in this community are weakly interconnected._