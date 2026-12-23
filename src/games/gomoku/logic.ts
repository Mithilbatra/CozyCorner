import { other, type Seat, type TurnState } from "../types";

export const SIZE = 15;

export interface GomokuState extends TurnState {
  cells: (Seat | null)[];
  /** Whoever starts plays the black stones. */
  black: Seat;
  last: number | null;
  line: number[] | null;
}

export const createGomoku = (first: Seat): GomokuState => ({
  cells: Array(SIZE * SIZE).fill(null),
  black: first,
  turn: first,
  last: null,
  line: null,
  outcome: null,
});

/** The unbroken run of one player's stones through `at`, if it is five or longer. */
function findLine(cells: GomokuState["cells"], at: number): number[] | null {
  const [row, col] = [Math.floor(at / SIZE), at % SIZE];
  for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [1, -1]]) {
    const walk = (way: 1 | -1) => {
      const run: number[] = [];
      for (let step = way; ; step += way) {
        const [r, c] = [row + dr * step, col + dc * step];
        if (r < 0 || c < 0 || r >= SIZE || c >= SIZE || cells[r * SIZE + c] !== cells[at]) return run;
        run.push(r * SIZE + c);
      }
    };
    const line = [...walk(-1).reverse(), at, ...walk(1)];
    if (line.length >= 5) return line;
  }
  return null;
}

export function placeStone(state: GomokuState, at: number): GomokuState {
  if (state.outcome || state.cells[at] !== null) return state;
  const cells = state.cells.with(at, state.turn);
  const line = findLine(cells, at);
  return {
    ...state,
    cells,
    line,
    last: at,
    turn: other(state.turn),
    outcome: line
      ? { winner: state.turn, reason: `${line.length === 5 ? "Five" : "More than five"} in a row` }
      : cells.includes(null)
        ? null
        : { winner: null, reason: "The whole board is full" },
  };
}
