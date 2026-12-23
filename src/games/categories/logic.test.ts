import { describe, expect, it } from "vitest";
import { createCategories, isReview, isSame, LETTERS, playCategories, pointsFor, roundOf, startsWith, type CategoriesMove, type CategoriesState } from "./logic";

const start = (rounds: number, letter = "B"): CategoriesState => {
  const s = createCategories(0, { rounds, seconds: 60 });
  return { ...s, letters: s.letters.map(() => letter) };
};
const go = (s: CategoriesState, ...moves: CategoriesMove[]) => moves.reduce(playCategories, s);
const [mine, theirs] = [["Bear", "Brazil", "bread", "", "table", "Baker"], ["bears", "Belgium", "", "Braveheart", "Bed", "Builder"]];

describe("categories", () => {
  it("draws a different letter for each round, and six topics", () => {
    const s = createCategories(0, { rounds: 5, seconds: 60 });
    expect(new Set(s.letters).size).toBe(5);
    s.letters.forEach((l) => expect(LETTERS).toContain(l));
    s.topics.forEach((t) => expect(new Set(t).size).toBe(6));
    expect(new Set(s.topics.map((t) => t[5])).size).toBe(5);
  });
  it("knows what starts with the letter and what counts as the same answer", () => {
    expect([startsWith(" the Lion King", "L"), startsWith("The Lion King", "T"), startsWith("Éclair", "E"), startsWith("", "E"), startsWith("Zebra", "E")]).toEqual([true, true, true, false, false]);
    expect([startsWith("a bear", "A"), startsWith("an apple", "A"), startsWith("Theatre", "T"), startsWith("Anteater", "A")]).toEqual([false, true, true, true]);
    expect([isSame("Cats", "cat"), isSame("The Beatles!", "beatles"), isSame("ice-cream", "Ice cream"), isSame("cat", "cow")]).toEqual([true, true, true, false]);
  });
  it("scores 10 for your own, 5 for shared, nothing for blank or the wrong letter", () => {
    const s = go(start(1), { answers: mine }, { answers: theirs });
    expect(isReview(s)).toBe(true);
    expect(pointsFor(s)).toEqual([[5, 10, 10, 0, 0, 10], [5, 10, 0, 10, 10, 10]]);
  });
  it("lets the table strike an answer and change its mind", () => {
    const s = go(start(1), { answers: mine }, { answers: theirs });
    const struck = go(s, { strike: 1, topic: 0 });
    // With the rival's bear ruled out, this one is the only one left.
    expect(pointsFor(struck).map((p) => p[0])).toEqual([10, 0]);
    expect(pointsFor(go(struck, { strike: 1, topic: 0 }))).toEqual(pointsFor(s));
    expect(playCategories(s, { strike: 0, topic: 3 })).toBe(s);
  });
  it("swaps who answers first each round, and adds everything up", () => {
    let s = go(start(2), { answers: mine }, { answers: theirs }, "score");
    expect(s).toMatchObject({ turn: 1, scores: [[35], [45]], answers: [null, null], outcome: null });
    expect(roundOf(s)).toBe(1);
    s = go(s, { answers: [] }, { answers: ["Bat"] }, "score");
    expect(s.outcome).toEqual({ winner: null, reason: "45 points to 45" });
    expect(playCategories(s, "score")).toBe(s);
  });
  it("names the winner", () => {
    expect(go(start(1), { answers: mine }, { answers: [] }, "score").outcome).toEqual({ winner: 0, reason: "40 points to 0", close: false });
  });
  it("refuses scoring early, striking early and extra answers", () => {
    const s = start(1);
    expect(playCategories(s, "score")).toBe(s);
    expect(playCategories(s, { strike: 0, topic: 0 })).toBe(s);
    const full = go(s, { answers: mine }, { answers: theirs });
    expect(playCategories(full, { answers: mine })).toBe(full);
    expect(go(s, { answers: ["b".repeat(99)] }).answers[0]![0]).toHaveLength(40);
  });
});
