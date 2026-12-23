import { describe, expect, it } from "vitest";
import type { Seat } from "../types";
import { createLudo, HOME, movable, playLudo, SAFE, squareOf, START, TRACK, YARD, type LudoState } from "./logic";

const at = (p1: number[], p2: number[], turn: Seat = 0): LudoState => ({ ...createLudo(turn), tokens: [p1, p2] });
const roll = (s: LudoState, n: number) => playLudo(s, { roll: n });
const go = (s: LudoState, n: number, token = 0) => playLudo(roll(s, n), { token });
/** Steps Player 2 has taken when standing on the square Player 1 reaches after `steps`. */
const facing = (steps: number) => (START[0] + steps - START[1] + 52) % 52;

describe("the ludo board", () => {
  it("is an unbroken loop of 52 different squares", () => {
    expect(TRACK).toHaveLength(52);
    expect(new Set(TRACK.map(String)).size).toBe(52);
    TRACK.forEach(([r, c], i) => {
      const [nr, nc] = TRACK[(i + 1) % 52];
      // Neighbours touch by a side, or by a corner at the four inside bends.
      expect(Math.max(Math.abs(r - nr), Math.abs(c - nc))).toBe(1);
    });
  });
  it.each([0, 1] as const)("takes player %i from start to the middle one square at a time", (seat) => {
    const path = Array.from({ length: HOME + 1 }, (_, i) => squareOf(seat, i));
    expect(new Set(path.map(String)).size).toBe(HOME + 1);
    path.slice(1).forEach(([r, c], i) => expect(Math.max(Math.abs(r - path[i][0]), Math.abs(c - path[i][1]))).toBe(1));
    expect(path[HOME]).toEqual(seat ? [6, 7] : [8, 7]);
  });
});

describe("ludo", () => {
  it("needs a six to leave the yard", () => {
    const stuck = roll(createLudo(0), 5);
    expect(stuck).toMatchObject({ turn: 1, die: null, stuck: { seat: 0, die: 5 } });
    const out = go(createLudo(0), 6);
    expect(out.tokens[0]).toEqual([0, YARD, YARD, YARD]);
    expect(out.turn).toBe(0);
  });
  it("moves by the roll and passes the turn, without another roll in between", () => {
    const rolled = roll(at([3, YARD, YARD, YARD], [YARD, YARD, YARD, YARD]), 4);
    expect(playLudo(rolled, { roll: 2 })).toBe(rolled);
    expect(playLudo(rolled, { token: 1 })).toBe(rolled);
    expect(playLudo(rolled, { token: 0 })).toMatchObject({ tokens: [[7, YARD, YARD, YARD], [YARD, YARD, YARD, YARD]], turn: 1 });
  });
  it("captures on an ordinary square and earns another roll", () => {
    const s = go(at([5, 0, 0, 0], [facing(9), facing(9), 3, YARD]), 4);
    expect(s.tokens[1]).toEqual([YARD, YARD, 3, YARD]);
    expect(s).toMatchObject({ turn: 0, moved: { captured: 2, again: true } });
  });
  it.each([8, 13, 21, 26, 34])("never captures on a safe square (%i steps on)", (steps) => {
    expect(SAFE).toContain((START[0] + steps) % 52);
    const s = go(at([steps - 2, 0, 0, 0], [facing(steps), YARD, YARD, YARD]), 2);
    expect(s.tokens[1][0]).toBe(facing(steps));
    expect(s.turn).toBe(1);
  });
  it("can't be captured on its own home path", () => {
    const s = go(at([49, 0, 0, 0], [52, YARD, YARD, YARD]), 3);
    expect(s.tokens).toEqual([[52, 0, 0, 0], [52, YARD, YARD, YARD]]);
  });
  it("needs the exact number to get home, and earns another roll for it", () => {
    const s = at([53, HOME, HOME, 54], [YARD, YARD, YARD, YARD]);
    expect(movable(roll(s, 2))).toEqual([0, 3]);
    expect(movable(roll(s, 3))).toEqual([0]);
    expect(roll(s, 4)).toMatchObject({ turn: 1, stuck: { die: 4 } });
    expect(go(s, 3)).toMatchObject({ turn: 0, outcome: null });
  });
  it("wins when the fourth token gets home", () => {
    const s = go(at([HOME, HOME, HOME, 55], [HOME, HOME, HOME, 2]), 1, 3);
    expect(s.outcome).toEqual({ winner: 0, reason: "4 tokens home to 3", close: true });
    expect(playLudo(s, { roll: 6 })).toBe(s);
  });
  it("a third six in a row ends the turn without a move", () => {
    const two = go(go(createLudo(0), 6), 6, 1);
    expect(two.sixes).toBe(2);
    const third = roll(two, 6);
    expect(third).toMatchObject({ turn: 1, sixes: 0, stuck: { threeSixes: true } });
    expect(third.tokens).toEqual(two.tokens);
    // Anything else in between starts the count again.
    expect(roll(go(two, 3), 6).sixes).toBe(1);
  });
  it("a six with nothing to move still rolls again", () => {
    expect(roll(at([HOME, HOME, HOME, 53], [YARD, YARD, YARD, YARD]), 6)).toMatchObject({ turn: 0, sixes: 1, die: null });
  });
  it("always finishes, whatever the dice say", () => {
    for (let seed = 1; seed <= 20; seed++) {
      let s = createLudo((seed % 2) as Seat);
      let x = seed * 7919;
      const next = (n: number) => { x = (x * 48271) % 2147483647; return x % n; };
      for (let i = 0; i < 5000 && !s.outcome; i++) {
        const open = movable(s);
        s = open.length ? playLudo(s, { token: open[next(open.length)] }) : roll(s, 1 + next(6));
      }
      expect(s.tokens[s.outcome!.winner!]).toEqual([HOME, HOME, HOME, HOME]);
    }
  });
});
