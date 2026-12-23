import { other, type Options, type Seat, type TurnState } from "../types";

export type Letter = "S" | "O";

export interface SosState extends TurnState {
  /** Squares along each side. */
  size: number;
  cells: (Letter | null)[];
  /** Every SOS made so far, end to end, and who made it. */
  found: { cells: [number, number, number]; seat: Seat }[];
  last: number | null;
}

export const createSos = (first: Seat, options: Options): SosState => ({
  size: Number(options.size),
  cells: Array(Number(options.size) ** 2).fill(null),
  found: [],
  turn: first,
  last: null,
  outcome: null,
});

export const points = ({ found }: SosState): [number, number] => [
  found.filter((f) => f.seat === 0).length,
  found.filter((f) => f.seat === 1).length,
];

/** Every S-O-S that runs through `at`. */
function spelledAt(cells: SosState["cells"], size: number, at: number): [number, number, number][] {
  const [row, col] = [Math.floor(at / size), at % size];
  const cell = (r: number, c: number) => (r >= 0 && c >= 0 && r < size && c < size ? r * size + c : -1);
  return [[0, 1], [1, 0], [1, 1], [1, -1]].flatMap(([dr, dc]) =>
    // `at` can be the first, middle or last letter.
    [0, -1, -2].flatMap((start) => {
      const trio = [0, 1, 2].map((i) => cell(row + dr * (start + i), col + dc * (start + i))) as [number, number, number];
      return trio.map((c) => cells[c]).join("") === "SOS" ? [trio] : [];
    }),
  );
}

export function writeLetter(state: SosState, { at, letter }: { at: number; letter: Letter }): SosState {
  if (state.outcome || state.cells[at] !== null) return state;
  const cells = state.cells.with(at, letter);
  const made = spelledAt(cells, state.size, at).map((trio) => ({ cells: trio, seat: state.turn }));
  const next = { ...state, cells, last: at, found: [...state.found, ...made], turn: made.length ? state.turn : other(state.turn) };
  if (cells.includes(null)) return next;
  const [a, b] = points(next);
  const reason = `${Math.max(a, b)} SOS to ${Math.min(a, b)}`;
  return { ...next, outcome: a === b ? { winner: null, reason } : { winner: a > b ? 0 : 1, reason, close: Math.abs(a - b) === 1 } };
}
