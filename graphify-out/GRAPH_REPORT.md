# Graph Report - CozyCorner  (2026-12-23)

## Corpus Check
- 50 files · ~15,057 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 288 nodes · 738 edges · 13 communities (12 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 8 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d8a1365c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- room.ts
- PlayScreen.tsx
- ChessGame.tsx
- Hero.tsx
- Avatar.tsx
- compilerOptions
- ConnectFourGame.tsx
- Scoreboard.tsx
- table.ts
- app/layout.tsx
- The Little Game Room

## God Nodes (most connected - your core abstractions)
1. `react` - 21 edges
2. `useRoom()` - 17 edges
3. `compilerOptions` - 16 edges
4. `Seat` - 15 edges
5. `next` - 15 edges
6. `GameTable()` - 14 edges
7. `PlayersDialog()` - 14 edges
8. `ChessGame()` - 14 edges
9. `Avatar()` - 13 edges
10. `play()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `setRoom()` --indirect_call--> `room()`  [INFERRED]
  src/lib/room.ts → src/lib/scores.test.ts
- `drop()` --calls--> `play()`  [EXTRACTED]
  src/games/connect-4/ConnectFourGame.tsx → src/lib/sound.ts
- `HeroScene()` --calls--> `usePlayers()`  [EXTRACTED]
  src/components/art/HeroScene.tsx → src/lib/room.ts
- `Hero()` --calls--> `HeroScene()`  [EXTRACTED]
  src/components/room/Hero.tsx → src/components/art/HeroScene.tsx
- `Props` --references--> `TurnState`  [EXTRACTED]
  src/components/play/GameTable.tsx → src/games/types.ts

## Import Cycles
- None detected.

## Communities (13 total, 1 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.06
Nodes (40): eslintConfig, dependencies, chess.js@^1.4.0, framer-motion@^15.0.3, lucide-react@^1.96.0, next@16.5.3, react@19.3.1, react-dom@19.3.1 (+32 more)

### Community 1 - "room.ts"
Cohesion: 0.13
Nodes (31): lucide-react, react, RoomLayout(), GameTable(), finish(), useTable(), Header(), LINKS (+23 more)

### Community 2 - "PlayScreen.tsx"
Cohesion: 0.09
Nodes (34): dynamicParams, generateMetadata(), PlayPage(), Props, Avatar(), CoinToss(), toss(), Choice() (+26 more)

### Community 3 - "ChessGame.tsx"
Cohesion: 0.13
Nodes (23): Captured(), ChessGame(), commit(), pieceOn(), tap(), Moves(), NAMES, PROMOTIONS (+15 more)

### Community 4 - "Hero.tsx"
Cohesion: 0.16
Nodes (18): nextConfig, next, NotFound(), AllGames(), metadata, HowToPlay(), metadata, Home() (+10 more)

### Community 5 - "Avatar.tsx"
Cohesion: 0.14
Nodes (11): FACES, Buddy(), SWEATERS, HeroScene(), Mug(), NameCard(), COLOURS, EMBLEMS (+3 more)

### Community 6 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 7 - "ConnectFourGame.tsx"
Cohesion: 0.24
Nodes (11): useGame(), cellBox, ConnectFourGame(), drop(), COLS, createConnectFour(), dropDisc(), landing() (+3 more)

### Community 8 - "Scoreboard.tsx"
Cohesion: 0.25
Nodes (12): Scoreboard(), streakName(), Member, memberOf(), Result, Room, champion(), headToHead() (+4 more)

### Community 9 - "table.ts"
Cohesion: 0.26
Nodes (12): Props, Table, ConnectFourState, CATEGORIES, Category, GameInfo, GameOption, Hue (+4 more)

### Community 10 - "app/layout.tsx"
Cohesion: 0.29
Nodes (4): body, display, metadata, viewport

### Community 11 - "The Little Game Room"
Cohesion: 0.40
Nodes (4): Adding a game, How it's organised, Play, The Little Game Room

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `room.ts` to `package.json`, `PlayScreen.tsx`, `ChessGame.tsx`, `Hero.tsx`, `Avatar.tsx`, `ConnectFourGame.tsx`, `Scoreboard.tsx`, `table.ts`?**
  _High betweenness centrality (0.123) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `useRoom()` (e.g. with `getRoom()` and `subscribe()`) actually correct?**
  _`useRoom()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06090808416389812 - nodes in this community are weakly interconnected._
- **Why does `next` connect `Hero.tsx` to `package.json`, `room.ts`, `PlayScreen.tsx`, `app/layout.tsx`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
- **Should `room.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1289198606271777 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `room.ts` to `package.json`, `PlayScreen.tsx`, `ChessGame.tsx`, `Hero.tsx`, `Scoreboard.tsx`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Should `PlayScreen.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08943089430894309 - nodes in this community are weakly interconnected._