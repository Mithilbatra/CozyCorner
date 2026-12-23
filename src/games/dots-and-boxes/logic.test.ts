import { describe, expect, it } from "vitest";
import { createDots, drawLine, horizontal as h, tally, vertical as v } from "./logic";

const run = (size: number, lines: number[]) => lines.reduce((s, l) => drawLine(s, l), createDots(0, { size }));

describe("dots and boxes", () => {
  it("has the right number of lines, each touching a real box", () => {
    expect(createDots(0, { size: 3 }).lines).toHaveLength(24);
    expect(v(3, 2, 3)).toBe(23);
  });
  it("gives another turn for closing a box", () => {
    const s = run(2, [h(2, 0, 0), h(2, 1, 0), v(2, 0, 0)]);
    expect(s.turn).toBe(1);
    const closed = drawLine(s, v(2, 0, 1));
    expect(closed.boxes[0]).toBe(1);
    expect(closed.turn).toBe(1);
  });
  it("can close two boxes with one line", () => {
    const s = run(2, [h(2, 0, 0), h(2, 1, 0), v(2, 0, 0), h(2, 0, 1), h(2, 1, 1), v(2, 0, 2), v(2, 0, 1)]);
    expect(tally(s.boxes)).toEqual([2, 0]);
  });
  it("ignores lines already drawn", () => {
    const s = run(3, [0]);
    expect(drawLine(s, 0)).toBe(s);
  });
  it.each([2, 3, 4, 5, 6])("fills a %i board and scores every box", (size) => {
    const total = 2 * size * (size + 1);
    const s = run(size, Array.from({ length: total }, (_, i) => (i * 7 + 3) % total).filter((l, i, all) => all.indexOf(l) === i));
    const full = Array.from({ length: total }, (_, i) => i).reduce((st, l) => drawLine(st, l), s);
    const [a, b] = tally(full.boxes);
    expect(a + b).toBe(size * size);
    expect(full.outcome?.winner).toBe(a === b ? null : a > b ? 0 : 1);
  });
});
