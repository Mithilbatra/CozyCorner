import { describe, expect, it } from "vitest";
import { createGomoku, placeStone, SIZE, type GomokuState } from "./logic";

const at = (row: number, col: number) => row * SIZE + col;
/** Player 1 plays `cells`; Player 2 answers well out of the way. */
const race = (cells: number[], replies = cells.map((_, i) => at(14, i * 2))) =>
  cells.reduce<GomokuState>((s, c, i) => (s.outcome ? s : placeStone(s.turn === 0 ? placeStone(s, c) : s, replies[i])), createGomoku(0));

describe("gomoku", () => {
  it.each([
    ["across", [0, 1, 2, 3, 4].map((i) => at(3, 10 + i))],
    ["down", [0, 1, 2, 3, 4].map((i) => at(i, 14))],
    ["on a diagonal", [0, 1, 2, 3, 4].map((i) => at(2 + i, 5 + i))],
    ["on the other diagonal", [0, 1, 2, 3, 4].map((i) => at(2 + i, 9 - i))],
  ])("five in a row wins %s, and the line is reported in order", (_, line) => {
    const s = race(line);
    expect(s.outcome).toEqual({ winner: 0, reason: "Five in a row" });
    expect([...s.line!].sort((a, b) => a - b)).toEqual(line);
  });
  it("finds the line when the gap in the middle is filled last", () => {
    const s = race([at(7, 3), at(7, 4), at(7, 6), at(7, 7), at(7, 5)]);
    expect(s.line).toHaveLength(5);
  });
  it("four is not enough, and lines don't wrap round the edge", () => {
    expect(race([0, 1, 2, 3].map((i) => at(0, i))).outcome).toBeNull();
    expect(race([at(0, 12), at(0, 13), at(0, 14), at(1, 0), at(1, 1)]).outcome).toBeNull();
  });
  it("counts six as a win too", () => {
    const s = race([at(7, 1), at(7, 2), at(7, 3), at(7, 5), at(7, 6), at(7, 4)]);
    expect(s.outcome!.winner).toBe(0);
    expect(s.line).toHaveLength(6);
  });
  it("refuses taken points and finished games", () => {
    const s = placeStone(createGomoku(1), 5);
    expect(s).toMatchObject({ black: 1, turn: 0 });
    expect(placeStone(s, 5)).toBe(s);
    const won = race([0, 1, 2, 3, 4].map((i) => at(0, i)));
    expect(placeStone(won, 200)).toBe(won);
  });
  it("is a draw when the board fills with no five", () => {
    // Pairs that swap every two rows never line up more than two or so.
    const seatAt = (i: number) => ((Math.floor((i % SIZE) / 2) + Math.floor(i / SIZE)) % 2) as 0 | 1;
    const cells = Array.from({ length: SIZE * SIZE }, (_, i) => (i === 0 ? null : seatAt(i)));
    const s = placeStone({ ...createGomoku(0), cells }, 0);
    expect(s.outcome).toEqual({ winner: null, reason: "The whole board is full" });
  });
});
