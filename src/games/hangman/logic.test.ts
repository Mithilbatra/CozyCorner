import { describe, expect, it } from "vitest";
import { cleanWord, createHangman, isShown, MAX_LENGTH, playHangman, type HangmanState } from "./logic";
import { TOPICS } from "./words";

const shared = (word: string, max = 6): HangmanState => ({ ...createHangman(0, { source: "any", misses: max }), word, hint: "Test" });
const own = (word: string, max = 6) => playHangman(createHangman(0, { source: "own", misses: max }), { word, hint: " a clue " });
const guess = (s: HangmanState, letters: string) => [...letters].reduce((st, letter) => playHangman(st, { letter }), s);

describe("the word bank", () => {
  it("has only words that can be guessed, with no repeats", () => {
    for (const [topic, words] of Object.entries(TOPICS)) {
      expect(new Set(words).size, topic).toBe(words.length);
      words.forEach((w) => expect(cleanWord(w), w).toBe(w.toUpperCase()));
    }
  });
});

describe("hangman", () => {
  it("draws from the chosen topic, or any of them", () => {
    const animal = createHangman(0, { source: "Animals", misses: 6 }, () => 0);
    expect(animal).toMatchObject({ word: "ELEPHANT", hint: "Animals", setter: null });
    expect(Object.keys(TOPICS)).toContain(createHangman(0, { source: "any", misses: 6 }).hint);
  });
  it("a right letter shows everywhere, scores and keeps the turn; a wrong one passes it", () => {
    const s = guess(shared("BANANA"), "A");
    expect(s).toMatchObject({ found: [3, 0], turn: 0, misses: 0 });
    expect([..."BANANA"].map((c) => isShown(s, c))).toEqual([false, true, false, true, false, true]);
    expect(guess(s, "Z")).toMatchObject({ turn: 1, misses: 1, found: [3, 0] });
  });
  it("whoever uncovers more letters wins a shared word, and level is a draw", () => {
    expect(guess(shared("BANANA"), "AZNB").outcome).toEqual({ winner: null, reason: "“BANANA”, 3 letters to 3" });
    expect(guess(shared("BANANA"), "NZAB").outcome).toMatchObject({ winner: 1, reason: "“BANANA”, 4 letters to 2" });
  });
  it("nobody wins a shared word that gets away", () => {
    const s = guess(shared("CAT", 3), "XYZ");
    expect(s.outcome).toMatchObject({ winner: null });
    expect(isShown(s, "C")).toBe(true);
  });
  it("a made-up word goes to the other player, who keeps guessing after a miss", () => {
    const s = own("  tea   time ");
    expect(s).toMatchObject({ word: "TEA TIME", hint: "a clue", setter: 0, turn: 1 });
    expect(guess(s, "XQ")).toMatchObject({ turn: 1, misses: 2 });
    expect(guess(s, "TEAIM").outcome).toMatchObject({ winner: 1 });
    expect(guess(own("tea", 3), "XYZ").outcome).toMatchObject({ winner: 0 });
  });
  it("tidies accents, spacing and curly quotes, and refuses what can't be guessed", () => {
    expect(cleanWord(" Crème  brûlée ")).toBe("CREME BRULEE");
    expect(cleanWord("Dad’s jokes")).toBe("DAD'S JOKES");
    expect(cleanWord("merry-go-round")).toBe("MERRY-GO-ROUND");
    for (const bad of ["", "   ", "a", "--", "R2D2", "héllo!", "x".repeat(MAX_LENGTH + 1)]) expect(cleanWord(bad), bad).toBeNull();
    const s = createHangman(0, { source: "own", misses: 6 });
    expect(playHangman(s, { word: "42", hint: "" })).toBe(s);
    expect(playHangman(s, { letter: "A" })).toBe(s);
  });
  it("refuses repeats, non-letters, a second word and finished games", () => {
    const s = guess(shared("CAT"), "C");
    for (const letter of ["C", "c", "", "AB", "1"]) expect(playHangman(s, { letter })).toBe(s);
    expect(playHangman(s, { word: "DOG", hint: "" })).toBe(s);
    const over = guess(s, "AT");
    expect(playHangman(over, { letter: "Z" })).toBe(over);
  });
});
