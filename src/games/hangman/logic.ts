import { other, type Options, type Seat, type TurnState } from "../types";
import { TOPICS } from "./words";

export interface HangmanState extends TurnState {
  /** Capitals. Null while a player is still making one up. */
  word: string | null;
  hint: string;
  /** Who made up the word, or null when it came from the box and both players guess. */
  setter: Seat | null;
  guessed: string[];
  misses: number;
  /** Wrong letters allowed. The last one ends it. */
  max: number;
  /** Letters each player has uncovered. */
  found: [number, number];
}

export type HangmanMove = { word: string; hint: string } | { letter: string };

export const MAX_LENGTH = 24;

/** Tidies a typed word, or returns null if there's nothing to guess in it. */
export function cleanWord(text: string): string | null {
  const word = text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[‘’]/g, "'")
    .toUpperCase()
    .trim()
    .replace(/\s+/g, " ");
  const plain = /^[A-Z' -]+$/.test(word) && word.length <= MAX_LENGTH;
  return plain && (word.match(/[A-Z]/g) ?? []).length >= 2 ? word : null;
}

export function createHangman(first: Seat, options: Options, random: () => number = Math.random): HangmanState {
  const pick = <T,>(items: T[]) => items[Math.floor(random() * items.length)];
  const own = options.source === "own";
  const hint = own ? "" : options.source === "any" ? pick(Object.keys(TOPICS)) : String(options.source);
  return {
    word: own ? null : pick(TOPICS[hint]).toUpperCase(),
    hint,
    setter: own ? first : null,
    guessed: [],
    misses: 0,
    max: Number(options.misses),
    found: [0, 0],
    turn: first,
    outcome: null,
  };
}

export const isShown = ({ guessed, outcome }: HangmanState, char: string) => !/[A-Z]/.test(char) || guessed.includes(char) || outcome !== null;

export function playHangman(state: HangmanState, move: HangmanMove): HangmanState {
  if (state.outcome) return state;

  if ("word" in move) {
    const word = cleanWord(move.word);
    return state.word === null && word ? { ...state, word, hint: move.hint.trim(), turn: other(state.turn) } : state;
  }

  const { letter } = move;
  if (!state.word || !/^[A-Z]$/.test(letter) || state.guessed.includes(letter)) return state;
  const guesser = state.turn;
  const guessed = [...state.guessed, letter];
  const hits = [...state.word].filter((c) => c === letter).length;
  const found = state.found.with(guesser, state.found[guesser] + hits) as HangmanState["found"];
  const next = { ...state, guessed, found };

  if (hits) {
    if ([...state.word].some((c) => /[A-Z]/.test(c) && !guessed.includes(c))) return next;
    if (state.setter !== null) return { ...next, outcome: { winner: guesser, reason: `Guessed “${state.word}”`, close: state.misses === state.max - 1 } };
    const [a, b] = found;
    const reason = `“${state.word}”, ${Math.max(a, b)} letters to ${Math.min(a, b)}`;
    return { ...next, outcome: a === b ? { winner: null, reason } : { winner: a > b ? 0 : 1, reason, close: Math.abs(a - b) === 1 } };
  }

  const misses = state.misses + 1;
  const lost = misses === state.max;
  return {
    ...next,
    misses,
    // A shared word passes back and forth; a made-up one has a single guesser.
    turn: state.setter === null ? other(guesser) : guesser,
    outcome: !lost ? null : state.setter === null ? { winner: null, reason: `“${state.word}” got away from both of you` } : { winner: state.setter, reason: `Nobody guessed “${state.word}”` },
  };
}
