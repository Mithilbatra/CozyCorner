import dynamic from "next/dynamic";
import type { ComponentType } from "react";

/** Each board loads only when its game is opened. */
export const BOARDS: Record<string, ComponentType> = {
  chess: dynamic(() => import("./chess/ChessGame")),
  "connect-4": dynamic(() => import("./connect-4/ConnectFourGame")),
  "tic-tac-toe": dynamic(() => import("./tic-tac-toe/TicTacToeGame")),
  checkers: dynamic(() => import("./checkers/CheckersGame")),
  reversi: dynamic(() => import("./reversi/ReversiGame")),
  "dots-and-boxes": dynamic(() => import("./dots-and-boxes/DotsGame")),
  battleship: dynamic(() => import("./battleship/BattleshipGame")),
  nim: dynamic(() => import("./nim/NimGame")),
  "memory-match": dynamic(() => import("./memory-match/MemoryGame")),
  mastermind: dynamic(() => import("./mastermind/MastermindGame")),
  mancala: dynamic(() => import("./mancala/MancalaGame")),
  gomoku: dynamic(() => import("./gomoku/GomokuGame")),
  sos: dynamic(() => import("./sos/SosGame")),
  "pig-dice": dynamic(() => import("./pig-dice/PigGame")),
  "rock-paper-scissors": dynamic(() => import("./rock-paper-scissors/RpsGame")),
  pentago: dynamic(() => import("./pentago/PentagoGame")),
  ludo: dynamic(() => import("./ludo/LudoGame")),
  "shut-the-box": dynamic(() => import("./shut-the-box/BoxGame")),
  hangman: dynamic(() => import("./hangman/HangmanGame")),
  "crazy-eights": dynamic(() => import("./crazy-eights/EightsGame")),
  backgammon: dynamic(() => import("./backgammon/BackgammonGame")),
  "nine-mens-morris": dynamic(() => import("./nine-mens-morris/MorrisGame")),
  "guess-who": dynamic(() => import("./guess-who/GuessWhoGame")),
  "word-duel": dynamic(() => import("./word-duel/DuelGame")),
  categories: dynamic(() => import("./categories/CategoriesGame")),
  "trivia-duel": dynamic(() => import("./trivia-duel/TriviaGame")),
};
