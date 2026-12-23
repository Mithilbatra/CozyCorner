import { describe, expect, it } from "vitest";
import { createNim, sticksLeft, takeSticks } from "./logic";

const nim = (rows: number[], last: "wins" | "loses") => createNim(0, { rows, last });

describe("nim", () => {
  it("takes any number from one row", () => {
    const s = takeSticks(nim([3, 5], "loses"), { row: 1, sticks: [0, 2, 4] });
    expect(sticksLeft(s)).toBe(5);
    expect(s).toMatchObject({ turn: 1, last: { seat: 0, count: 3 } });
  });
  it("rejects empty turns, missing rows and sticks already gone", () => {
    const s = takeSticks(nim([3], "loses"), { row: 0, sticks: [1] });
    expect(takeSticks(s, { row: 0, sticks: [] })).toBe(s);
    expect(takeSticks(s, { row: 0, sticks: [0, 1] })).toBe(s);
    expect(takeSticks(s, { row: 4, sticks: [0] })).toBe(s);
    expect(takeSticks(s, { row: 0, sticks: [3] })).toBe(s);
  });
  it("honours both last-stick rules", () => {
    expect(takeSticks(nim([1], "wins"), { row: 0, sticks: [0] }).outcome?.winner).toBe(0);
    expect(takeSticks(nim([1], "loses"), { row: 0, sticks: [0] }).outcome?.winner).toBe(1);
  });
});
