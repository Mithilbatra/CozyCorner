import { other, type Seat, type TurnState } from "../types";

/** The shared track, clockwise, as [row, column] on a 15 × 15 board. */
const run = (from: [number, number], step: [number, number], count: number) =>
  Array.from({ length: count }, (_, i): [number, number] => [from[0] + step[0] * i, from[1] + step[1] * i]);
export const TRACK: [number, number][] = [
  ...run([6, 1], [0, 1], 5), ...run([5, 6], [-1, 0], 6), [0, 7], ...run([0, 8], [1, 0], 6),
  ...run([6, 9], [0, 1], 6), [7, 14], ...run([8, 14], [0, -1], 6), ...run([9, 8], [1, 0], 6),
  [14, 7], ...run([14, 6], [-1, 0], 6), ...run([8, 5], [0, -1], 6), [7, 0], [6, 0],
];
/** Player 1 starts from the bottom left, Player 2 from the top right, half a lap apart. */
export const START = [39, 13];
/** Each corner's starting square, and the star eight squares further on. Nobody is captured here. */
export const SAFE = [0, 8, 13, 21, 26, 34, 39, 47];

/** A token's journey: -1 in the yard, 0–50 on the track, 51–55 up its own home path, 56 home. */
export const YARD = -1;
const LAST_ON_TRACK = 50;
export const HOME = 56;

const trackIndex = (seat: Seat, steps: number) => (START[seat] + steps) % TRACK.length;

/** Where a token out of the yard stands on the board. */
export const squareOf = (seat: Seat, steps: number): [number, number] =>
  steps <= LAST_ON_TRACK ? TRACK[trackIndex(seat, steps)] : seat === 0 ? [64 - steps, 7] : [steps - 50, 7];

export interface LudoState extends TurnState {
  tokens: [number[], number[]];
  /** Rolled, and waiting for a token to be moved. */
  die: number | null;
  /** Sixes in a row this turn. */
  sixes: number;
  /** The latest roll that led nowhere, so the board can say why. */
  stuck: { seat: Seat; die: number; threeSixes: boolean } | null;
  moved: { seat: Seat; token: number; from: number; to: number; captured: number; again: boolean } | null;
}

export type LudoMove = { roll: number } | { token: number };

export const createLudo = (first: Seat): LudoState => ({
  tokens: [Array(4).fill(YARD), Array(4).fill(YARD)],
  die: null,
  sixes: 0,
  stuck: null,
  moved: null,
  turn: first,
  outcome: null,
});

const target = (steps: number, die: number) => (steps === YARD ? (die === 6 ? 0 : null) : steps + die <= HOME ? steps + die : null);

/** Tokens the current player could move with the die on the table. */
export const movable = ({ tokens, turn, die, outcome }: LudoState): number[] =>
  die === null || outcome ? [] : tokens[turn].flatMap((steps, i) => (target(steps, die) === null ? [] : [i]));

export function playLudo(state: LudoState, move: LudoMove): LudoState {
  if (state.outcome) return state;
  const seat = state.turn;

  if ("roll" in move) {
    const die = move.roll;
    if (state.die !== null || !Number.isInteger(die) || die < 1 || die > 6) return state;
    const sixes = die === 6 ? state.sixes + 1 : 0;
    const rolled = { ...state, die, sixes, stuck: null };
    const threeSixes = sixes === 3;
    if (!threeSixes && movable(rolled).length) return rolled;
    // A six that can't be used still earns its extra roll, unless it's the third.
    const again = die === 6 && !threeSixes;
    return { ...rolled, die: null, sixes: again ? sixes : 0, stuck: { seat, die, threeSixes }, turn: again ? seat : other(seat) };
  }

  if (!movable(state).includes(move.token)) return state;
  const die = state.die!;
  const from = state.tokens[seat][move.token];
  const to = target(from, die)!;
  const rival = other(seat);
  const square = to <= LAST_ON_TRACK ? trackIndex(seat, to) : null;
  const hit = (steps: number) => square !== null && !SAFE.includes(square) && steps >= 0 && steps <= LAST_ON_TRACK && trackIndex(rival, steps) === square;

  const mine = state.tokens[seat].with(move.token, to);
  const captured = state.tokens[rival].filter(hit).length;
  const theirs = state.tokens[rival].map((steps) => (hit(steps) ? YARD : steps));
  const won = mine.every((steps) => steps === HOME);
  const again = !won && (die === 6 || captured > 0 || to === HOME);
  const left = theirs.filter((steps) => steps !== HOME).length;
  return {
    ...state,
    tokens: seat === 0 ? [mine, theirs] : [theirs, mine],
    die: null,
    sixes: again && die === 6 ? state.sixes : 0,
    moved: { seat, token: move.token, from, to, captured, again },
    turn: again || won ? seat : rival,
    outcome: won ? { winner: seat, reason: `4 tokens home to ${4 - left}`, close: left === 1 } : null,
  };
}
