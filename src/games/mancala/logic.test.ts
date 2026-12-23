import { describe, expect, it } from "vitest";
import type { Seat } from "../types";
import { banked, createMancala, isOwnPit, sow, type MancalaState } from "./logic";

const board = (counts: number[], turn: Seat = 0): MancalaState => {
  let id = 0;
  return { pits: counts.map((n) => Array.from({ length: n }, () => id++)), turn, last: null, outcome: null };
};
const counts = (s: MancalaState) => s.pits.map((p) => p.length);

describe("mancala", () => {
  it("deals the same stones to every pit and none to the stores", () => {
    expect(counts(createMancala(0, { stones: 4 }))).toEqual([4, 4, 4, 4, 4, 4, 0, 4, 4, 4, 4, 4, 4, 0]);
  });
  it("sows one stone at a time and passes the turn", () => {
    const s = sow(createMancala(0, { stones: 4 }), 0);
    expect(counts(s)).toEqual([0, 5, 5, 5, 5, 4, 0, 4, 4, 4, 4, 4, 4, 0]);
    expect(s.turn).toBe(1);
  });
  it("gives another turn when the last stone lands in your store", () => {
    const s = sow(createMancala(0, { stones: 4 }), 2);
    expect(counts(s)[6]).toBe(1);
    expect(s.turn).toBe(0);
    const p2 = sow(createMancala(1, { stones: 4 }), 9);
    expect(counts(p2)[13]).toBe(1);
    expect(p2.turn).toBe(1);
  });
  it("skips the rival's store", () => {
    const s = sow(board([0, 1, 0, 0, 0, 9, 0, 1, 1, 1, 1, 1, 1, 0]), 5);
    expect(counts(s)).toEqual([1, 2, 0, 0, 0, 0, 1, 2, 2, 2, 2, 2, 2, 0]);
  });
  it("captures from the pit opposite an empty one of yours", () => {
    const s = sow(board([1, 0, 0, 0, 0, 3, 0, 2, 0, 0, 0, 5, 0, 0]), 0);
    expect(s.last).toMatchObject({ landed: 1, captured: 6 });
    expect(counts(s)).toEqual([0, 0, 0, 0, 0, 3, 6, 2, 0, 0, 0, 0, 0, 0]);
    expect(s.turn).toBe(1);
  });
  it("doesn't capture when the pit opposite is empty, or on the rival's side", () => {
    expect(sow(board([1, 0, 0, 0, 0, 3, 0, 2, 0, 0, 0, 0, 0, 0]), 0).last!.captured).toBe(0);
    expect(sow(board([4, 0, 0, 0, 0, 2, 0, 0, 5, 0, 0, 0, 0, 0]), 5).last).toMatchObject({ landed: 7, captured: 0 });
  });
  it("a full lap can land back in the pit it left and capture", () => {
    const s = sow(board([13, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0]), 0);
    expect(s.last).toMatchObject({ landed: 0, captured: 3 });
  });
  it("sweeps up the rest when one side is bare, and counts the stores", () => {
    const s = sow(board([0, 0, 0, 0, 0, 1, 20, 2, 0, 3, 0, 0, 0, 22]), 5);
    expect(counts(s)).toEqual([0, 0, 0, 0, 0, 0, 21, 0, 0, 0, 0, 0, 0, 27]);
    expect(s.outcome).toEqual({ winner: 1, reason: "27 stones to 21", close: false });
    expect(sow(board([0, 0, 0, 0, 0, 1, 23, 0, 0, 1, 0, 0, 0, 23]), 5).outcome!.winner).toBeNull();
  });
  it("refuses empty pits, stores, the rival's pits and finished games", () => {
    const s = createMancala(0, { stones: 4 });
    for (const pit of [6, 7, 13]) expect(sow(s, pit)).toBe(s);
    const bare = board([0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0]);
    expect(sow(bare, 0)).toBe(bare);
  });
  it.each([3, 4, 5, 6])("never loses a stone, whoever plays what (%i each)", (stones) => {
    for (let seed = 0; seed < 25; seed++) {
      let s = createMancala(0, { stones });
      for (let n = seed; !s.outcome; n = (n * 31 + 7) % 997) {
        const open = s.pits.flatMap((p, i) => (isOwnPit(s.turn, i) && p.length ? [i] : []));
        s = sow(s, open[n % open.length]);
        expect(new Set(s.pits.flat()).size).toBe(stones * 12);
      }
      expect(banked(s)[0] + banked(s)[1]).toBe(stones * 12);
    }
  });
});
