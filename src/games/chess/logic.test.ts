import { describe, expect, it } from "vitest";
import { createChess, legalMoves, playChess, type ChessState, type PieceSymbol, type Square } from "./logic";

const run = (state: ChessState, moves: string) =>
  moves.split(" ").reduce((s, m) => {
    const next = playChess(s, {
      from: m.slice(0, 2) as Square,
      to: m.slice(2, 4) as Square,
      promotion: m[4] as PieceSymbol | undefined,
    });
    expect(next, `${m} should be legal`).not.toBe(s);
    return next;
  }, state);
const at = (s: ChessState, square: string) => s.pieces.find((p) => p.square === square);

describe("chess", () => {
  it("gives white to whoever goes first and alternates", () => {
    const s = createChess(1);
    expect(s.turn).toBe(1);
    expect(run(s, "e2e4").turn).toBe(0);
  });

  it("returns the same state for illegal moves", () => {
    const s = createChess(0);
    expect(playChess(s, { from: "e2", to: "e5" })).toBe(s);
    expect(playChess(s, { from: "e7", to: "e5" })).toBe(s);
  });

  it("detects checkmate and stops play", () => {
    const s = run(createChess(0), "f2f3 e7e5 g2g4 d8h4");
    expect(s.outcome).toEqual({ winner: 1, reason: "Checkmate" });
    expect(legalMoves(s, "e2")).toEqual([]);
  });

  it("credits the right seat when player 2 is white", () => {
    expect(run(createChess(1), "f2f3 e7e5 g2g4 d8h4").outcome?.winner).toBe(0);
  });

  it("detects stalemate", () => {
    const s = run(createChess(0, "7k/8/6K1/8/8/8/8/5Q2 w - - 0 1"), "f1f7");
    expect(s.outcome).toEqual({ winner: null, reason: "Stalemate" });
  });

  it("detects insufficient material", () => {
    const s = run(createChess(0, "7k/8/8/8/8/8/r7/K7 w - - 0 1"), "a1a2");
    expect(s.outcome?.winner).toBeNull();
    expect(s.captured).toEqual([{ type: "r", color: "b" }]);
  });

  it("detects threefold repetition on the third occurrence, not before", () => {
    const shuffle = "g1f3 g8f6 f3g1 f6g8";
    const twice = run(createChess(0), shuffle);
    expect(twice.outcome).toBeNull();
    expect(run(twice, shuffle).outcome?.reason).toMatch(/three times/);
  });

  it("detects the fifty-move rule", () => {
    const s = run(createChess(0, "7k/8/8/8/8/8/R7/K7 w - - 99 80"), "a2b2");
    expect(s.outcome?.reason).toMatch(/Fifty/);
  });

  it("moves the rook when castling on either side", () => {
    const fen = "r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1";
    const short = run(createChess(0, fen), "e1g1");
    expect(at(short, "f1")?.type).toBe("r");
    expect(at(short, "h1")).toBeUndefined();
    const long = run(short, "e8c8");
    expect(at(long, "d8")?.type).toBe("r");
    expect(at(long, "a8")).toBeUndefined();
  });

  it("removes the passed pawn on en passant, and only straight away", () => {
    const ready = run(createChess(0), "e2e4 a7a6 e4e5 d7d5");
    const taken = run(ready, "e5d6");
    expect(at(taken, "d5")).toBeUndefined();
    expect(at(taken, "d6")?.color).toBe("w");
    const late = run(ready, "h2h3 h7h6");
    expect(playChess(late, { from: "e5", to: "d6" })).toBe(late);
  });

  it("requires a promotion choice and honours it", () => {
    const s = createChess(0, "7k/P7/8/8/8/8/8/K7 w - - 0 1");
    expect(playChess(s, { from: "a7", to: "a8" })).toBe(s);
    expect(at(run(s, "a7a8n"), "a8")?.type).toBe("n");
    const queened = run(s, "a7a8q");
    expect(queened.check).toBe(true);
  });

  it("does not let a pinned piece expose its king", () => {
    expect(legalMoves(createChess(0, "4r2k/8/8/8/8/8/4N3/4K3 w - - 0 1"), "e2")).toEqual([]);
  });
});
