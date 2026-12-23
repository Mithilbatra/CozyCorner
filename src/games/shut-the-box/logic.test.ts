import { describe, expect, it } from "vitest";
import { canMake, createBox, mayUseOneDie, playBox, type BoxMove, type BoxState } from "./logic";

const play = (rounds: number, ...moves: BoxMove[]) => moves.reduce<BoxState>((s, m) => playBox(s, m), createBox(0, { rounds }));
/** Shuts everything: 45 points of dice, always payable. */
const perfect: BoxMove[] = [
  { roll: [6, 6] }, { shut: [9, 3] }, { roll: [6, 6] }, { shut: [8, 4] }, { roll: [6, 6] }, { shut: [7, 5] }, { roll: [6, 3] }, { shut: [6, 2, 1] },
];

describe("shut the box", () => {
  it("knows what the tiles can make", () => {
    expect(canMake([1, 2, 3, 4, 5, 6, 7, 8, 9], 12)).toBe(true);
    expect(canMake([1, 9], 5)).toBe(false);
    expect(canMake([2, 3], 5)).toBe(true);
    expect(canMake([2, 2 + 3], 4)).toBe(false);
  });
  it("shuts any tiles that add up to the dice", () => {
    const s = play(1, { roll: [4, 5] }, { shut: [2, 3, 4] });
    expect(s).toMatchObject({ open: [1, 5, 6, 7, 8, 9], roll: null, turn: 0 });
  });
  it("refuses wrong totals, shut tiles, repeats and shutting before rolling", () => {
    const fresh = createBox(0, { rounds: 1 });
    expect(playBox(fresh, { shut: [1] })).toBe(fresh);
    const rolled = play(1, { roll: [4, 5] }, { shut: [9] }, { roll: [4, 5] });
    for (const shut of [[9], [4, 4, 1], [8], []]) expect(playBox(rolled, { shut })).toBe(rolled);
    expect(playBox(rolled, { roll: [1, 1] })).toBe(rolled);
  });
  it("only allows one die once 7, 8 and 9 are shut", () => {
    const early = createBox(0, { rounds: 1 });
    expect(playBox(early, { roll: [3] })).toBe(early);
    const late = play(1, { roll: [6, 3] }, { shut: [9] }, { roll: [6, 2] }, { shut: [8] }, { roll: [6, 1] }, { shut: [7] });
    expect(mayUseOneDie(late.open)).toBe(true);
    expect(playBox(late, { roll: [3] }).roll).toEqual([3]);
    expect(playBox(late, { roll: [3, 3] }).roll).toEqual([3, 3]);
  });
  it("ends the turn when nothing fits, scoring what's left, then resets for the other player", () => {
    const s = play(1, { roll: [6, 3] }, { shut: [9] }, { roll: [6, 2] }, { shut: [8] }, { roll: [6, 1] }, { shut: [7] }, { roll: [6, 5] }, { shut: [6, 5] }, { roll: [6, 5] });
    expect(s).toMatchObject({ done: true, scores: [[10], []], turn: 0, open: [1, 2, 3, 4] });
    expect(playBox(s, { roll: [1, 1] })).toBe(s);
    expect(playBox(s, "next")).toMatchObject({ done: false, turn: 1, open: [1, 2, 3, 4, 5, 6, 7, 8, 9] });
  });
  it("shutting every tile scores nothing at all", () => {
    expect(play(1, ...perfect)).toMatchObject({ done: true, open: [], scores: [[0], []] });
  });
  it("lowest total wins after every round, and level totals draw", () => {
    expect(play(1, ...perfect, "next", ...perfect).outcome).toEqual({ winner: null, reason: "0 points each" });
    const lose: BoxMove[] = [{ roll: [6, 6] }, { shut: [9, 3] }, { roll: [6, 6] }, { shut: [8, 4] }, { roll: [6, 6] }, { shut: [7, 5] }, { roll: [6, 6] }];
    const s = play(1, ...lose, "next", ...perfect);
    expect(s.scores).toEqual([[9], [0]]);
    expect(s.outcome).toEqual({ winner: 1, reason: "0 points against 9, and low wins", close: false });
    expect(play(2, ...lose, "next", ...perfect).outcome).toBeNull();
    expect(play(2, ...lose, "next", ...perfect, "next", ...perfect, "next", ...lose).outcome).toEqual({ winner: null, reason: "9 points each" });
  });
});
