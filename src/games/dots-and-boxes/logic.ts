import { other, type Options, type Seat, type TurnState } from "../types";

export interface DotsState extends TurnState {
  /** Boxes along each side. */
  size: number;
  /** Who drew each line: all horizontals row by row, then all verticals. */
  lines: (Seat | null)[];
  boxes: (Seat | null)[];
  last: number | null;
}

export const horizontal = (size: number, row: number, col: number) => row * size + col;
export const vertical = (size: number, row: number, col: number) => size * (size + 1) + row * (size + 1) + col;

const sides = (size: number, box: number) => {
  const row = Math.floor(box / size);
  const col = box % size;
  return [horizontal(size, row, col), horizontal(size, row + 1, col), vertical(size, row, col), vertical(size, row, col + 1)];
};

export function createDots(first: Seat, options: Options): DotsState {
  const size = Number(options.size);
  return {
    size,
    lines: Array(2 * size * (size + 1)).fill(null),
    boxes: Array(size * size).fill(null),
    turn: first,
    last: null,
    outcome: null,
  };
}

export const tally = (boxes: DotsState["boxes"]): [number, number] => [
  boxes.filter((b) => b === 0).length,
  boxes.filter((b) => b === 1).length,
];

export function drawLine(state: DotsState, line: number): DotsState {
  if (state.outcome || state.lines[line] !== null) return state;
  const lines = state.lines.with(line, state.turn);
  const boxes = state.boxes.map((owner, box) =>
    owner === null && sides(state.size, box).every((l) => lines[l] !== null) ? state.turn : owner,
  );
  const [a, b] = tally(boxes);
  const [was, now] = [tally(state.boxes), a + b];
  const scored = now > was[0] + was[1];
  const reason = `${Math.max(a, b)} boxes to ${Math.min(a, b)}`;
  return {
    ...state,
    lines,
    boxes,
    last: line,
    // Closing a box earns another go.
    turn: scored ? state.turn : other(state.turn),
    outcome:
      now < boxes.length ? null : a === b ? { winner: null, reason } : { winner: a > b ? 0 : 1, reason, close: Math.abs(a - b) <= 2 },
  };
}
