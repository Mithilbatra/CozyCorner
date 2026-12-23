import { other, type Options, type Seat, type TurnState } from "../types";

export interface PigState extends TurnState {
  scores: [number, number];
  /** Rolled this turn and not banked yet. */
  pot: number;
  /** How many dice are thrown each time. */
  dice: 1 | 2;
  target: number;
  last: { seat: Seat; roll: number[]; lost: "pot" | "everything" | null } | { seat: Seat; held: number } | null;
}

/** The dice are thrown by the board, so the rules stay predictable. */
export type PigMove = { roll: number[] } | "hold";

export const createPig = (first: Seat, options: Options): PigState => ({
  scores: [0, 0],
  pot: 0,
  dice: options.dice === 2 ? 2 : 1,
  target: Number(options.target),
  turn: first,
  last: null,
  outcome: null,
});

export function playPig(state: PigState, move: PigMove): PigState {
  if (state.outcome) return state;
  const seat = state.turn;

  if (move === "hold") {
    if (state.pot === 0) return state;
    const scores = state.scores.with(seat, state.scores[seat] + state.pot) as [number, number];
    const [mine, theirs] = [scores[seat], scores[other(seat)]];
    return {
      ...state,
      scores,
      pot: 0,
      last: { seat, held: state.pot },
      turn: other(seat),
      outcome: mine >= state.target ? { winner: seat, reason: `${mine} points to ${theirs}`, close: mine - theirs <= 10 } : null,
    };
  }

  const { roll } = move;
  if (roll.length !== state.dice || !roll.every((n) => Number.isInteger(n) && n >= 1 && n <= 6)) return state;
  const ones = roll.filter((n) => n === 1).length;
  if (ones === 0) return { ...state, pot: state.pot + roll.reduce((a, b) => a + b), last: { seat, roll, lost: null } };
  const everything = ones === 2;
  return {
    ...state,
    scores: everything ? (state.scores.with(seat, 0) as [number, number]) : state.scores,
    pot: 0,
    last: { seat, roll, lost: everything ? "everything" : "pot" },
    turn: other(seat),
  };
}
