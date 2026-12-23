import { describe, expect, it } from "vitest";
import { createCheckers, legalMoves, playCheckers, type CheckersState, type Piece } from "./logic";

const sq = (row: number, col: number) => row * 8 + col;
const table = (pieces: Omit<Piece, "id">[], turn: 0 | 1 = 0): CheckersState => ({
  ...createCheckers(turn),
  pieces: pieces.map((p, id) => ({ ...p, id })),
});
const man = (seat: 0 | 1, row: number, col: number, king = false) => ({ seat, king, at: sq(row, col) });

describe("checkers", () => {
  it("sets up twelve a side with seven opening moves for either player", () => {
    for (const first of [0, 1] as const) {
      const s = createCheckers(first);
      expect(s.pieces.filter((p) => p.seat === first)).toHaveLength(12);
      expect(legalMoves(s)).toHaveLength(7);
    }
  });

  it("only lets men move forward, and kings both ways", () => {
    expect(legalMoves(table([man(0, 4, 3), man(1, 0, 1)])).map((m) => m.to)).toEqual([sq(3, 2), sq(3, 4)]);
    expect(legalMoves(table([man(0, 4, 3, true), man(1, 0, 1)]))).toHaveLength(4);
  });

  it("forces a capture when one is available", () => {
    const s = table([man(0, 4, 3), man(0, 7, 0), man(1, 3, 4)]);
    expect(legalMoves(s)).toEqual([{ id: 0, to: sq(2, 5), jumped: 2 }]);
    expect(playCheckers(s, { id: 1, to: sq(6, 1) })).toBe(s);
  });

  it("does not let men capture backwards", () => {
    const s = table([man(0, 4, 3), man(1, 5, 4)]);
    expect(legalMoves(s).every((m) => m.jumped === null)).toBe(true);
  });

  it("makes the same piece finish a multiple jump", () => {
    const s = table([man(0, 6, 1), man(0, 7, 6), man(1, 5, 2), man(1, 3, 4), man(1, 0, 7)]);
    const mid = playCheckers(s, { id: 0, to: sq(4, 3) });
    expect(mid.turn).toBe(0);
    expect(mid.chain).toBe(0);
    expect(playCheckers(mid, { id: 1, to: sq(6, 5) })).toBe(mid);
    const done = playCheckers(mid, { id: 0, to: sq(2, 5) });
    expect(done.turn).toBe(1);
    expect(done.chain).toBeNull();
    expect(done.pieces).toHaveLength(3);
  });

  it("crowns on the far row and ends the turn there", () => {
    const s = table([man(0, 2, 1), man(1, 1, 2), man(1, 1, 4), man(1, 5, 0)]);
    const next = playCheckers(s, { id: 0, to: sq(0, 3) });
    expect(next.pieces.find((p) => p.id === 0)?.king).toBe(true);
    expect(next.turn).toBe(1);
  });

  it("wins by capturing everything or by leaving no moves", () => {
    expect(playCheckers(table([man(0, 4, 3), man(1, 3, 4)]), { id: 0, to: sq(2, 5) }).outcome?.winner).toBe(0);
    const stuck = table([man(1, 5, 0), man(0, 6, 1), man(0, 7, 2), man(0, 7, 6)]);
    expect(playCheckers(stuck, { id: 3, to: sq(6, 5) }).outcome).toMatchObject({ winner: 0, reason: expect.stringMatching(/No moves/) });
  });

  it("draws after forty quiet moves each, but a man's move resets the count", () => {
    const s = { ...table([man(0, 7, 0, true), man(0, 6, 5), man(1, 0, 7, true)]), quiet: 79 };
    expect(playCheckers(s, { id: 0, to: sq(6, 1) }).outcome).toMatchObject({ winner: null });
    expect(playCheckers(s, { id: 1, to: sq(5, 4) })).toMatchObject({ quiet: 0, outcome: null });
  });
});
