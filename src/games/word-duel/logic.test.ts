import { describe, expect, it } from "vitest";
import { ANSWERS } from "./answers";
import { createDuel, isWord, markGuess, playDuel, TRIES, type DuelState } from "./logic";

const short = (guess: string, answer: string) => markGuess(guess, answer).map((m) => m[0]).join("");
const start = (answer: string): DuelState => ({ ...createDuel(0), answer });
const go = (s: DuelState, ...guesses: string[]) => guesses.reduce(playDuel, s);
const miss = (n: number) => Array(n).fill("crane");

describe("the word lists", () => {
  it("only picks answers that can be typed, with no repeats", () => {
    expect(ANSWERS.length).toBeGreaterThan(400);
    expect(new Set(ANSWERS).size).toBe(ANSWERS.length);
    expect(ANSWERS.filter((w) => !isWord(w))).toEqual([]);
    expect(createDuel(0, {}, () => 0.999).answer).toBe(ANSWERS.at(-1));
  });
});

describe("word duel", () => {
  it("marks hits, near misses and misses", () => {
    expect(short("crane", "crane")).toBe("hhhhh");
    expect(short("crane", "nacre")).toBe("nnnnh");
    expect(short("pizza", "crown")).toBe("mmmmm");
  });
  it("doesn't promise more of a letter than there is", () => {
    expect(short("geese", "three")).toBe("mnmmh");
    expect(short("speed", "abide")).toBe("mmnmn");
    expect(short("llama", "hello")).toBe("nnmmm");
    expect(short("hello", "llama")).toBe("mmnnm");
  });
  it("lets the first player finish before the second starts on the same word", () => {
    const s = go(start("lemon"), "crane", "lemon");
    expect(s).toMatchObject({ turn: 1, outcome: null, answer: "lemon", guesses: [["crane", "lemon"], []] });
  });
  it("fewer guesses wins, the same number draws", () => {
    expect(go(start("lemon"), "crane", "lemon", "lemon").outcome).toEqual({ winner: 1, reason: "“LEMON” in 1, against 2", close: true });
    expect(go(start("lemon"), "lemon", "crane", "crane", "lemon").outcome).toMatchObject({ winner: 0, close: false });
    expect(go(start("lemon"), "crane", "lemon", "crane", "lemon").outcome).toEqual({ winner: null, reason: "“LEMON” in 2 each" });
  });
  it("solving on the last try still beats running out, and two failures draw", () => {
    expect(go(start("lemon"), ...miss(TRIES), ...miss(TRIES - 1), "lemon").outcome).toMatchObject({ winner: 1 });
    expect(go(start("lemon"), ...miss(TRIES), ...miss(TRIES)).outcome).toEqual({ winner: null, reason: "“LEMON” beat you both" });
  });
  it("refuses words that aren't words, the wrong length, and guesses after the end", () => {
    const s = start("lemon");
    for (const bad of ["zzzzz", "cat", "", "LEMON", "lemons"]) expect(playDuel(s, bad)).toBe(s);
    const over = go(s, "lemon", "lemon");
    expect(playDuel(over, "crane")).toBe(over);
  });
});
