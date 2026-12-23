import type { Mark } from "@/components/play/LetterKeys";
import { other, type Options, type Outcome, type Seat, type TurnState } from "../types";
import { ANSWERS } from "./answers";
import { DICTIONARY } from "./dictionary";

export const TRIES = 6;

export interface DuelState extends TurnState {
  answer: string;
  /** Lower-case guesses, in order, for each player. */
  guesses: [string[], string[]];
}

export const createDuel = (first: Seat, _options?: Options, random: () => number = Math.random): DuelState => ({
  answer: ANSWERS[Math.floor(random() * ANSWERS.length)],
  guesses: [[], []],
  turn: first,
  outcome: null,
});

export const isWord = (guess: string) => DICTIONARY.has(guess);

/** Colours for a guess. A letter is only marked "near" as often as it's really still missing. */
export function markGuess(guess: string, answer: string): Mark[] {
  const spare = [...answer].filter((letter, i) => guess[i] !== letter);
  return [...guess].map((letter, i) => {
    if (letter === answer[i]) return "hit";
    const at = spare.indexOf(letter);
    if (at < 0) return "miss";
    spare.splice(at, 1);
    return "near";
  });
}

export const solved = (guesses: string[], answer: string) => guesses.at(-1) === answer;
export const finished = (guesses: string[], answer: string) => solved(guesses, answer) || guesses.length === TRIES;

function settle({ guesses, answer }: DuelState): Outcome {
  const word = `“${answer.toUpperCase()}”`;
  const [a, b] = guesses.map((g) => (solved(g, answer) ? g.length : Infinity));
  if (a === b) return { winner: null, reason: a === Infinity ? `${word} beat you both` : `${word} in ${a} each` };
  const [best, rest] = [Math.min(a, b), Math.max(a, b)];
  return { winner: a < b ? 0 : 1, reason: rest === Infinity ? `Found ${word} in ${best}, while the other ran out` : `${word} in ${best}, against ${rest}`, close: rest - best === 1 };
}

export function playDuel(state: DuelState, guess: string): DuelState {
  const mine = state.guesses[state.turn];
  if (state.outcome || !isWord(guess) || finished(mine, state.answer)) return state;
  const guesses = state.guesses.with(state.turn, [...mine, guess]) as DuelState["guesses"];
  const next = { ...state, guesses };
  if (!finished(guesses[state.turn], state.answer)) return next;
  const rival = other(state.turn);
  return finished(guesses[rival], state.answer) ? { ...next, outcome: settle(next) } : { ...next, turn: rival };
}
