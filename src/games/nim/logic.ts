import { other, type Options, type Seat, type TurnState } from "../types";

export interface NimState extends TurnState {
  /** Each row's sticks, true while still on the table. */
  rows: boolean[][];
  lastLoses: boolean;
  last: { seat: Seat; count: number } | null;
}

export interface NimMove {
  row: number;
  sticks: number[];
}

export const createNim = (first: Seat, options: Options): NimState => ({
  rows: (options.rows as number[]).map((count) => Array(count).fill(true)),
  lastLoses: options.last === "loses",
  turn: first,
  last: null,
  outcome: null,
});

export const sticksLeft = (state: NimState) => state.rows.flat().filter(Boolean).length;

export function takeSticks(state: NimState, { row, sticks }: NimMove): NimState {
  const taken = new Set(sticks);
  if (state.outcome || taken.size === 0 || !sticks.every((i) => state.rows[row]?.[i])) return state;
  const rows = state.rows.with(row, state.rows[row].map((there, i) => there && !taken.has(i)));
  const cleared = !rows.flat().includes(true);
  return {
    ...state,
    rows,
    last: { seat: state.turn, count: taken.size },
    turn: other(state.turn),
    outcome: cleared
      ? state.lastLoses
        ? { winner: other(state.turn), reason: "Stuck with the last stick" }
        : { winner: state.turn, reason: "Took the very last stick" }
      : null,
  };
}
