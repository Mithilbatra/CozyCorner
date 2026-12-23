import { other, type Seat, type TurnState } from "../types";

export interface TicTacToeState extends TurnState {
  cells: (Seat | null)[];
  line: number[] | null;
}

const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];

export const createTicTacToe = (first: Seat): TicTacToeState => ({
  cells: Array(9).fill(null),
  turn: first,
  line: null,
  outcome: null,
});

export function mark(state: TicTacToeState, at: number): TicTacToeState {
  if (state.outcome || state.cells[at] !== null) return state;
  const cells = state.cells.with(at, state.turn);
  const line = LINES.find((l) => l.every((i) => cells[i] === state.turn)) ?? null;
  const full = !cells.includes(null);
  return {
    cells,
    line,
    turn: other(state.turn),
    outcome: line
      ? { winner: state.turn, reason: "Three in a row", close: full }
      : full
        ? { winner: null, reason: "Nowhere left to scribble" }
        : null,
  };
}
