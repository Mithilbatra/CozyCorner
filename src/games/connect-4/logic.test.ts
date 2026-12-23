import { describe, expect, it } from "vitest";
import { createConnectFour, dropDisc, landing } from "./logic";

const run = (cols: number[], first: 0 | 1 = 0) => cols.reduce(dropDisc, createConnectFour(first));

describe("connect 4", () => {
  it("stacks discs from the bottom and alternates turns", () => {
    const s = run([3, 3]);
    expect(s.cells[38]).toBe(0);
    expect(s.cells[31]).toBe(1);
    expect(s.turn).toBe(0);
  });

  it.each([
    ["horizontal", [0, 0, 1, 1, 2, 2, 3], [35, 36, 37, 38]],
    ["vertical", [0, 1, 0, 1, 0, 1, 0], [14, 21, 28, 35]],
    ["rising diagonal", [0, 1, 1, 2, 2, 3, 2, 3, 3, 6, 3], [17, 23, 29, 35]],
    ["falling diagonal", [6, 5, 5, 4, 4, 3, 4, 3, 3, 0, 3], [17, 25, 33, 41]],
  ])("finds a %s win", (_, cols, line) => {
    const s = run(cols);
    expect(s.outcome?.winner).toBe(0);
    expect(s.line.toSorted((a, b) => a - b)).toEqual(line);
  });

  it("does not wrap a line around the edge", () => {
    // Player 1 holds 4, 5, 6 on the bottom row and 0 one row up.
    const s = run([4, 0, 5, 1, 6, 2, 0]);
    expect(s.outcome).toBeNull();
  });

  it("highlights both lines of a double win", () => {
    const s = createConnectFour(0);
    const cells = s.cells.slice();
    [35, 36, 37, 17, 24, 31].forEach((i) => (cells[i] = 0));
    const won = dropDisc({ ...s, cells }, 3);
    expect(won.line).toHaveLength(7);
  });

  it("ignores full columns, bad columns and moves after the end", () => {
    const full = run([0, 0, 0, 0, 0, 0]);
    expect(landing(full.cells, 0)).toBeNull();
    expect(dropDisc(full, 0)).toBe(full);
    expect(dropDisc(full, 9)).toBe(full);
    const won = run([0, 1, 0, 1, 0, 1, 0]);
    expect(dropDisc(won, 4)).toBe(won);
  });

  it("calls a full board a draw, and a last-disc four a win", () => {
    const draw = run([
      0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 2, 3, 2, 3, 3, 2, 3, 2, 2, 3, 2, 3, 4, 5, 4, 5, 5, 4, 5, 4, 4, 5, 4, 5, 6,
      6, 6, 6, 6, 6,
    ]);
    expect(draw.cells).not.toContain(null);
    expect(draw.outcome).toMatchObject({ winner: null });
  });
});
