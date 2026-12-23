import { describe, expect, it } from "vitest";
import type { Seat } from "../types";
import { boardOf, createPentago, playPentago, positionOf, SIDE, type PentagoState } from "./logic";

const STILL = [0, 0, 0, 0];
/** The block and cell that show at a board position while nothing has turned. */
const cellAt = (at: number) => {
  for (let block = 0; block < 4; block++) for (let cell = 0; cell < 9; cell++) if (positionOf(STILL, block, cell) === at) return { block, cell };
  throw new Error("off the board");
};
const setup = (mine: number[], theirs: number[] = [], turn: Seat = 0): PentagoState => {
  const s = createPentago(turn);
  const put = (at: number, seat: Seat) => { const { block, cell } = cellAt(at); s.blocks[block][cell] = seat; };
  mine.forEach((at) => put(at, 0));
  theirs.forEach((at) => put(at, 1));
  return s;
};
const twist = (block: number, clockwise = true) => ({ twist: block, clockwise });

describe("pentago", () => {
  it("covers every board position exactly once, however the blocks are turned", () => {
    for (const turns of [STILL, [1, 2, 3, 0], [-1, 5, -6, 7]]) {
      const all = [0, 1, 2, 3].flatMap((b) => Array.from({ length: 9 }, (_, c) => positionOf(turns, b, c)));
      expect([...all].sort((a, b) => a - b)).toEqual(Array.from({ length: 36 }, (_, i) => i));
    }
  });
  it("turns a block's top-left marble to the top right, clockwise, and back", () => {
    expect([1, 2, 3, 4, -1].map((n) => positionOf([n, 0, 0, 0], 0, 0))).toEqual([2, 14, 12, 0, 12]);
    expect(positionOf([0, 0, 0, 1], 3, 0)).toBe(3 * SIDE + 5);
  });
  it("needs a marble, then a twist, before the turn passes", () => {
    const s = createPentago(0);
    expect(playPentago(s, twist(0))).toBe(s);
    const placed = playPentago(s, { block: 1, cell: 4 });
    expect(placed).toMatchObject({ turn: 0, twisting: true });
    expect(playPentago(placed, { block: 0, cell: 0 })).toBe(placed);
    expect(playPentago(placed, twist(2, false))).toMatchObject({ turn: 1, twisting: false, turns: [0, 0, -1, 0] });
  });
  it("wins at once with five before the twist", () => {
    const s = playPentago(setup([0, 1, 2, 3]), cellAt(4));
    expect(s.outcome).toMatchObject({ winner: 0, reason: "Five in a row, no twist needed" });
    expect(s.line).toEqual([0, 1, 2, 3, 4]);
  });
  it("wins when the twist lines five up", () => {
    // Down the left of the top-left block becomes its top row after one clockwise turn.
    const s = playPentago(playPentago(setup([0, 6, 12, 3]), cellAt(4)), twist(0));
    expect(boardOf(s).slice(0, 5)).toEqual([0, 0, 0, 0, 0]);
    expect(s.outcome!.winner).toBe(0);
  });
  it("hands the game over if the twist only helps the rival, and draws if it helps both", () => {
    const theirs = [0, 6, 12, 3, 4];
    expect(playPentago(playPentago(setup([], theirs), cellAt(35)), twist(0)).outcome!.winner).toBe(1);
    // Player 1's right-hand column (cells 2, 8, 14) becomes the block's bottom row, meeting 15 and 16.
    const both = playPentago(playPentago(setup([2, 8, 14, 15], theirs), cellAt(16)), twist(0));
    expect(both.outcome).toMatchObject({ winner: null, reason: "One twist, two rows of five" });
  });
  it("is a draw when the board fills up", () => {
    // Bands of two never make five, and turning a block of this pattern by hand keeps it that way.
    const seatAt = (at: number) => ((Math.floor((at % SIDE) / 2) + Math.floor(at / SIDE)) % 2) as Seat;
    const all = Array.from({ length: 35 }, (_, i) => i + 1);
    const s = setup(all.filter((at) => seatAt(at) === 0), all.filter((at) => seatAt(at) === 1));
    const end = playPentago(playPentago(s, cellAt(0)), twist(3));
    expect(end.outcome).toMatchObject({ winner: null, reason: "Every hole is full" });
  });
  it("refuses filled holes and finished games", () => {
    const s = setup([0]);
    expect(playPentago(s, cellAt(0))).toBe(s);
    const won = playPentago(setup([0, 1, 2, 3]), cellAt(4));
    expect(playPentago(won, twist(0))).toBe(won);
  });
});
