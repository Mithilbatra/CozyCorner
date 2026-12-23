import { other, type Outcome, type Seat, type TurnState } from "../types";

/** 24 points: three rings of eight, outside in, each clockwise from its top-left corner. */
const ringPoint = (ring: number, i: number) => ring * 8 + ((i + 8) % 8);
/** Column and row of each point on a 7 × 7 grid. */
export const SPOTS: [number, number][] = [0, 1, 2].flatMap((ring) => {
  const [lo, hi] = [ring, 6 - ring];
  return [[lo, lo], [3, lo], [hi, lo], [hi, 3], [hi, hi], [3, hi], [lo, hi], [lo, 3]] as [number, number][];
});
/** Points joined by a line. Only the middles of the sides (odd ones) connect to the next ring. */
export const NEXT_TO: number[][] = SPOTS.map((_, at) => {
  const [ring, i] = [Math.floor(at / 8), at % 8];
  return [ringPoint(ring, i - 1), ringPoint(ring, i + 1), ...(i % 2 ? [ring - 1, ring + 1].filter((r) => r >= 0 && r <= 2).map((r) => ringPoint(r, i)) : [])];
});
export const MILLS: number[][] = [
  ...[0, 1, 2].flatMap((ring) => [0, 2, 4, 6].map((i) => [ringPoint(ring, i), ringPoint(ring, i + 1), ringPoint(ring, i + 2)])),
  ...[1, 3, 5, 7].map((i) => [0, 1, 2].map((ring) => ringPoint(ring, i))),
];

/** Turns each without a capture before it's called a draw. */
export const QUIET_TURNS = 50;

export interface MorrisState extends TurnState {
  /** Piece on each point: 0–8 are Player 1's, 9–17 Player 2's. */
  board: (number | null)[];
  /** Pieces each player has yet to place. */
  hand: [number, number];
  /** A mill was just made and a rival piece has to go. */
  removing: boolean;
  /** The mill or mills just made. */
  mill: number[];
  last: number | null;
  /** Moves in a row with nothing placed or captured. */
  quiet: number;
}

export type MorrisMove = { to: number; from?: number } | { remove: number };

export const createMorris = (first: Seat): MorrisState => ({
  board: Array(24).fill(null),
  hand: [9, 9],
  removing: false,
  mill: [],
  last: null,
  quiet: 0,
  turn: first,
  outcome: null,
});

export const ownerOf = (piece: number | null): Seat | null => (piece === null ? null : piece < 9 ? 0 : 1);
const pointsOf = (board: MorrisState["board"], seat: Seat) => board.flatMap((piece, at) => (ownerOf(piece) === seat ? [at] : []));
const millsAt = (board: MorrisState["board"], at: number) =>
  MILLS.filter((mill) => mill.includes(at) && mill.every((p) => ownerOf(board[p]) === ownerOf(board[at])));

export const phaseOf = ({ board, hand }: MorrisState, seat: Seat) =>
  hand[seat] > 0 ? "placing" : pointsOf(board, seat).length === 3 ? "flying" : "moving";

/** Where the piece on `from` may go. */
export function movesFrom(state: MorrisState, from: number): number[] {
  const seat = ownerOf(state.board[from]);
  if (seat === null || seat !== state.turn || state.removing || state.outcome || state.hand[seat]) return [];
  const free = (at: number) => state.board[at] === null;
  return phaseOf(state, seat) === "flying" ? SPOTS.flatMap((_, at) => (free(at) ? [at] : [])) : NEXT_TO[from].filter(free);
}

/** Rival pieces that may be taken: any outside a mill, or any at all if they're all in mills. */
export function removable({ board, turn, removing }: MorrisState): number[] {
  if (!removing) return [];
  const theirs = pointsOf(board, other(turn));
  const loose = theirs.filter((at) => !millsAt(board, at).length);
  return loose.length ? loose : theirs;
}

function passTurn(state: MorrisState): MorrisState {
  const me = state.turn;
  const next = { ...state, removing: false, turn: other(me) };
  const theirs = pointsOf(next.board, next.turn);
  let outcome: Outcome | null = null;
  if (theirs.length + next.hand[next.turn] < 3) outcome = { winner: me, reason: "Only two pieces left", close: pointsOf(next.board, me).length === 3 };
  else if (!next.hand[next.turn] && theirs.every((at) => !movesFrom(next, at).length)) outcome = { winner: me, reason: "Boxed in, with nowhere to move" };
  else if (next.quiet >= QUIET_TURNS * 2) outcome = { winner: null, reason: `${QUIET_TURNS} turns each without a capture` };
  return { ...next, outcome };
}

export function playMorris(state: MorrisState, move: MorrisMove): MorrisState {
  if (state.outcome) return state;
  const me = state.turn;

  if ("remove" in move) {
    return removable(state).includes(move.remove) ? passTurn({ ...state, board: state.board.with(move.remove, null), quiet: 0 }) : state;
  }

  const { from, to } = move;
  if (state.removing || state.board[to] !== null) return state;
  const placing = state.hand[me] > 0;
  if (placing ? from !== undefined : from === undefined || !movesFrom(state, from).includes(to)) return state;

  const board = [...state.board];
  board[to] = placing ? me * 9 + 9 - state.hand[me] : board[from!];
  if (!placing) board[from!] = null;
  const mill = millsAt(board, to).flat();
  const next: MorrisState = {
    ...state,
    board,
    hand: placing ? (state.hand.with(me, state.hand[me] - 1) as MorrisState["hand"]) : state.hand,
    mill,
    last: to,
    quiet: placing ? 0 : state.quiet + 1,
  };
  // Even two mills at once only take one piece.
  return mill.length ? { ...next, removing: true } : passTurn(next);
}
