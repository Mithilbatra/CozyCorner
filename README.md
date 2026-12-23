# The Little Game Room

A cosy corner of two-player games for one shared screen. Pull up a chair, pick a box off the shelf, take turns.
Everything runs in the browser: no accounts, no server, no internet needed once it's running. Names, scores and
history are kept in `localStorage` on the device you play on.

## Play

```bash
npm install
npm run build
npm start        # http://localhost:3000
```

For development use `npm run dev`. Checks: `npm test`, `npm run typecheck`, `npm run lint`.

## How it's organised

| Where | What |
| --- | --- |
| `src/games/<slug>/logic.ts` | The rules, as pure functions. No React. Tested in `logic.test.ts` beside it. |
| `src/games/<slug>/*Game.tsx` | The board for that game. |
| `src/games/registry.ts` | Name, blurb, rules text, categories and options for every game. |
| `src/components/play/` | The shared table: setup, coin toss, turns, undo, rematch, game over. |
| `src/components/play/dice.tsx` | Dice that tumble, for any game that needs them. The board throws; the rules only see the numbers. |
| `src/components/play/PassDevice.tsx`, `LetterKeys.tsx` | The "pass the screen" step for games with secrets, and the on-screen keyboard for word games. |
| `src/lib/room.ts` | Players, results and settings, saved to `localStorage`. Scores and streaks are derived in `scores.ts`, trophies in `trophies.ts`. |

## Adding a game

1. Write `src/games/my-game/logic.ts` with a `create(first, options)` and a `play(state, move)` function. State must
   include `turn` and `outcome`, and `play` must return the same object when a move isn't allowed.
2. Build the board: call `useGame(create, play)` and render inside `<GameTable>`. Turns, undo, scoring, sounds and the
   victory party come with it.
3. Add it to `registry.ts`, `boards.ts` and `GameArt.tsx`.

## Word list

Word Duel accepts guesses from the [SCOWL](http://wordlist.aspell.net/) word lists. Keep the copyright notice at the top of
`src/games/word-duel/dictionary.ts`.
