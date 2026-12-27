# The Little Game Room

Twenty-six two-player games for one shared screen, from Chess and Backgammon to Word Duel. Pull up a chair, pick a box off the shelf, take turns.

<p align="center">
  <img src="docs/screenshots/home.jpg" width="100%" alt="The home page: a cat called Mia and a bear called Leo sit at a table with a Connect 4 board between them, under the heading Who's winning today?" />
</p>

It's made for two people on the same sofa with one laptop or tablet. There are no accounts and no server, and it needs no internet once it's running. Names, scores, streaks, trophies and game history stay in the browser on the device you play on.

Built with TypeScript, Next.js 16, React 19, Tailwind CSS and Framer Motion. Chess rules come from chess.js, and tests run on Vitest.

## Highlights

- Every game plays from start to finish, with its own rules, turn prompts, rematch, and win and draw endings.
- Games with secrets have a "pass the screen" step. The hidden cards, ships and words aren't in the page at all until the right player taps through, so there's nothing to peek at.
- The rules are plain functions with no React in them. An illegal move returns the same state, which keeps every board simple and every rule easy to test.
- There are no image or sound files. The artwork is SVG and CSS drawn in code, and the sounds are short notes made with the Web Audio API.
- There's an evening mode, a mute button and support for reduced motion, and the layout adapts from phones to desktops.

## Screenshots

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/backgammon.jpg" alt="Backgammon in mid-game, with the checkers that can move ringed in gold" /><br />Backgammon, with movable checkers glowing</td>
    <td width="50%"><img src="docs/screenshots/guess-who.jpg" alt="Guess Who: a grid of 24 drawn neighbours with eight turned face down" /><br />Guess Who?, eight neighbours ruled out</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/word-duel.jpg" alt="Word Duel: three guesses marked in green, yellow and grey above an on-screen keyboard" /><br />Word Duel, on the fourth guess</td>
    <td width="50%"><img src="docs/screenshots/ludo.jpg" alt="Ludo in mid-game, with two tokens each on the track" /><br />Ludo, for two</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/pass-the-screen.jpg" alt="A card that says Pass the screen to Mia, with a note telling Leo not to peek" /><br />Passing the screen before a secret</td>
    <td width="50%"><img src="docs/screenshots/evening-mode.jpg" alt="Chess on a dark background, with the chosen knight's moves marked" /><br />Chess in evening mode</td>
  </tr>
</table>

## Games

| Game | The idea | Time | You can change |
| --- | --- | --- | --- |
| Chess | Trap the other king | 20–60 min | |
| Connect 4 | Line up four discs | 5 min | |
| Tic-Tac-Toe | Three in a row | 1 min | Single games or best of three |
| Checkers | Capture every piece, or leave them no moves | 15–30 min | |
| Reversi | Finish with more discs showing your side | 15–25 min | |
| Dots & Boxes | Close the most boxes | 5–15 min | Board size |
| Battleship | Find and sink five hidden ships | 15–25 min | |
| Nim | Make the other player take the turn they don't want | 3 min | Rows, and whether the last stick wins or loses |
| Memory Match | Find the most pairs | 5–10 min | Number of pairs |
| Mastermind | Crack a secret row of four colours | 5–10 min | Guesses, repeated colours |
| Mancala | Get the most stones into your store | 10 min | Stones in each pit |
| Gomoku | Five in a row on a big board | 10–20 min | |
| SOS | Spell the most SOSes | 5–15 min | Board size |
| Pig Dice | Bank points before your luck runs out | 5–10 min | One or two dice, target score |
| Rock Paper Scissors | Out-guess each other, round after round | 2–5 min | Best of 3, 5 or 10 |
| Pentago | Line up five marbles while the board turns | 10–15 min | |
| Ludo | Walk four tokens around and home | 20–30 min | |
| Shut the Box | Leave the fewest points standing | 5–10 min | Rounds |
| Hangman | Guess the word before the balloons run out | 3–5 min | Topic or your own word, number of balloons |
| Crazy Eights | Get rid of every card | 10 min | Cards to start with |
| Backgammon | Walk all 15 checkers home, then off | 15–30 min | |
| Nine Men's Morris | Make rows of three to take pieces | 10–20 min | |
| Guess Who? | Work out who the other player is hiding | 5–10 min | |
| Word Duel | Find the same hidden word in fewer guesses | 5–10 min | |
| Categories | Think of answers nobody else will | 5–15 min | Rounds, time to write |
| Trivia Duel | Get more questions right | 5–10 min | Topic, number of questions |

## Run it locally

Needs Node 22.13 or newer. The build downloads two fonts from Google; after that everything is served from your machine.

```bash
npm install
npm run build
npm start
```

Then open http://localhost:3000.

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Build for production |
| `npm start` | Serve the production build |
| `npm test` | Unit tests for the rules (Vitest) |
| `npm run typecheck` | Type-check only |
| `npm run lint` | ESLint |

## How it works

Every game has two halves: the rules in `logic.ts` and a board that draws them. The board sends a move, the rules answer with a new state, and the shared table does the rest.

```mermaid
flowchart LR
    board["Board: a tap or a key"] --> hook["useGame"]
    hook --> logic["logic.ts: play(state, move)"]
    logic --> hook
    hook --> table["GameTable: turns, undo, rematch"]
    table --> room["room.ts: scores and history in localStorage"]
```

| Where | What |
| --- | --- |
| `src/games/<slug>/logic.ts` | The rules, as pure functions. Tested in `logic.test.ts` beside it. |
| `src/games/<slug>/*Game.tsx` | The board for that game. |
| `src/games/registry.ts` | Name, blurb, rules text, categories and options for every game. |
| `src/components/play/` | The shared table: setup, coin toss, turns, undo, rematch, game over. |
| `src/components/play/dice.tsx` | Dice that tumble. The board throws; the rules only see the numbers. |
| `src/components/play/PassDevice.tsx`, `LetterKeys.tsx` | The "pass the screen" step, and the on-screen keyboard for word games. |
| `src/lib/room.ts` | Players, results and settings, saved to `localStorage`. Scores and streaks are worked out in `scores.ts`, trophies in `trophies.ts`. |

### Adding a game

1. Write `src/games/my-game/logic.ts` with a `create(first, options)` and a `play(state, move)` function. State must include `turn` and `outcome`, and `play` must return the same object when a move isn't allowed.
2. Build the board: call `useGame(create, play)` and render inside `<GameTable>`. Turns, undo, scoring, sounds and the victory party come with it.
3. Add it to `registry.ts`, `boards.ts` and `GameArt.tsx`.

## Known limits

- It's two people on one screen. There's no online play and no computer opponent.
- Reloading the page ends the game you're in. Finished games are kept.
- Clearing the browser's data clears the scores, and they don't sync between devices.
- Backgammon has no doubling cube.
- In Categories, the players judge the answers. The app only checks the first letter and spots matching answers.
- Trivia Duel has 175 questions. It avoids repeats between games until you reload the page.
- It has been tested in Chromium, but not yet in Safari or Firefox.

## Licence

[MIT](LICENSE). Built by [Mithil Batra](https://github.com/Mithilbatra). Word Duel accepts guesses from the [SCOWL](http://wordlist.aspell.net/) word lists by Kevin Atkinson, which have their own licence; the copyright notice at the top of `src/games/word-duel/dictionary.ts` has to stay with them.
