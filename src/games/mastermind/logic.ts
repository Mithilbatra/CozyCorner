import { other, type Options, type Seat, type TurnState } from "../types";

export const PEGS = 4;
export const COLOURS = 6;

export interface Guess {
  pegs: number[];
  /** Right colour, right place. */
  exact: number;
  /** Right colour, wrong place. */
  near: number;
}

export interface MastermindState extends TurnState {
  maker: Seat;
  code: number[] | null;
  guesses: Guess[];
  max: number;
  repeats: boolean;
}

export const createMastermind = (first: Seat, options: Options): MastermindState => ({
  maker: first,
  turn: first,
  code: null,
  guesses: [],
  max: Number(options.guesses),
  repeats: options.repeats === "yes",
  outcome: null,
});

export function feedback(code: number[], guess: number[]): { exact: number; near: number } {
  const exact = guess.filter((c, i) => c === code[i]).length;
  let shared = 0;
  for (let colour = 0; colour < COLOURS; colour++) {
    shared += Math.min(code.filter((c) => c === colour).length, guess.filter((c) => c === colour).length);
  }
  return { exact, near: shared - exact };
}

const complete = (pegs: number[]) => pegs.length === PEGS && pegs.every((c) => Number.isInteger(c) && c >= 0 && c < COLOURS);

/** The first row played is the secret; every one after is a guess. */
export function playPegs(state: MastermindState, pegs: number[]): MastermindState {
  if (state.outcome || !complete(pegs)) return state;
  const breaker = other(state.maker);
  if (!state.code) {
    return !state.repeats && new Set(pegs).size < PEGS ? state : { ...state, code: pegs, turn: breaker };
  }
  const guess = { pegs, ...feedback(state.code, pegs) };
  const guesses = [...state.guesses, guess];
  const tries = guesses.length;
  return {
    ...state,
    guesses,
    outcome:
      guess.exact === PEGS
        ? { winner: breaker, reason: `Cracked it in ${tries} ${tries === 1 ? "guess" : "guesses"}`, close: tries >= state.max - 1 }
        : tries === state.max
          ? { winner: state.maker, reason: "The secret stayed secret", close: guess.exact === PEGS - 1 }
          : null,
  };
}
