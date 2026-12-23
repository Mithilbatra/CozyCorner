import { other, type Outcome, type Seat, type TurnState } from "../types";

export interface Piece {
  id: number;
  seat: Seat;
  king: boolean;
  /** 0–63, row 0 at the top. Player 1 starts at the bottom and moves up. */
  at: number;
}

export interface CheckersMove {
  id: number;
  to: number;
  /** Id of the piece jumped over, or null for a plain step. */
  jumped: number | null;
}

export interface CheckersState extends TurnState {
  pieces: Piece[];
  /** Mid-jump: only this piece may move, and it must keep capturing. */
  chain: number | null;
  /** Turns since the last capture or man move. Forty each is a draw. */
  quiet: number;
  last: { from: number; to: number } | null;
}

export const isDark = (at: number) => (Math.floor(at / 8) + (at % 8)) % 2 === 1;

export function createCheckers(first: Seat): CheckersState {
  const squares = Array.from({ length: 64 }, (_, at) => at).filter((at) => isDark(at) && (at < 24 || at >= 40));
  return {
    pieces: squares.map((at, id) => ({ id, at, seat: at < 24 ? 1 : 0, king: false })),
    turn: first,
    chain: null,
    quiet: 0,
    last: null,
    outcome: null,
  };
}

function pieceMoves(pieces: Piece[], piece: Piece): CheckersMove[] {
  const on = (row: number, col: number) => pieces.find((p) => p.at === row * 8 + col);
  const inside = (row: number, col: number) => row >= 0 && row < 8 && col >= 0 && col < 8;
  const row = Math.floor(piece.at / 8);
  const col = piece.at % 8;
  const forward = piece.seat === 0 ? -1 : 1;
  const moves: CheckersMove[] = [];
  for (const dr of piece.king ? [forward, -forward] : [forward]) {
    for (const dc of [-1, 1]) {
      if (!inside(row + dr, col + dc)) continue;
      const neighbour = on(row + dr, col + dc);
      if (!neighbour) {
        moves.push({ id: piece.id, to: (row + dr) * 8 + col + dc, jumped: null });
      } else if (neighbour.seat !== piece.seat && inside(row + 2 * dr, col + 2 * dc) && !on(row + 2 * dr, col + 2 * dc)) {
        moves.push({ id: piece.id, to: (row + 2 * dr) * 8 + col + 2 * dc, jumped: neighbour.id });
      }
    }
  }
  return moves;
}

/** Captures are mandatory: if any exist, they are the only legal moves. */
function movesFor(pieces: Piece[], seat: Seat, chain: number | null): CheckersMove[] {
  const all = pieces.filter((p) => p.seat === seat && (chain === null || p.id === chain)).flatMap((p) => pieceMoves(pieces, p));
  const jumps = all.filter((m) => m.jumped !== null);
  return jumps.length || chain !== null ? jumps : all;
}

export const legalMoves = (state: CheckersState) => (state.outcome ? [] : movesFor(state.pieces, state.turn, state.chain));

export function playCheckers(state: CheckersState, { id, to }: { id: number; to: number }): CheckersState {
  const move = legalMoves(state).find((m) => m.id === id && m.to === to);
  if (!move) return state;

  const before = state.pieces.find((p) => p.id === id)!;
  const crowned = !before.king && Math.floor(to / 8) === (before.seat === 0 ? 0 : 7);
  const after = { ...before, at: to, king: before.king || crowned };
  const pieces = state.pieces.filter((p) => p.id !== move.jumped).map((p) => (p.id === id ? after : p));
  const last = { from: before.at, to };

  // A man that reaches the far row is crowned and its turn ends, even if it could jump on.
  if (move.jumped !== null && !crowned && pieceMoves(pieces, after).some((m) => m.jumped !== null)) {
    return { ...state, pieces, last, chain: id, quiet: 0 };
  }

  const rival = other(state.turn);
  const quiet = move.jumped !== null || !before.king ? 0 : state.quiet + 1;
  let outcome: Outcome | null = null;
  if (!pieces.some((p) => p.seat === rival)) {
    outcome = { winner: state.turn, reason: "Every last piece captured", close: pieces.length <= 2 };
  } else if (movesFor(pieces, rival, null).length === 0) {
    outcome = { winner: state.turn, reason: "No moves left to make" };
  } else if (quiet >= 80) {
    outcome = { winner: null, reason: "Forty moves each without a capture" };
  }
  return { pieces, last, turn: rival, chain: null, quiet, outcome };
}
