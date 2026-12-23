import { describe, expect, it } from "vitest";
import type { Seat } from "../types";
import { BAR, createBackgammon, legalSteps, OFF, pipsLeft, playBackgammon, type BackgammonMove, type BackgammonState } from "./logic";

const fill = (men: number[]) => [...men, ...Array(15 - men.length).fill(OFF)];
const at = (mine: number[], theirs: number[], roll?: number[], turn: Seat = 0): BackgammonState => {
  const men: BackgammonState["men"] = turn === 0 ? [fill(mine), fill(theirs)] : [fill(theirs), fill(mine)];
  const s = { ...createBackgammon(turn), men };
  return roll ? playBackgammon(s, { roll }) : s;
};
const go = (s: BackgammonState, ...moves: BackgammonMove[]) => moves.reduce(playBackgammon, s);
const say = (s: BackgammonState) => legalSteps(s).map(({ from, die, to }) => `${from}-${die}>${to}`).sort();

describe("backgammon", () => {
  it("sets up 15 checkers and 167 pips each", () => {
    const s = createBackgammon(0);
    expect(s.men.map((m) => [m.length, pipsLeft(m)])).toEqual([[15, 167], [15, 167]]);
    expect(playBackgammon(s, "done")).toBe(s);
    expect(playBackgammon(s, { from: 24, die: 1 })).toBe(s);
  });
  it("offers the right opening moves, and none onto a held point", () => {
    // 24-5 and 6-5 would land on points the rival starts with.
    expect(say(playBackgammon(createBackgammon(0), { roll: [5, 1] }))).toEqual(["13-5>8", "24-1>23", "6-1>5", "8-1>7", "8-5>3"]);
  });
  it("plays each die once, a double four times, then waits for done", () => {
    let s = go(createBackgammon(0), { roll: [3, 1] }, { from: 8, die: 3 });
    expect(s.dice).toEqual([1]);
    expect(playBackgammon(s, "done")).toBe(s);
    s = go(s, { from: 6, die: 1 });
    expect(legalSteps(s)).toEqual([]);
    expect(go(s, "done")).toMatchObject({ turn: 1, rolled: null });
    expect(go(createBackgammon(0), { roll: [2, 2] }).dice).toEqual([2, 2, 2, 2]);
  });
  it("hits a lone checker, which must come back in before anything else moves", () => {
    const s = go(at([10], [18, 5], [3, 1]), { from: 10, die: 3 });
    expect(s).toMatchObject({ hit: 1 });
    expect(s.men[1]).toContain(BAR);
    const theirs = go(s, { from: 7, die: 1 }, "done", { roll: [6, 5] });
    expect(new Set(legalSteps(theirs).map((m) => m.from))).toEqual(new Set([BAR]));
    expect(go(theirs, { from: BAR, die: 5 }).men[1]).toContain(20);
  });
  it("loses the turn when the bar is shut out", () => {
    // Every entry point is held: the rival's 1–6, twice each.
    const s = at([BAR, 10], [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6], [4, 2]);
    expect(legalSteps(s)).toEqual([]);
    expect(go(s, "done").turn).toBe(1);
  });
  it("makes you play both dice when there's a way to", () => {
    // The rival holds our 4 and 3, so some first steps would leave the other die stuck.
    const s = at([10, 8], [21, 21, 22, 22], [6, 1]);
    for (const step of legalSteps(s)) expect(legalSteps(go(s, step)).length).toBeGreaterThan(0);
  });
  it("makes you play the larger die when only one will go", () => {
    // One checker on 13. 13-6-5 and 13-5-6 both land on 2, which is held; either alone is fine.
    const s = at([13], [23, 23], [6, 5]);
    expect(say(s)).toEqual(["13-6>7"]);
    expect(legalSteps(go(s, { from: 13, die: 6 }))).toEqual([]);
  });
  it("bears off only when everyone is home", () => {
    expect(say(at([7, 2], [1], [2, 2]))).toEqual(["7-2>5"].sort());
    expect(say(at([6, 2], [1], [2, 1]))).toContain("2-2>0");
  });
  it("lets a large number take the furthest checker off, but not one with others behind it", () => {
    expect(say(at([4, 3, 1], [1], [6, 6]))).toEqual(["4-6>0"]);
    expect(say(at([5, 3], [1], [4, 4]))).toEqual(["5-4>1"]);
  });
  it("wins when the last checker is off, naming gammons and backgammons", () => {
    const win = (theirs: number[]) => go(at([1], theirs, [5, 2]), { from: 1, die: 5 }).outcome!;
    expect(win([1, 2])).toEqual({ winner: 0, reason: "15 checkers off to 13", close: true });
    expect(win(Array(15).fill(6)).reason).toBe("A gammon! 15 checkers off to 0");
    expect(win([...Array(14).fill(6), 24]).reason).toMatch(/^A backgammon/);
    expect(win([...Array(14).fill(6), BAR]).reason).toMatch(/^A backgammon/);
    const over = go(at([1], [1], [5, 2]), { from: 1, die: 5 });
    expect(playBackgammon(over, "done")).toBe(over);
  });
  it("finishes, keeps 15 checkers each and never shares a point, over 40 random games", () => {
    let x = 12345;
    const next = (n: number) => { x = (x * 48271) % 2147483647; return x % n; };
    for (let game = 0; game < 40; game++) {
      let s = createBackgammon((game % 2) as Seat);
      for (let i = 0; i < 5000 && !s.outcome; i++) {
        const open = legalSteps(s);
        s = playBackgammon(s, !s.rolled ? { roll: [1 + next(6), 1 + next(6)] } : open.length ? open[next(open.length)] : "done");
        const [a, b] = s.men.map((m, seat) => new Set(m.filter((p) => p !== OFF && p !== BAR).map((p) => (seat ? 25 - p : p))));
        expect([...a].filter((p) => b.has(p))).toEqual([]);
      }
      expect(s.men[s.outcome!.winner!]).toEqual(Array(15).fill(OFF));
    }
  });
});
