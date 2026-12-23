import { other, type Outcome, type Seat, type TurnState } from "../types";

export const SIDE = 6;

export interface PentagoState extends TurnState {
  /** Top left, top right, bottom left, bottom right. Marbles stay put in their own block's grid while the block turns. */
  blocks: (Seat | null)[][];
  /** Quarter turns each block has made, clockwise. Never wraps, so a turn always animates the short way. */
  turns: number[];
  /** A marble is down and a block still has to be turned. */
  twisting: boolean;
  last: { block: number; cell: number } | null;
  /** Winning board positions, 0–35. */
  line: number[];
}

export type PentagoMove = { block: number; cell: number } | { twist: number; clockwise: boolean };

export const createPentago = (first: Seat): PentagoState => ({
  blocks: Array.from({ length: 4 }, () => Array(9).fill(null)),
  turns: [0, 0, 0, 0],
  twisting: false,
  last: null,
  line: [],
  turn: first,
  outcome: null,
});

/** Where a block's own cell currently shows on the whole board, 0–35. */
export function positionOf(turns: number[], block: number, cell: number): number {
  let [row, col] = [Math.floor(cell / 3), cell % 3];
  for (let i = 0; i < ((turns[block] % 4) + 4) % 4; i++) [row, col] = [col, 2 - row];
  return (row + (block > 1 ? 3 : 0)) * SIDE + col + (block % 2 ? 3 : 0);
}

export function boardOf({ blocks, turns }: Pick<PentagoState, "blocks" | "turns">): (Seat | null)[] {
  const board: (Seat | null)[] = Array(SIDE * SIDE).fill(null);
  blocks.forEach((cells, block) => cells.forEach((seat, cell) => { board[positionOf(turns, block, cell)] = seat; }));
  return board;
}

const LINES = Array.from({ length: SIDE * SIDE }, (_, at) => at).flatMap((at) => {
  const [row, col] = [Math.floor(at / SIDE), at % SIDE];
  return [[0, 1], [1, 0], [1, 1], [1, -1]].flatMap(([dr, dc]) => {
    const [endRow, endCol] = [row + dr * 4, col + dc * 4];
    return endRow < SIDE && endCol < SIDE && endCol >= 0 ? [Array.from({ length: 5 }, (_, i) => at + i * (dr * SIDE + dc))] : [];
  });
});
const fives = (board: (Seat | null)[], seat: Seat) => LINES.filter((line) => line.every((at) => board[at] === seat)).flat();

export function playPentago(state: PentagoState, move: PentagoMove): PentagoState {
  if (state.outcome) return state;
  const me = state.turn;

  if ("cell" in move) {
    if (state.twisting || state.blocks[move.block]?.[move.cell] !== null) return state;
    const blocks = state.blocks.with(move.block, state.blocks[move.block].with(move.cell, me));
    const line = fives(boardOf({ blocks, turns: state.turns }), me);
    return {
      ...state,
      blocks,
      line,
      last: move,
      twisting: line.length === 0,
      // Five before the twist ends the game on the spot.
      outcome: line.length ? { winner: me, reason: "Five in a row, no twist needed" } : null,
    };
  }

  if (!state.twisting || !(move.twist in state.turns)) return state;
  const turns = state.turns.with(move.twist, state.turns[move.twist] + (move.clockwise ? 1 : -1));
  const board = boardOf({ blocks: state.blocks, turns });
  const [mine, theirs] = [fives(board, me), fives(board, other(me))];
  let outcome: Outcome | null = null;
  if (mine.length && theirs.length) outcome = { winner: null, reason: "One twist, two rows of five" };
  else if (mine.length) outcome = { winner: me, reason: "Five in a row with a twist" };
  else if (theirs.length) outcome = { winner: other(me), reason: "A twist that helped the wrong player", close: true };
  else if (!board.includes(null)) outcome = { winner: null, reason: "Every hole is full" };
  return { ...state, turns, twisting: false, line: [...mine, ...theirs], turn: other(me), outcome };
}
