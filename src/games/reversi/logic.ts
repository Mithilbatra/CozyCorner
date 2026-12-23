import { other, type Outcome, type Seat, type TurnState } from "../types";

type Cells = (Seat | null)[];

export interface ReversiState extends TurnState {
  cells: Cells;
  last: number | null;
  /** Discs turned over by the last move. */
  flipped: number[];
  /** Who just had to pass, if anyone. */
  passed: Seat | null;
}

const DIRECTIONS = [-1, 0, 1].flatMap((dr) => [-1, 0, 1].map((dc) => [dr, dc])).filter(([dr, dc]) => dr || dc);

export function createReversi(first: Seat): ReversiState {
  const cells: Cells = Array(64).fill(null);
  cells[27] = cells[36] = other(first);
  cells[28] = cells[35] = first;
  return { cells, turn: first, last: null, flipped: [], passed: null, outcome: null };
}

export function flipsFor(cells: Cells, at: number, seat: Seat): number[] {
  if (cells[at] !== null) return [];
  return DIRECTIONS.flatMap(([dr, dc]) => {
    const run: number[] = [];
    let row = Math.floor(at / 8) + dr;
    let col = (at % 8) + dc;
    while (row >= 0 && row < 8 && col >= 0 && col < 8) {
      const cell = cells[row * 8 + col];
      if (cell === null) return [];
      if (cell === seat) return run;
      run.push(row * 8 + col);
      row += dr;
      col += dc;
    }
    return [];
  });
}

export const validMoves = (cells: Cells, seat: Seat) =>
  cells.map((_, at) => at).filter((at) => flipsFor(cells, at, seat).length > 0);

export const count = (cells: Cells): [number, number] => [
  cells.filter((c) => c === 0).length,
  cells.filter((c) => c === 1).length,
];

function judge(cells: Cells): Outcome {
  const [a, b] = count(cells);
  const reason = `${Math.max(a, b)} discs to ${Math.min(a, b)}`;
  return a === b ? { winner: null, reason } : { winner: a > b ? 0 : 1, reason, close: Math.abs(a - b) <= 6 };
}

export function placeDisc(state: ReversiState, at: number): ReversiState {
  const flipped = state.outcome ? [] : flipsFor(state.cells, at, state.turn);
  if (!flipped.length) return state;

  const cells = state.cells.map((c, i) => (i === at || flipped.includes(i) ? state.turn : c));
  const rival = other(state.turn);
  const rivalCan = validMoves(cells, rival).length > 0;
  const over = !rivalCan && validMoves(cells, state.turn).length === 0;
  return {
    cells,
    last: at,
    flipped,
    turn: rivalCan ? rival : state.turn,
    passed: rivalCan || over ? null : rival,
    outcome: over ? judge(cells) : null,
  };
}
