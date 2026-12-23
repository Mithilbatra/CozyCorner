import { describe, expect, it } from "vitest";
import { createTicTacToe, mark } from "./logic";

const run = (cells: number[], first: 0 | 1 = 0) => cells.reduce((s, at) => mark(s, at), createTicTacToe(first));

describe("tic-tac-toe", () => {
  it.each([
    [[0, 3, 1, 4, 2], [0, 1, 2]],
    [[0, 1, 3, 2, 6], [0, 3, 6]],
    [[0, 1, 4, 2, 8], [0, 4, 8]],
    [[2, 0, 4, 1, 6], [2, 4, 6]],
  ])("finds the win in %j", (moves, line) => {
    const s = run(moves);
    expect(s.line).toEqual(line);
    expect(s.outcome?.winner).toBe(0);
    expect(mark(s, 8)).toBe(s);
  });
  it("calls a draw, but not when the last square wins", () => {
    expect(run([0, 1, 2, 4, 3, 5, 7, 6, 8]).outcome).toMatchObject({ winner: null });
    expect(run([0, 1, 2, 3, 4, 5, 7, 6, 8]).outcome).toMatchObject({ winner: 0, close: true });
  });
  it("ignores taken squares and lets player 2 start", () => {
    const s = run([4], 1);
    expect(s.cells[4]).toBe(1);
    expect(mark(s, 4)).toBe(s);
  });
});
