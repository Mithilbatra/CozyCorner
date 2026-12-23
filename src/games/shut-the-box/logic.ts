import { other, type Options, type Seat, type TurnState } from "../types";

export const TILES = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const sum = (numbers: number[]) => numbers.reduce((a, b) => a + b, 0);

export interface BoxState extends TurnState {
  rounds: number;
  /** Tiles still standing. */
  open: number[];
  /** Thrown, and waiting for tiles to be shut. */
  roll: number[] | null;
  /** The current player can't go on. Their score is in, and the box waits for "next". */
  done: boolean;
  /** One score per finished turn, for each player. */
  scores: [number[], number[]];
}

export type BoxMove = { roll: number[] } | { shut: number[] } | "next";

export const createBox = (first: Seat, options: Options): BoxState => ({
  rounds: Number(options.rounds),
  open: TILES,
  roll: null,
  done: false,
  scores: [[], []],
  turn: first,
  outcome: null,
});

/** Once 7, 8 and 9 are shut, one die is allowed. */
export const mayUseOneDie = (open: number[]) => open.every((n) => n < 7);

/** Can some of these tiles add up to exactly `total`? */
export const canMake = (open: number[], total: number): boolean =>
  total === 0 || open.some((n, i) => n <= total && canMake(open.slice(i + 1), total - n));

/** Files the turn's score, and settles the match if that was the last one. */
function finishTurn(state: BoxState): BoxState {
  const scores = state.scores.with(state.turn, [...state.scores[state.turn], sum(state.open)]) as BoxState["scores"];
  const done = { ...state, scores, done: true };
  if (scores[0].length < state.rounds || scores[1].length < state.rounds) return done;
  const [a, b] = scores.map(sum);
  const reason = `${Math.min(a, b)} points against ${Math.max(a, b)}, and low wins`;
  return { ...done, outcome: a === b ? { winner: null, reason: `${a} points each` } : { winner: a < b ? 0 : 1, reason, close: Math.abs(a - b) <= 3 } };
}

export function playBox(state: BoxState, move: BoxMove): BoxState {
  if (state.outcome) return state;

  if (move === "next") {
    return state.done ? { ...state, open: TILES, roll: null, done: false, turn: other(state.turn) } : state;
  }
  if (state.done) return state;

  if ("roll" in move) {
    const { roll } = move;
    const rightCount = roll.length === 2 || (roll.length === 1 && mayUseOneDie(state.open));
    if (state.roll || !rightCount || !roll.every((n) => Number.isInteger(n) && n >= 1 && n <= 6)) return state;
    const thrown = { ...state, roll };
    return canMake(state.open, sum(roll)) ? thrown : finishTurn(thrown);
  }

  const shut = new Set(move.shut);
  if (!state.roll || shut.size !== move.shut.length || !move.shut.every((n) => state.open.includes(n)) || sum(move.shut) !== sum(state.roll)) return state;
  const next = { ...state, open: state.open.filter((n) => !shut.has(n)), roll: null };
  return next.open.length ? next : finishTurn(next);
}
