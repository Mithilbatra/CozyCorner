import { Chess, type Color, type PieceSymbol, type Square } from "chess.js";
import { other, type Outcome, type Seat, type TurnState } from "../types";

export type { Color, PieceSymbol, Square };

/** Pieces keep a stable id so the UI can glide them from square to square. */
export interface Piece {
  id: string;
  type: PieceSymbol;
  color: Color;
  square: Square;
}

export interface ChessState extends TurnState {
  first: Seat;
  fen: string;
  /** How often each position has occurred, for threefold repetition. */
  seen: Record<string, number>;
  san: string[];
  pieces: Piece[];
  captured: { type: PieceSymbol; color: Color }[];
  last: { from: Square; to: Square } | null;
  check: boolean;
}

export interface ChessMove {
  from: Square;
  to: Square;
  promotion?: PieceSymbol;
}

export const seatOf = (state: ChessState, color: Color): Seat =>
  color === "w" ? state.first : other(state.first);

/** Position, side to move, castling and en passant rights: what repetition compares. */
const positionKey = (fen: string) => fen.split(" ").slice(0, 4).join(" ");

export function createChess(first: Seat, fen?: string): ChessState {
  const chess = new Chess(fen);
  const state: ChessState = {
    first,
    turn: first,
    fen: chess.fen(),
    seen: { [positionKey(chess.fen())]: 1 },
    san: [],
    pieces: chess
      .board()
      .flat()
      .filter((p) => p !== null)
      .map((p) => ({ ...p, id: p.color + p.type + p.square })),
    captured: [],
    last: null,
    check: chess.isCheck(),
    outcome: null,
  };
  return { ...state, turn: seatOf(state, chess.turn()) };
}

export function legalMoves(state: ChessState, square: Square) {
  return state.outcome ? [] : new Chess(state.fen).moves({ square, verbose: true });
}

function judge(chess: Chess, mover: Seat, repeats: number): Outcome | null {
  if (chess.isCheckmate()) return { winner: mover, reason: "Checkmate" };
  if (chess.isStalemate()) return { winner: null, reason: "Stalemate" };
  if (chess.isInsufficientMaterial()) return { winner: null, reason: "Not enough pieces left to mate" };
  if (repeats >= 3) return { winner: null, reason: "Same position three times" };
  if (chess.isDrawByFiftyMoves()) return { winner: null, reason: "Fifty quiet moves" };
  return null;
}

export function playChess(state: ChessState, { from, to, promotion }: ChessMove): ChessState {
  const legal = legalMoves(state, from).find((m) => m.to === to && m.promotion === promotion);
  if (!legal) return state;

  const chess = new Chess(state.fen);
  const move = chess.move({ from, to, promotion });
  const key = positionKey(chess.fen());
  const seen = { ...state.seen, [key]: (state.seen[key] ?? 0) + 1 };

  const captureSquare = move.isEnPassant() ? ((to[0] + from[1]) as Square) : to;
  const rank = from[1];
  const rook = move.isKingsideCastle()
    ? { from: "h" + rank, to: "f" + rank }
    : move.isQueensideCastle()
      ? { from: "a" + rank, to: "d" + rank }
      : null;

  return {
    ...state,
    turn: other(state.turn),
    fen: chess.fen(),
    seen,
    san: [...state.san, move.san],
    pieces: state.pieces
      .filter((p) => !(move.captured && p.square === captureSquare))
      .map((p) => {
        if (p.square === from) return { ...p, square: to, type: promotion ?? p.type };
        if (rook && p.square === rook.from) return { ...p, square: rook.to as Square };
        return p;
      }),
    captured: move.captured
      ? [...state.captured, { type: move.captured, color: move.color === "w" ? "b" : "w" }]
      : state.captured,
    last: { from, to },
    check: chess.isCheck(),
    outcome: judge(chess, state.turn, seen[key]),
  };
}
