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
  choices: { value: string | number; label: string }[];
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
];

export const findGame = (slug: string) => GAMES.find((g) => g.slug === slug);
