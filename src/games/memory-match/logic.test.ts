import { describe, expect, it } from "vitest";
import { createMemory, flipCard, pairsWon, type MemoryState } from "./logic";

const deck = (cards: number[]): MemoryState => ({ ...createMemory(0, { pairs: cards.length / 2 }), cards });

describe("memory match", () => {
  it("deals every picture exactly twice", () => {
    const { cards } = createMemory(0, { pairs: 10 });
    expect(cards.toSorted((a, b) => a - b)).toEqual(Array.from({ length: 20 }, (_, i) => Math.floor(i / 2)));
  });
  it("keeps the turn on a match", () => {
    const s = flipCard(flipCard(deck([0, 0, 1, 1]), 0), 1);
    expect(s).toMatchObject({ turn: 0, up: [], owners: [0, 0, null, null] });
  });
  it("shows a mismatch until it settles, then passes the turn", () => {
    const s = flipCard(flipCard(deck([0, 1, 0, 1]), 0), 1);
    expect(s).toMatchObject({ turn: 0, up: [0, 1] });
    expect(flipCard(s, 2)).toBe(s);
    expect(flipCard(s, "settle")).toMatchObject({ turn: 1, up: [] });
  });
  it("ignores the same card twice, won cards, and settling nothing", () => {
    const one = flipCard(deck([0, 0, 1, 1]), 0);
    expect(flipCard(one, 0)).toBe(one);
    expect(flipCard(one, "settle")).toBe(one);
    const won = flipCard(one, 1);
    expect(flipCard(won, 0)).toBe(won);
  });
  it("ends with a winner or a draw", () => {
    const sweep = [0, 1, 2, 3].reduce((s, c) => flipCard(s, c), deck([0, 0, 1, 1]));
    expect(sweep.outcome).toMatchObject({ winner: 0, reason: "2 pairs to 0" });
    const shared = [0, 1, 2, 4].reduce((s, c) => flipCard(s, c), deck([0, 0, 1, 1, 2, 2, 3, 3]));
    const end = [2, 3, 4, 5].reduce((s, c) => flipCard(s, c), flipCard(shared, "settle"));
    const last = [6, 7].reduce((s, c) => flipCard(s, c), end);
    expect(pairsWon(last)).toEqual([1, 3]);
    expect(last.outcome?.winner).toBe(1);
  });
});
