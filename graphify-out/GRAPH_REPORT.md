# Graph Report - CozyCorner  (2026-12-23)

## Corpus Check
- 98 files · ~37,265 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 542 nodes · 1678 edges · 26 communities (25 shown, 1 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 33 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3bb141da`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- room.ts
- PlayScreen.tsx
- ChessGame.tsx
- registry.ts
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
- [game]/page.tsx
- boards.ts
- app/layout.tsx
- Seat
- GameTable
- MancalaGame.tsx
- SosGame.tsx
- MemoryGame.tsx
- Featured.tsx

## God Nodes (most connected - your core abstractions)
1. `Seat` - 50 edges
2. `play()` - 46 edges
3. `other()` - 44 edges
4. `GameTable()` - 40 edges
5. `TurnState` - 34 edges
6. `useGame()` - 34 edges
7. `react` - 31 edges
8. `usePlayers()` - 26 edges
9. `framer-motion` - 23 edges
10. `Avatar()` - 22 edges

## Surprising Connections (you probably didn't know these)
- `pick()` --calls--> `play()`  [EXTRACTED]
  src/games/mancala/MancalaGame.tsx → src/lib/sound.ts
- `GameOption` --references--> `Options`  [EXTRACTED]
  src/games/registry.ts → src/games/types.ts
- `write()` --calls--> `play()`  [EXTRACTED]
  src/games/sos/SosGame.tsx → src/lib/sound.ts
- `toss()` --calls--> `play()`  [EXTRACTED]
  src/components/play/CoinToss.tsx → src/lib/sound.ts
- `tap()` --calls--> `play()`  [EXTRACTED]
  src/games/checkers/CheckersGame.tsx → src/lib/sound.ts

## Import Cycles
- None detected.

## Communities (26 total, 1 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.06
Nodes (40): eslintConfig, dependencies, chess.js@^1.4.0, framer-motion@^15.0.3, lucide-react@^1.96.0, next@16.5.3, react@19.3.1, react-dom@19.3.1 (+32 more)

### Community 1 - "room.ts"
Cohesion: 0.07
Nodes (50): lucide-react, react, NotFound(), RoomLayout(), Avatar(), FACES, SWEATERS, Pip() (+42 more)

### Community 2 - "PlayScreen.tsx"
Cohesion: 0.17
Nodes (16): CoinToss(), toss(), Choice(), Pill(), RowsPicker(), Setup(), between(), COLOURS (+8 more)

### Community 3 - "ChessGame.tsx"
Cohesion: 0.12
Nodes (23): SQUARE_BOARD, Captured(), ChessGame(), commit(), pieceOn(), tap(), Moves(), NAMES (+15 more)

### Community 4 - "registry.ts"
Cohesion: 0.33
Nodes (6): nextConfig, next, AllGames(), metadata, GameShelf(), SurpriseButton()

### Community 5 - "play"
Cohesion: 0.12
Nodes (25): framer-motion, Die(), FACES, PIPS, useDice(), createNim(), NimMove, sticksLeft() (+17 more)

### Community 6 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 7 - "ConnectFourGame.tsx"
Cohesion: 0.16
Nodes (18): Buddy(), HeroScene(), Mug(), NameCard(), COLOURS, EMBLEMS, Token(), player() (+10 more)

### Community 8 - "BattleshipGame.tsx"
Cohesion: 0.22
Nodes (24): Battle(), BattleshipGame(), cellName(), CELLS, Harbour(), rotate(), tap(), isUpright() (+16 more)

### Community 9 - "MastermindGame.tsx"
Cohesion: 0.19
Nodes (20): PassDevice(), GameOver(), COLOURS, complete(), createMastermind(), feedback(), Guess, PEGS (+12 more)

### Community 10 - "trophies.ts"
Cohesion: 0.21
Nodes (9): Home(), EMBLEMS, TrophyCup(), Over, Trophies(), Hue, longest(), TROPHIES (+1 more)

### Community 11 - "The Little Game Room"
Cohesion: 0.40
Nodes (4): Adding a game, How it's organised, Play, The Little Game Room

### Community 13 - "CheckersGame.tsx"
Cohesion: 0.21
Nodes (14): CheckersGame(), tap(), CheckersMove, CheckersState, createCheckers(), isDark(), legalMoves(), movesFor() (+6 more)

### Community 14 - "GameTable"
Cohesion: 0.25
Nodes (13): useGame(), Cells, count(), createReversi(), DIRECTIONS, flipsFor(), judge(), placeDisc() (+5 more)

### Community 15 - "DotsGame.tsx"
Cohesion: 0.41
Nodes (11): Boxes(), DotsGame(), cell(), draw(), createDots(), drawLine(), horizontal(), sides() (+3 more)

### Community 16 - "registry.ts"
Cohesion: 0.18
Nodes (11): HowToPlay(), metadata, COVERS, GameArt(), Rules(), GameBox(), CATEGORIES, Category (+3 more)

### Community 17 - "[game]/page.tsx"
Cohesion: 0.25
Nodes (9): dynamicParams, generateMetadata(), PlayPage(), Props, PlayScreen(), begin(), rematch(), TableContext (+1 more)

### Community 18 - "boards.ts"
Cohesion: 0.36
Nodes (6): BOARDS, parseRoom(), earnedTrophies(), ids(), noon, room()

### Community 19 - "app/layout.tsx"
Cohesion: 0.29
Nodes (4): body, display, metadata, viewport

### Community 20 - "Seat"
Cohesion: 0.12
Nodes (33): Table, useTable(), BattleState, ConnectFourState, DotsState, MastermindState, NimState, ReversiState (+25 more)

### Community 21 - "GameTable"
Cohesion: 0.17
Nodes (16): GameTable(), GomokuGame(), STARS, Stone(), createGomoku(), findLine(), GomokuState, placeStone() (+8 more)

### Community 22 - "MancalaGame.tsx"
Cohesion: 0.24
Nodes (15): banked(), createMancala(), isBare(), isOwnPit(), MancalaState, PITS, sow(), storeOf() (+7 more)

### Community 23 - "SosGame.tsx"
Cohesion: 0.30
Nodes (10): createSos(), Letter, points(), SosState, spelledAt(), write(), writeLetter(), Points() (+2 more)

### Community 24 - "MemoryGame.tsx"
Cohesion: 0.32
Nodes (10): createMemory(), flipCard(), MemoryMove, MemoryState, pairsWon(), deck(), HUES, MemoryGame() (+2 more)

### Community 25 - "Featured.tsx"
Cohesion: 0.60
Nodes (4): Featured(), todaysGame(), noop(), useHydrated()

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Seat` connect `Seat` to `room.ts`, `PlayScreen.tsx`, `ChessGame.tsx`, `play`, `ConnectFourGame.tsx`, `BattleshipGame.tsx`, `MastermindGame.tsx`, `CheckersGame.tsx`, `GameTable`, `DotsGame.tsx`, `GameTable`, `MancalaGame.tsx`, `SosGame.tsx`, `MemoryGame.tsx`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05813953488372093 - nodes in this community are weakly interconnected._
- **Why does `other()` connect `MastermindGame.tsx` to `room.ts`, `PlayScreen.tsx`, `ChessGame.tsx`, `play`, `ConnectFourGame.tsx`, `BattleshipGame.tsx`, `CheckersGame.tsx`, `GameTable`, `DotsGame.tsx`, `[game]/page.tsx`, `Seat`, `GameTable`, `MancalaGame.tsx`, `SosGame.tsx`, `MemoryGame.tsx`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Should `room.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07423423423423424 - nodes in this community are weakly interconnected._
- **Why does `react` connect `room.ts` to `package.json`, `PlayScreen.tsx`, `ChessGame.tsx`, `play`, `ConnectFourGame.tsx`, `BattleshipGame.tsx`, `MastermindGame.tsx`, `CheckersGame.tsx`, `registry.ts`, `boards.ts`, `Seat`, `SosGame.tsx`, `MemoryGame.tsx`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Should `ChessGame.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Should `play` be split into smaller, more focused modules?**
  _Cohesion score 0.11932773109243698 - nodes in this community are weakly interconnected._