# Graph Report - CozyCorner  (2026-12-23)

## Corpus Check
- 81 files · ~28,849 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 451 nodes · 1360 edges · 20 communities (19 shown, 1 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 23 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `611c9eb7`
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
- usePlayers
- GameArt.tsx
- [game]/page.tsx
- boards.ts
- app/layout.tsx

## God Nodes (most connected - your core abstractions)
1. `Seat` - 34 edges
2. `other()` - 34 edges
3. `play()` - 33 edges
4. `GameTable()` - 30 edges
5. `react` - 27 edges
6. `TurnState` - 24 edges
7. `useGame()` - 24 edges
8. `usePlayers()` - 22 edges
9. `Avatar()` - 20 edges
10. `useRoom()` - 19 edges

## Surprising Connections (you probably didn't know these)
- `GameOption` --references--> `Options`  [EXTRACTED]
  src/games/registry.ts → src/games/types.ts
- `longest()` --calls--> `streaks()`  [EXTRACTED]
  src/lib/trophies.ts → src/lib/scores.ts
- `NotFound()` --calls--> `Pip()`  [EXTRACTED]
  src/app/not-found.tsx → src/components/art/Pip.tsx
- `Setup()` --calls--> `Pip()`  [EXTRACTED]
  src/components/play/PlayScreen.tsx → src/components/art/Pip.tsx
- `ShelfCorner()` --calls--> `Pip()`  [EXTRACTED]
  src/components/room/GameShelf.tsx → src/components/art/Pip.tsx

## Import Cycles
- None detected.

## Communities (20 total, 1 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.05
Nodes (44): eslintConfig, dependencies, chess.js@^1.4.0, framer-motion@^15.0.3, lucide-react@^1.96.0, next@16.5.3, react@19.3.1, react-dom@19.3.1 (+36 more)

### Community 1 - "room.ts"
Cohesion: 0.10
Nodes (42): lucide-react, react, NotFound(), RoomLayout(), Pip(), finish(), Header(), LINKS (+34 more)

### Community 2 - "PlayScreen.tsx"
Cohesion: 0.19
Nodes (17): Choice(), Over, Pill(), RowsPicker(), Setup(), Table, TableContext, GameInfo (+9 more)

### Community 3 - "ChessGame.tsx"
Cohesion: 0.13
Nodes (22): Captured(), ChessGame(), commit(), pieceOn(), tap(), Moves(), NAMES, PROMOTIONS (+14 more)

### Community 4 - "registry.ts"
Cohesion: 0.22
Nodes (11): nextConfig, next, AllGames(), metadata, GameBox(), GameShelf(), ShelfCorner(), SurpriseButton() (+3 more)

### Community 5 - "play"
Cohesion: 0.08
Nodes (38): toss(), GameTable(), SQUARE_BOARD, useGame(), useTable(), tap(), drop(), add() (+30 more)

### Community 6 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 7 - "ConnectFourGame.tsx"
Cohesion: 0.17
Nodes (17): Buddy(), HeroScene(), Mug(), NameCard(), COLOURS, EMBLEMS, Token(), player() (+9 more)

### Community 8 - "BattleshipGame.tsx"
Cohesion: 0.21
Nodes (25): Battle(), BattleshipGame(), cellName(), CELLS, Harbour(), rotate(), tap(), isUpright() (+17 more)

### Community 9 - "MastermindGame.tsx"
Cohesion: 0.25
Nodes (14): COLOURS, complete(), createMastermind(), feedback(), Guess, PEGS, playPegs(), game() (+6 more)

### Community 10 - "trophies.ts"
Cohesion: 0.21
Nodes (10): Home(), EMBLEMS, TrophyCup(), History(), Trophies(), Hue, Room, longest() (+2 more)

### Community 11 - "The Little Game Room"
Cohesion: 0.40
Nodes (4): Adding a game, How it's organised, Play, The Little Game Room

### Community 13 - "CheckersGame.tsx"
Cohesion: 0.23
Nodes (13): CheckersGame(), CheckersMove, CheckersState, createCheckers(), isDark(), legalMoves(), movesFor(), Piece (+5 more)

### Community 14 - "GameTable"
Cohesion: 0.18
Nodes (22): Props, BattleState, ConnectFourState, DotsState, MastermindState, NimState, Cells, count() (+14 more)

### Community 15 - "usePlayers"
Cohesion: 0.15
Nodes (19): Avatar(), FACES, SWEATERS, CoinToss(), PassDevice(), GameOver(), Boxes(), DotsGame() (+11 more)

### Community 16 - "GameArt.tsx"
Cohesion: 0.27
Nodes (9): HowToPlay(), metadata, COVERS, GameArt(), Rules(), Featured(), todaysGame(), noop() (+1 more)

### Community 17 - "[game]/page.tsx"
Cohesion: 0.25
Nodes (9): dynamicParams, generateMetadata(), PlayPage(), Props, PlayScreen(), begin(), rematch(), findGame() (+1 more)

### Community 18 - "boards.ts"
Cohesion: 0.36
Nodes (6): BOARDS, parseRoom(), earnedTrophies(), ids(), noon, room()

### Community 19 - "app/layout.tsx"
Cohesion: 0.29
Nodes (4): body, display, metadata, viewport

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `room.ts` to `package.json`, `PlayScreen.tsx`, `ChessGame.tsx`, `registry.ts`, `play`, `ConnectFourGame.tsx`, `BattleshipGame.tsx`, `MastermindGame.tsx`, `CheckersGame.tsx`, `usePlayers`, `GameArt.tsx`, `boards.ts`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05272108843537415 - nodes in this community are weakly interconnected._
- **Why does `next` connect `registry.ts` to `package.json`, `room.ts`, `PlayScreen.tsx`, `GameArt.tsx`, `[game]/page.tsx`, `boards.ts`, `app/layout.tsx`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Should `room.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09717514124293786 - nodes in this community are weakly interconnected._
- **Why does `other()` connect `BattleshipGame.tsx` to `room.ts`, `PlayScreen.tsx`, `ChessGame.tsx`, `play`, `ConnectFourGame.tsx`, `MastermindGame.tsx`, `CheckersGame.tsx`, `GameTable`, `usePlayers`, `[game]/page.tsx`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Should `ChessGame.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13118279569892474 - nodes in this community are weakly interconnected._
- **Should `play` be split into smaller, more focused modules?**
  _Cohesion score 0.08078431372549019 - nodes in this community are weakly interconnected._