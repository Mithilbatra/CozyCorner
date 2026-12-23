import { describe, expect, it } from "vitest";
import type { Seat } from "../types";
import { createMorris, MILLS, movesFrom, NEXT_TO, ownerOf, phaseOf, playMorris, QUIET_TURNS, removable, SPOTS, type MorrisMove, type MorrisState } from "./logic";

const at = (mine: number[], theirs: number[], turn: Seat = 0, hand: [number, number] = [0, 0]): MorrisState => {
  const board: (number | null)[] = Array(24).fill(null);
  mine.forEach((p, i) => { board[p] = i; });
  theirs.forEach((p, i) => { board[p] = 9 + i; });
  return { ...createMorris(turn), board, hand };
};
const go = (s: MorrisState, ...moves: MorrisMove[]) => moves.reduce(playMorris, s);

describe("the morris board", () => {
  it("has 24 different points, 32 lines and 16 mills, two through every point", () => {
    expect(new Set(SPOTS.map(String)).size).toBe(24);
    expect(NEXT_TO.flat()).toHaveLength(64);
    NEXT_TO.forEach((next, p) => next.forEach((n) => expect(NEXT_TO[n]).toContain(p)));
    expect(MILLS).toHaveLength(16);
    SPOTS.forEach((_, p) => expect(MILLS.filter((m) => m.includes(p))).toHaveLength(2));
  });
  it("draws every mill as a straight line", () => {
    MILLS.forEach((m) => expect([0, 1].some((axis) => new Set(m.map((p) => SPOTS[p][axis])).size === 1)).toBe(true));
  });
});

describe("nine men's morris", () => {
  it("places nine each, taking turns, before anything moves", () => {
    const s = go(createMorris(0), { to: 0 });
    expect(s).toMatchObject({ turn: 1, hand: [8, 9] });
    expect(playMorris(s, { to: 0 })).toBe(s);
    expect(playMorris(s, { from: 0, to: 1 })).toBe(s);
  });
  it("a mill while placing takes a piece, and the turn waits for it", () => {
    const s = go(createMorris(0), { to: 0 }, { to: 8 }, { to: 1 }, { to: 9 }, { to: 2 });
    expect(s).toMatchObject({ removing: true, turn: 0, mill: [0, 1, 2] });
    expect(playMorris(s, { to: 5 })).toBe(s);
    expect(playMorris(s, { remove: 0 })).toBe(s);
    const after = go(s, { remove: 8 });
    expect(after.board[8]).toBeNull();
    expect(after).toMatchObject({ removing: false, turn: 1 });
  });
  it("protects pieces in a mill unless there's nothing else", () => {
    const mixed = go(at([0, 1, 3, 20], [8, 9, 10, 22]), { from: 3, to: 2 });
    expect(removable(mixed)).toEqual([22]);
    const allInMills = go(at([0, 1, 3, 20], [8, 9, 10]), { from: 3, to: 2 });
    expect(removable(allInMills)).toEqual([8, 9, 10]);
  });
  it("moves along lines only, until three are left and they fly", () => {
    const walking = at([0, 4, 20, 22], [8, 9, 11, 13]);
    expect(phaseOf(walking, 0)).toBe("moving");
    expect(movesFrom(walking, 0).sort()).toEqual([1, 7]);
    expect(playMorris(walking, { from: 0, to: 2 })).toBe(walking);
    const flying = at([0, 4, 20], [8, 9, 11, 13]);
    expect(phaseOf(flying, 0)).toBe("flying");
    expect(movesFrom(flying, 0)).toHaveLength(17);
    expect(playMorris(flying, { from: 0, to: 23 }).board[23]).toBe(0);
  });
  it("wins by leaving two pieces, but not while more are waiting in hand", () => {
    expect(go(at([0, 1, 3, 20], [8, 11, 13]), { from: 3, to: 2 }, { remove: 8 }).outcome).toMatchObject({ winner: 0, reason: "Only two pieces left" });
    expect(go(at([0, 1], [8, 11], 0, [1, 5]), { to: 2 }, { remove: 8 }).outcome).toBeNull();
  });
  it("wins by boxing the rival in", () => {
    // Player 2 sits on the outer corners; Player 1 takes the last of the four sides between them.
    const s = go(at([1, 3, 5, 15], [0, 2, 4, 6]), { from: 15, to: 7 });
    expect(s.outcome).toMatchObject({ winner: 0, reason: "Boxed in, with nowhere to move" });
    expect(playMorris(s, { from: 0, to: 1 })).toBe(s);
  });
  it("draws after a long quiet spell", () => {
    let s = at([0, 4, 20, 22], [8, 10, 14, 17]);
    const loop: MorrisMove[] = [{ from: 0, to: 1 }, { from: 8, to: 15 }, { from: 1, to: 0 }, { from: 15, to: 8 }];
    for (let i = 0; i < QUIET_TURNS * 2 - 1; i++) s = go(s, loop[i % 4]);
    expect(s.outcome).toBeNull();
    expect(go(s, loop[(QUIET_TURNS * 2 - 1) % 4]).outcome!.winner).toBeNull();
  });
  it("always ends, with sensible piece counts, over 40 random games", () => {
    let x = 999;
    const next = (n: number) => { x = (x * 48271) % 2147483647; return x % n; };
    for (let game = 0; game < 40; game++) {
      let s = createMorris((game % 2) as Seat);
      for (let i = 0; i < 3000 && !s.outcome; i++) {
        const empty = s.board.flatMap((p, to) => (p === null ? [to] : []));
        const moves: MorrisMove[] = s.removing ? removable(s).map((remove) => ({ remove }))
          : s.hand[s.turn] ? empty.map((to) => ({ to }))
          : s.board.flatMap((_, from) => movesFrom(s, from).map((to) => ({ from, to })));
        const after = playMorris(s, moves[next(moves.length)]);
        expect(after).not.toBe(s);
        s = after;
      }
      expect(s.outcome).not.toBeNull();
      expect(new Set(s.board.filter((p) => p !== null)).size).toBe(s.board.filter((p) => ownerOf(p) !== null).length);
    }
  });
});
