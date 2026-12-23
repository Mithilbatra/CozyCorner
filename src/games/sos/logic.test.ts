import { describe, expect, it } from "vitest";
import { createSos, points, writeLetter, type Letter, type SosState } from "./logic";

const write = (size: number, moves: [number, Letter][], first: 0 | 1 = 0) =>
  moves.reduce<SosState>((s, [at, letter]) => writeLetter(s, { at, letter }), createSos(first, { size }));

describe("sos", () => {
  it("scores and gives another turn, whichever letter finishes the word", () => {
    for (const order of [[0, 1, 2], [2, 0, 1], [1, 2, 0]]) {
      const s = write(4, order.map((at) => [at, at === 1 ? "O" : "S"]));
      expect(points(s)).toEqual([1, 0]);
      expect(s.turn).toBe(0);
      expect(s.found[0].cells).toEqual([0, 1, 2]);
    }
  });
  it("passes the turn when nothing is spelled", () => {
    expect(write(4, [[0, "S"]]).turn).toBe(1);
    expect(write(4, [[0, "O"], [1, "S"], [2, "O"]]).found).toEqual([]);
  });
  it("finds down and both diagonals", () => {
    expect(write(4, [[0, "S"], [4, "O"], [8, "S"]]).found[0].cells).toEqual([0, 4, 8]);
    expect(write(4, [[0, "S"], [5, "O"], [10, "S"]]).found[0].cells).toEqual([0, 5, 10]);
    expect(write(4, [[2, "S"], [5, "O"], [8, "S"]]).found[0].cells).toEqual([2, 5, 8]);
  });
  it("one letter can finish several at once", () => {
    // Four corners and four edges of S around an empty middle.
    const s = write(3, [[0, "S"], [1, "S"], [2, "S"], [3, "S"], [5, "S"], [6, "S"], [7, "S"], [8, "S"], [4, "O"]]);
    expect(s.found).toHaveLength(4);
    expect(s.outcome).toMatchObject({ winner: 0, reason: "4 SOS to 0" });
  });
  it("doesn't wrap round the edge of the page", () => {
    expect(write(4, [[2, "S"], [3, "O"], [4, "S"]]).found).toEqual([]);
  });
  it("refuses taken squares and full pages", () => {
    const s = write(3, [[0, "S"]]);
    expect(writeLetter(s, { at: 0, letter: "O" })).toBe(s);
    const full = write(3, Array.from({ length: 9 }, (_, i) => [i, "O"]));
    expect(full.outcome).toEqual({ winner: null, reason: "0 SOS to 0" });
    expect(writeLetter(full, { at: 4, letter: "S" })).toBe(full);
  });
});
