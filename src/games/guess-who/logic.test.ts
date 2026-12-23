import { describe, expect, it } from "vitest";
import { createGuessWho, playGuessWho } from "./logic";
import { PEOPLE } from "./people";

describe("the people", () => {
  it("are 24 different faces with different names", () => {
    expect(PEOPLE).toHaveLength(24);
    expect(new Set(PEOPLE.map((p) => p.name)).size).toBe(24);
    // Told apart by hair and what they wear, never only by shirt or skin.
    expect(new Set(PEOPLE.map((p) => [p.style, p.style === "bald" ? "" : p.hair, ...[...p.has].sort()].join())).size).toBe(24);
  });
  it("give every question something to rule out and something to keep", () => {
    const groups = Object.values(Object.groupBy(PEOPLE.flatMap((p) => [p.style, p.hair, p.shirt, ...p.has]), (x) => x));
    groups.forEach((g) => { expect(g!.length, g![0]).toBeGreaterThanOrEqual(3); expect(g!.length, g![0]).toBeLessThanOrEqual(12); });
  });
});

describe("guess who", () => {
  it("deals two different people, any of them", () => {
    const seen = new Set<number>();
    for (let i = 0; i < 500; i++) {
      const { secrets: [a, b] } = createGuessWho(0);
      expect(a).not.toBe(b);
      expect(PEOPLE[a] && PEOPLE[b]).toBeTruthy();
      seen.add(a).add(b);
    }
    expect(seen.size).toBe(24);
  });
  it("turns faces down and back up on your own board only", () => {
    const s = playGuessWho(playGuessWho(createGuessWho(0), { flip: 3 }), { flip: 5 });
    expect(s).toMatchObject({ down: [[3, 5], []], turn: 0 });
    expect(playGuessWho(s, { flip: 3 }).down).toEqual([[5], []]);
    expect(playGuessWho(s, "done")).toMatchObject({ turn: 1, down: [[3, 5], []] });
  });
  it("wins with the right name and loses with the wrong one", () => {
    const s = createGuessWho(1);
    expect(playGuessWho(s, { guess: s.secrets[0] }).outcome).toMatchObject({ winner: 1 });
    const wrong = playGuessWho(s, { guess: s.secrets[1] });
    expect(wrong.outcome).toMatchObject({ winner: 0 });
    expect(playGuessWho(wrong, "done")).toBe(wrong);
  });
  it("refuses people who don't exist", () => {
    const s = createGuessWho(0);
    for (const n of [-1, 24, 1.5]) for (const move of [{ flip: n }, { guess: n }]) expect(playGuessWho(s, move)).toBe(s);
  });
});
