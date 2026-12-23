import { other, type Seat, type TurnState } from "../types";

export const COLS = 7;
export const ROWS = 6;

export interface ConnectFourState extends TurnState {
  /** Row-major, row 0 at the top. */
  cells: (Seat | null)[];
  last: number | null;
  /** Every cell in a winning line. */
  line: number[];
}

export const createConnectFour = (first: Seat): ConnectFourState => ({
  cells: Array(COLS * ROWS).fill(null),
  turn: first,
  last: null,
  line: [],
  outcome: null,
});

/** The cell a disc would land in, or null when the column is full. */
export function landing(cells: ConnectFourState["cells"], col: number): number | null {
  for (let row = ROWS - 1; row >= 0; row--) {
    if (cells[row * COLS + col] === null) return row * COLS + col;
  }
  return null;
}

function winningCells(cells: ConnectFourState["cells"], at: number): number[] {
  const seat = cells[at];
  const reach = (dr: number, dc: number) => {
    const found: number[] = [];
    let row = Math.floor(at / COLS) + dr;
    let col = (at % COLS) + dc;
    while (row >= 0 && row < ROWS && col >= 0 && col < COLS && cells[row * COLS + col] === seat) {
      found.push(row * COLS + col);
      row += dr;
      col += dc;
    }
    return found;
  };
  const lines = [[0, 1], [1, 0], [1, 1], [1, -1]]
    .map(([dr, dc]) => [at, ...reach(dr, dc), ...reach(-dr, -dc)])
    .filter((line) => line.length >= 4);
  return [...new Set(lines.flat())];
}

export function dropDisc(state: ConnectFourState, col: number): ConnectFourState {
  const at = col >= 0 && col < COLS ? landing(state.cells, col) : null;
  if (state.outcome || at === null) return state;

  const cells = state.cells.with(at, state.turn);
  const line = winningCells(cells, at);
  const left = cells.filter((c) => c === null).length;
  return {
    cells,
    last: at,
    line,
    turn: other(state.turn),
    outcome: line.length
      ? { winner: state.turn, reason: "Four in a row", close: left < 8 }
      : left === 0
        ? { winner: null, reason: "The board is full" }
        : null,
  };
}
