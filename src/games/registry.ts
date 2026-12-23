import type { Options } from "./types";

export const CATEGORIES = ["Strategy", "Quick Games", "Classic Games", "Brain Teasers"] as const;
export type Category = (typeof CATEGORIES)[number];
export type Hue = "sage" | "butter" | "pink" | "lavender" | "blue";

export interface GameInfo {
  slug: string;
  name: string;
  /** The joke on the box. */
  blurb: string;
  /** One line shown above the board. */
  goal: string;
  minutes: string;
  hue: Hue;
  categories: Category[];
  rules: string[];
  /** Asked before the first turn. Defaults to "Who goes first?" */
  starter?: string;
  options?: GameOption[];
}

export interface GameOption {
  key: string;
  label: string;
  initial: Options[string];
  /** Left out for a list of row sizes, which gets steppers instead. */
  choices?: { value: string | number; label: string }[];
}

/** Every game on the shelf. To add one: an entry here, its board in boards.ts and its cover in GameArt. */
export const GAMES: GameInfo[] = [
  {
    slug: "chess",
    name: "Chess",
    blurb: "Tiny horses, huge drama. Bring snacks and a poker face.",
    goal: "Trap the other king so it has nowhere left to run.",
    minutes: "20–60 min",
    hue: "sage",
    categories: ["Strategy", "Classic Games"],
    starter: "Who plays white, and goes first?",
    rules: [
      "White moves first, then you take turns. Tap a piece to see where it can go.",
      "Rooks go straight, bishops go diagonally, queens do both. Kings take one step at a time.",
      "Knights jump in an L: two squares one way, one square to the side. Nothing blocks them.",
      "Pawns step forward (two from their first square) and capture diagonally. One that reaches the far side becomes any piece you like.",
      "Castling: move your king two squares toward a rook, if neither has moved, the path is clear and the king isn’t in, passing through or landing in check.",
      "En passant: if a pawn hops two squares and lands beside yours, you may take it as if it had moved one. Only right away.",
      "Checkmate wins. It’s a draw on stalemate, not enough pieces, the same position three times, or fifty moves each with no capture or pawn move.",
    ],
  },
  {
    slug: "connect-4",
    name: "Connect 4",
    blurb: "Gravity does half the work. Blaming gravity does the rest.",
    goal: "Be first to line up four of your discs.",
    minutes: "5 min",
    hue: "butter",
    categories: ["Quick Games", "Classic Games", "Strategy"],
    rules: [
      "Take turns dropping one disc into any column that isn’t full.",
      "Discs fall to the lowest empty space.",
      "Four in a row wins: across, up and down, or on a diagonal.",
      "If the board fills up first, it’s a draw.",
    ],
  },
  {
    slug: "tic-tac-toe",
    name: "Tic-Tac-Toe",
    blurb: "Over in a minute. Argued about for a week.",
    goal: "Get three of your marks in a row.",
    minutes: "1 min",
    hue: "pink",
    categories: ["Quick Games", "Classic Games"],
    rules: [
      "Player 1 draws X, Player 2 draws O. Take turns marking an empty square.",
      "Three in a row wins: across, down or diagonal.",
      "Nine marks and no line is a draw.",
      "In a best of three, the first to win two rounds takes the match. Drawn rounds are replayed, and only the match goes on the scoreboard.",
    ],
    options: [
      { key: "match", label: "How long?", initial: "single", choices: [{ value: "single", label: "Single games" }, { value: "best3", label: "Best of three" }] },
    ],
  },
  {
    slug: "checkers",
    name: "Checkers",
    blurb: "Hop, hop, hop. Then act like you planned it.",
    goal: "Capture every piece, or leave them with no moves.",
    minutes: "15–30 min",
    hue: "lavender",
    categories: ["Strategy", "Classic Games"],
    rules: [
      "Pieces move one step diagonally forward, on the dark squares.",
      "Jump over a neighbouring rival into the empty square behind it to capture it.",
      "If you can capture, you must. When there’s a choice of captures, pick whichever you like.",
      "If the same piece can jump again, it keeps going until it can’t.",
      "Reach the far row and your piece is crowned. Kings move and capture both ways. Being crowned ends the turn.",
      "You win when your rival has no pieces or no moves. Forty turns each with no capture or forward step is a draw.",
    ],
  },
  {
    slug: "reversi",
    name: "Reversi",
    blurb: "You were winning. Then you blinked.",
    goal: "Finish with more discs showing your side.",
    minutes: "15–25 min",
    hue: "sage",
    categories: ["Strategy", "Classic Games", "Brain Teasers"],
    rules: [
      "Place a disc so that it traps a line of your rival’s discs between it and another of yours.",
      "Every trapped disc flips to your side, in all directions at once.",
      "Dots show where you can go. You have to flip at least one disc.",
      "If you can’t move, your turn is passed for you. When neither of you can move, the game ends.",
      "Most discs wins. Corners can never be flipped, so guard them.",
    ],
  },
  {
    slug: "dots-and-boxes",
    name: "Dots & Boxes",
    blurb: "Politely draw lines until someone gets greedy.",
    goal: "Close the most boxes.",
    minutes: "5–15 min",
    hue: "blue",
    categories: ["Quick Games", "Classic Games", "Strategy"],
    rules: [
      "Take turns drawing one line between two neighbouring dots.",
      "Draw the fourth side of a box and it’s yours, and you must go again.",
      "When every box is closed, whoever has the most wins.",
      "Tip: try not to be the one who draws the third side.",
    ],
    options: [
      { key: "size", label: "How big?", initial: 4, choices: [3, 4, 5, 6].map((n) => ({ value: n, label: `${n} × ${n}` })) },
    ],
  },
  {
    slug: "battleship",
    name: "Battleship",
    blurb: "Hide your boats. Keep a straight face.",
    goal: "Find and sink all five hidden ships.",
    minutes: "15–25 min",
    hue: "blue",
    categories: ["Classic Games", "Strategy"],
    starter: "Who fires first?",
    rules: [
      "One at a time, hide your five ships while the other person looks away. Ships can touch but not overlap.",
      "Then take turns firing one shot at your rival’s waters.",
      "A burst is a hit, a ring is a miss. A ship sinks once every part of it is hit, and then it’s revealed.",
      "During the battle the screen never shows ships that are still hidden. Use “Show my ships” to check your own, when nobody’s looking.",
      "Sink the whole fleet to win.",
    ],
  },
  {
    slug: "nim",
    name: "Nim",
    blurb: "It’s just sticks. It is never just sticks.",
    goal: "Make the other player take the turn they don’t want.",
    minutes: "3 min",
    hue: "butter",
    categories: ["Quick Games", "Brain Teasers", "Strategy"],
    rules: [
      "On your turn, pick a row and take as many sticks from it as you like, but at least one.",
      "You can only take from one row per turn.",
      "Decide before you start: whoever takes the last stick loses, or whoever takes it wins.",
      "There’s a perfect strategy. We won’t tell you which of you found it.",
    ],
    options: [
      { key: "rows", label: "Sticks in each row", initial: [1, 3, 5, 7] },
      { key: "last", label: "Taking the last stick", initial: "loses", choices: [{ value: "loses", label: "Loses the game" }, { value: "wins", label: "Wins the game" }] },
    ],
  },
  {
    slug: "memory-match",
    name: "Memory Match",
    blurb: "Where did you see that penguin? Exactly.",
    goal: "Find more matching pairs than the other player.",
    minutes: "5–10 min",
    hue: "lavender",
    categories: ["Quick Games", "Brain Teasers"],
    rules: [
      "Turn over two cards.",
      "If they match, you keep the pair and go again.",
      "If they don’t, have a good look: they flip back and it’s the other player’s turn.",
      "Most pairs when the table is clear wins.",
    ],
    options: [
      { key: "pairs", label: "How many pairs?", initial: 10, choices: [8, 10, 12].map((n) => ({ value: n, label: `${n} pairs` })) },
    ],
  },
  {
    slug: "mastermind",
    name: "Mastermind",
    blurb: "One keeps a secret. One ruins it with logic.",
    goal: "Crack the secret row of four colours before you run out of guesses.",
    minutes: "5–10 min",
    hue: "pink",
    categories: ["Brain Teasers", "Strategy"],
    starter: "Who hides the secret code?",
    rules: [
      "The code maker picks four pegs in secret, then passes the screen over.",
      "The code breaker guesses four pegs in order. A guess may repeat colours.",
      "A solid red dot means one peg is the right colour in the right place.",
      "A hollow dot means one peg is a right colour in the wrong place. Dots don’t say which peg they mean.",
      "Crack the code in time and the breaker wins. Run out of guesses and the maker wins. A rematch swaps the roles.",
    ],
    options: [
      { key: "guesses", label: "Guesses allowed", initial: 10, choices: [8, 10, 12].map((n) => ({ value: n, label: `${n}` })) },
      { key: "repeats", label: "Can the code repeat a colour?", initial: "yes", choices: [{ value: "yes", label: "Yes" }, { value: "no", label: "No, easier" }] },
    ],
  },
];

export const findGame = (slug: string) => GAMES.find((g) => g.slug === slug);
