import { describe, expect, it } from "vitest";
import { count, createReversi, flipsFor, placeDisc, validMoves, type ReversiState } from "./logic";

const board = (rows: string[], turn: 0 | 1 = 0): ReversiState => ({
  ...createReversi(turn),
  turn,
  cells: rows.join("").split("").map((c) => (c === "." ? null : c === "x" ? 0 : 1)),
});
const blank = "........";

describe("reversi", () => {
  it("opens with four legal moves for either player", () => {
    expect(validMoves(createReversi(0).cells, 0)).toEqual([19, 26, 37, 44]);
    expect(validMoves(createReversi(1).cells, 1)).toEqual([19, 26, 37, 44]);
  });

  it("flips captured discs and rejects moves that capture nothing", () => {
    const s = createReversi(0);
    const next = placeDisc(s, 19);
    expect(count(next.cells)).toEqual([4, 1]);
    expect(next.flipped).toEqual([27]);
    expect(placeDisc(s, 0)).toBe(s);
    expect(placeDisc(s, 27)).toBe(s);
  });

  it("flips in several directions at once and never wraps around an edge", () => {
    const s = board([".oox....", "oo......", "o.x.....", "x.......", blank, blank, blank, blank]);
    expect(flipsFor(s.cells, 0, 0).toSorted((a, b) => a - b)).toEqual([1, 2, 8, 9, 16]);
    expect(flipsFor(board([".......o", "x.......", blank, blank, blank, blank, blank, blank]).cells, 6, 0)).toEqual([]);
  });

  it("keeps the turn and names who passed", () => {
    const next = placeDisc(board(["xo.o....", blank, blank, blank, blank, blank, blank, "xo......"]), 2);
    expect(validMoves(next.cells, 1)).toEqual([]);
    expect(next).toMatchObject({ turn: 0, passed: 1, outcome: null });
  });

  it("ends when nobody can move, even with empty squares", () => {
    const next = placeDisc(board(["xo......", blank, blank, blank, blank, blank, blank, blank]), 2);
    expect(next.outcome).toMatchObject({ winner: 0, reason: "3 discs to 0" });
  });

  it("always finishes, with a winner that matches the count", () => {
    for (let game = 0; game < 40; game++) {
      let s = createReversi((game % 2) as 0 | 1);
      let seed = game + 1;
      while (!s.outcome) {
        const moves = validMoves(s.cells, s.turn);
        seed = (seed * 48271) % 2147483647;
        const next = placeDisc(s, moves[seed % moves.length]);
        expect(next).not.toBe(s);
        s = next;
      }
      const [a, b] = count(s.cells);
      expect(s.outcome.winner).toBe(a === b ? null : a > b ? 0 : 1);
    }
  });
});
