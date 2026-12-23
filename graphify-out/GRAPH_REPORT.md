# Graph Report - CozyCorner  (2026-12-23)

## Corpus Check
- 140 files · ~66,143 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 826 nodes · 2703 edges · 33 communities (32 shown, 1 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 63 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `25d2c465`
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
- ConnectFourGame.tsx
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
- app/layout.tsx
- Seat
- GameTable
- sound.ts
- SosGame.tsx
- Avatar.tsx
- DuelGame.tsx
- GameTable.tsx
- CategoriesGame.tsx
- nine-mens-morris/logic.ts
- trivia-duel/logic.ts
- Scoreboard.tsx
- useRoom
- [game]/page.tsx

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
- `Block()` --calls--> `Token()`  [EXTRACTED]
  src/components/art/GameArt.tsx → src/components/art/Token.tsx
- `go()` --indirect_call--> `playBackgammon()`  [INFERRED]
  src/games/backgammon/logic.test.ts → src/games/backgammon/logic.ts
- `go()` --indirect_call--> `playCategories()`  [INFERRED]
  src/games/categories/logic.test.ts → src/games/categories/logic.ts
- `hide()` --calls--> `other()`  [EXTRACTED]
  src/games/guess-who/GuessWhoGame.tsx → src/games/types.ts
- `GuessWhoState` --inherits--> `TurnState`  [EXTRACTED]
  src/games/guess-who/logic.ts → src/games/types.ts

## Import Cycles
- None detected.

## Communities (33 total, 1 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.06
Nodes (40): eslintConfig, dependencies, chess.js@^1.4.0, framer-motion@^15.0.3, lucide-react@^1.96.0, next@16.5.3, react@19.3.1, react-dom@19.3.1 (+32 more)

### Community 1 - "room.ts"
Cohesion: 0.22
Nodes (18): finish(), PlayersDialog(), addMember(), addResult(), editMember(), EMPTY_ROOM, getRoom(), listeners (+10 more)

### Community 2 - "PlayScreen.tsx"
Cohesion: 0.18
Nodes (18): Avatar(), CoinToss(), Choice(), GameOver(), Pill(), RowsPicker(), Setup(), between() (+10 more)

### Community 3 - "ChessGame.tsx"
Cohesion: 0.13
Nodes (22): Captured(), ChessGame(), commit(), pieceOn(), tap(), Moves(), NAMES, PROMOTIONS (+14 more)

### Community 4 - "EightsGame.tsx"
Cohesion: 0.21
Nodes (23): EightsGame(), put(), canDraw(), canPass(), createEights(), EightsMove, EightsState, fits() (+15 more)

### Community 5 - "BoxGame.tsx"
Cohesion: 0.22
Nodes (15): BoxGame(), shut(), toggle(), HUES, BoxMove, BoxState, canMake(), createBox() (+7 more)

### Community 6 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 7 - "ConnectFourGame.tsx"
Cohesion: 0.09
Nodes (35): Buddy(), HeroScene(), Mug(), NameCard(), COLOURS, EMBLEMS, Token(), player() (+27 more)

### Community 8 - "BattleshipGame.tsx"
Cohesion: 0.11
Nodes (43): PassDevice(), Battle(), BattleshipGame(), cellName(), CELLS, Harbour(), rotate(), tap() (+35 more)

### Community 9 - "play"
Cohesion: 0.06
Nodes (39): Block(), COVERS, Face(), toss(), useGame(), useTable(), tap(), Card() (+31 more)

### Community 10 - "trophies.ts"
Cohesion: 0.14
Nodes (14): EMBLEMS, Over, BOARDS, Hue, AVATARS, parseRoom(), Room, earnedTrophies() (+6 more)

### Community 11 - "The Little Game Room"
Cohesion: 0.33
Nodes (5): Adding a game, How it's organised, Play, The Little Game Room, Word list

### Community 13 - "CheckersGame.tsx"
Cohesion: 0.21
Nodes (14): CheckersGame(), tap(), CheckersMove, CheckersState, createCheckers(), isDark(), legalMoves(), movesFor() (+6 more)

### Community 14 - "GameTable"
Cohesion: 0.31
Nodes (13): Cells, count(), createReversi(), DIRECTIONS, flipsFor(), judge(), placeDisc(), ReversiState (+5 more)

### Community 15 - "DotsGame.tsx"
Cohesion: 0.41
Nodes (11): Boxes(), DotsGame(), cell(), draw(), createDots(), drawLine(), horizontal(), sides() (+3 more)

### Community 16 - "registry.ts"
Cohesion: 0.16
Nodes (16): nextConfig, next, NotFound(), AllGames(), metadata, HowToPlay(), metadata, GameArt() (+8 more)

### Community 17 - "LudoGame.tsx"
Cohesion: 0.17
Nodes (21): createLudo(), HOME, LudoMove, LudoState, movable(), playLudo(), hit(), SAFE (+13 more)

### Community 18 - "HangmanGame.tsx"
Cohesion: 0.24
Nodes (15): Balloons(), HangmanGame(), HUES, WordForm(), cleanWord(), createHangman(), HangmanMove, HangmanState (+7 more)

### Community 19 - "app/layout.tsx"
Cohesion: 0.29
Nodes (4): body, display, metadata, viewport

### Community 20 - "Seat"
Cohesion: 0.09
Nodes (45): Props, Table, ConnectFourState, DotsState, banked(), createMancala(), isBare(), isOwnPit() (+37 more)

### Community 21 - "GameTable"
Cohesion: 0.10
Nodes (29): GameTable(), SQUARE_BOARD, GomokuGame(), STARS, Stone(), createGomoku(), findLine(), GomokuState (+21 more)

### Community 22 - "sound.ts"
Cohesion: 0.09
Nodes (43): framer-motion, Die(), FACES, PIPS, useDice(), across(), BackgammonGame(), down() (+35 more)

### Community 23 - "SosGame.tsx"
Cohesion: 0.30
Nodes (10): createSos(), Letter, points(), SosState, spelledAt(), write(), writeLetter(), Points() (+2 more)

### Community 24 - "Avatar.tsx"
Cohesion: 0.22
Nodes (3): FACES, SWEATERS, AvatarId

### Community 25 - "DuelGame.tsx"
Cohesion: 0.15
Nodes (25): LetterKeys(), LOOKS, Mark, ROWS, ANSWERS, DICTIONARY, DuelGame(), enter() (+17 more)

### Community 26 - "GameTable.tsx"
Cohesion: 0.24
Nodes (11): lucide-react, react, RoomLayout(), Header(), LINKS, SettingsDialog(), Toggle(), Modal() (+3 more)

### Community 27 - "CategoriesGame.tsx"
Cohesion: 0.21
Nodes (23): CategoriesGame(), Letter(), Sheet(), ALWAYS, bare(), CategoriesMove, CategoriesState, createCategories() (+15 more)

### Community 28 - "nine-mens-morris/logic.ts"
Cohesion: 0.21
Nodes (22): createMorris(), MILLS, millsAt(), MorrisMove, MorrisState, movesFrom(), NEXT_TO, ownerOf() (+14 more)

### Community 29 - "trivia-duel/logic.ts"
Cohesion: 0.21
Nodes (15): TRIVIA_TOPICS, shuffle(), Card, createTrivia(), draw(), playTrivia(), scoreOf(), answer() (+7 more)

### Community 30 - "Scoreboard.tsx"
Cohesion: 0.30
Nodes (9): Scoreboard(), streakName(), memberOf(), Result, champion(), headToHead(), standings(), Streak (+1 more)

### Community 31 - "useRoom"
Cohesion: 0.29
Nodes (9): Home(), TrophyCup(), Featured(), todaysGame(), Hero(), History(), Trophies(), subscribe() (+1 more)

### Community 32 - "[game]/page.tsx"
Cohesion: 0.23
Nodes (10): dynamicParams, generateMetadata(), PlayPage(), Props, PlayScreen(), begin(), rematch(), TableContext (+2 more)

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `other()` connect `BattleshipGame.tsx` to `room.ts`, `PlayScreen.tsx`, `ChessGame.tsx`, `EightsGame.tsx`, `BoxGame.tsx`, `ConnectFourGame.tsx`, `play`, `CheckersGame.tsx`, `GameTable`, `DotsGame.tsx`, `LudoGame.tsx`, `HangmanGame.tsx`, `Seat`, `GameTable`, `sound.ts`, `SosGame.tsx`, `DuelGame.tsx`, `CategoriesGame.tsx`, `nine-mens-morris/logic.ts`, `trivia-duel/logic.ts`, `[game]/page.tsx`?**
  _High betweenness centrality (0.123) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05813953488372093 - nodes in this community are weakly interconnected._
- **Why does `Seat` connect `Seat` to `room.ts`, `PlayScreen.tsx`, `ChessGame.tsx`, `EightsGame.tsx`, `BoxGame.tsx`, `ConnectFourGame.tsx`, `BattleshipGame.tsx`, `play`, `CheckersGame.tsx`, `GameTable`, `DotsGame.tsx`, `LudoGame.tsx`, `HangmanGame.tsx`, `GameTable`, `sound.ts`, `SosGame.tsx`, `Avatar.tsx`, `DuelGame.tsx`, `GameTable.tsx`, `CategoriesGame.tsx`, `nine-mens-morris/logic.ts`, `trivia-duel/logic.ts`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **Should `ChessGame.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13118279569892474 - nodes in this community are weakly interconnected._
- **Why does `play()` connect `play` to `room.ts`, `PlayScreen.tsx`, `ChessGame.tsx`, `EightsGame.tsx`, `BoxGame.tsx`, `ConnectFourGame.tsx`, `BattleshipGame.tsx`, `CheckersGame.tsx`, `GameTable`, `DotsGame.tsx`, `LudoGame.tsx`, `HangmanGame.tsx`, `Seat`, `GameTable`, `sound.ts`, `SosGame.tsx`, `DuelGame.tsx`, `CategoriesGame.tsx`, `nine-mens-morris/logic.ts`, `trivia-duel/logic.ts`, `[game]/page.tsx`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Should `ConnectFourGame.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08787878787878788 - nodes in this community are weakly interconnected._