# Graph Report - CozyCorner  (2026-12-23)

## Corpus Check
- 80 files · ~28,654 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 448 nodes · 1355 edges · 16 communities (15 shown, 1 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 24 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `054b5441`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- room.ts
- PlayScreen.tsx
- ChessGame.tsx
- Hero.tsx
- play
- compilerOptions
- ConnectFourGame.tsx
- BattleshipGame.tsx
- other
- trophies.ts
- The Little Game Room
- CheckersGame.tsx
- GameTable
- DotsGame.tsx

## God Nodes (most connected - your core abstractions)
1. `Seat` - 34 edges
2. `other()` - 34 edges
3. `play()` - 33 edges
4. `GameTable()` - 30 edges
5. `react` - 27 edges
6. `useGame()` - 24 edges
7. `TurnState` - 24 edges
8. `usePlayers()` - 22 edges
9. `Avatar()` - 20 edges
10. `useRoom()` - 19 edges

## Surprising Connections (you probably didn't know these)
- `longest()` --calls--> `streaks()`  [EXTRACTED]
  src/lib/trophies.ts → src/lib/scores.ts
- `setRoom()` --indirect_call--> `room()`  [INFERRED]
  src/lib/room.ts → src/lib/scores.test.ts
- `Home()` --calls--> `Scoreboard()`  [EXTRACTED]
  src/app/(room)/page.tsx → src/components/room/Scoreboard.tsx
- `Home()` --calls--> `Trophies()`  [EXTRACTED]
  src/app/(room)/page.tsx → src/components/room/Trophies.tsx
- `Setup()` --calls--> `GameArt()`  [EXTRACTED]
  src/components/play/PlayScreen.tsx → src/components/art/GameArt.tsx

## Import Cycles
- None detected.

## Communities (16 total, 1 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.06
Nodes (39): eslintConfig, dependencies, chess.js@^1.4.0, framer-motion@^15.0.3, lucide-react@^1.96.0, next@16.5.3, react@19.3.1, react-dom@19.3.1 (+31 more)

### Community 1 - "room.ts"
Cohesion: 0.08
Nodes (43): lucide-react, react, RoomLayout(), FACES, SWEATERS, finish(), Header(), LINKS (+35 more)

### Community 2 - "PlayScreen.tsx"
Cohesion: 0.14
Nodes (24): framer-motion, PlayPage(), Avatar(), CoinToss(), Choice(), GameOver(), Pill(), PlayScreen() (+16 more)

### Community 3 - "ChessGame.tsx"
Cohesion: 0.13
Nodes (22): Captured(), ChessGame(), commit(), pieceOn(), tap(), Moves(), NAMES, PROMOTIONS (+14 more)

### Community 4 - "Hero.tsx"
Cohesion: 0.08
Nodes (35): nextConfig, next, body, display, metadata, viewport, NotFound(), dynamicParams (+27 more)

### Community 5 - "play"
Cohesion: 0.11
Nodes (27): toss(), useGame(), tap(), drop(), add(), submit(), createMemory(), flipCard() (+19 more)

### Community 6 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 7 - "ConnectFourGame.tsx"
Cohesion: 0.17
Nodes (17): Buddy(), HeroScene(), Mug(), NameCard(), COLOURS, EMBLEMS, Token(), player() (+9 more)

### Community 8 - "BattleshipGame.tsx"
Cohesion: 0.22
Nodes (24): Battle(), BattleshipGame(), cellName(), CELLS, Harbour(), rotate(), tap(), isUpright() (+16 more)

### Community 9 - "other"
Cohesion: 0.10
Nodes (39): Props, PassDevice(), SQUARE_BOARD, Table, useTable(), BattleState, ConnectFourState, DotsState (+31 more)

### Community 10 - "trophies.ts"
Cohesion: 0.15
Nodes (14): EMBLEMS, TrophyCup(), Over, Trophies(), BOARDS, Hue, parseRoom(), earnedTrophies() (+6 more)

### Community 11 - "The Little Game Room"
Cohesion: 0.40
Nodes (4): Adding a game, How it's organised, Play, The Little Game Room

### Community 13 - "CheckersGame.tsx"
Cohesion: 0.23
Nodes (13): CheckersGame(), CheckersMove, CheckersState, createCheckers(), isDark(), legalMoves(), movesFor(), Piece (+5 more)

### Community 14 - "GameTable"
Cohesion: 0.28
Nodes (13): GameTable(), Cells, count(), createReversi(), DIRECTIONS, flipsFor(), judge(), placeDisc() (+5 more)

### Community 15 - "DotsGame.tsx"
Cohesion: 0.41
Nodes (11): Boxes(), DotsGame(), cell(), draw(), createDots(), drawLine(), horizontal(), sides() (+3 more)

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `room.ts` to `package.json`, `PlayScreen.tsx`, `ChessGame.tsx`, `Hero.tsx`, `play`, `ConnectFourGame.tsx`, `BattleshipGame.tsx`, `other`, `trophies.ts`, `CheckersGame.tsx`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06155632984901278 - nodes in this community are weakly interconnected._
- **Why does `next` connect `Hero.tsx` to `package.json`, `room.ts`, `PlayScreen.tsx`, `trophies.ts`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Should `room.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08365384615384615 - nodes in this community are weakly interconnected._
- **Why does `other()` connect `other` to `room.ts`, `PlayScreen.tsx`, `ChessGame.tsx`, `play`, `ConnectFourGame.tsx`, `BattleshipGame.tsx`, `CheckersGame.tsx`, `GameTable`, `DotsGame.tsx`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Should `PlayScreen.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `ChessGame.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13118279569892474 - nodes in this community are weakly interconnected._